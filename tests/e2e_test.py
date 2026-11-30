"""
Kho Phong Thủy – E2E test (Playwright + Microsoft Edge có sẵn trên máy)

Chạy:  python tests/e2e_test.py
Tự bật server tĩnh ở cổng ngẫu nhiên, test xong tự tắt.
Ảnh chụp màn hình lưu ở tests/screenshots/.
"""
import functools
import http.server
import os
import re
import sys
import threading

from playwright.sync_api import sync_playwright, expect

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = os.path.join(ROOT, "tests", "screenshots")
MAIN_IDS = ["moc-khoa-ty-huu", "la-bo-de-phat-vang", "vong-tay-108-hat",
            "dong-xu-hoa-mai", "vong-tay-ngu-sac"]
# Menu xổ "Sản phẩm khác"
SUB_IDS = ["goi-xong-nha-tay-ue", "vong-tay-a-di-da", "chi-ngu-sac-chi-do", "day-do-may-man", "nhang-tram",
           "tien-ma-dao-thanh-cong", "vong-tay-tai-loc-phat", "la-bo-de-tai-loc-binh-an",
           "vong-co-phat-ban-menh", "vong-go-hoa-sen", "vong-than-chu-sau-am-tiet"]
PRODUCT_IDS = MAIN_IDS + SUB_IDS
N_VAT_PHAM, N_XONG_NHA = 14, 2
VIEWPORTS = {"mobile": (375, 812), "tablet": (768, 1024), "laptop": (1024, 768), "desktop": (1440, 900)}

results = []


def check(name, fn):
    try:
        fn()
        results.append((True, name, ""))
        print(f"  PASS  {name}")
    except Exception as e:  # noqa: BLE001
        msg = str(e).splitlines()[0][:200]
        results.append((False, name, msg))
        print(f"  FAIL  {name}\n        -> {msg}")


def start_server():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    handler = functools.partial(Quiet, directory=ROOT)
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, f"http://127.0.0.1:{srv.server_address[1]}"


def no_overflow(page):
    sw, iw = page.evaluate("[document.documentElement.scrollWidth, window.innerWidth]")
    assert sw <= iw, f"tràn ngang: scrollWidth={sw} > {iw}"


def broken_images(page):
    return page.evaluate("""() => [...document.images]
        .filter(i => i.complete && i.naturalWidth === 0).map(i => i.getAttribute('src'))""")


def load_all_images(page):
    page.evaluate("""async () => {
        document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager');
        await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
    }""")


def main():
    os.makedirs(SHOTS, exist_ok=True)
    srv, base = start_server()
    print(f"Server: {base}\n")

    with sync_playwright() as p:
        browser = p.chromium.launch(channel="msedge")
        ctx = browser.new_context(viewport={"width": 1440, "height": 900})
        page = ctx.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("console", lambda m: m.type == "error" and errors.append(m.text))
        failed_requests = []
        page.on("requestfailed", lambda r: failed_requests.append(r.url))
        page.on("response", lambda r: r.status >= 400 and failed_requests.append(f"{r.status} {r.url}"))
        external = []
        page.on("request", lambda r: r.url.startswith("http") and "127.0.0.1" not in r.url and external.append(r.url))

        print("[Trang chủ]")
        page.goto(base + "/index.html")
        page.wait_for_load_state("networkidle")

        check("Tiêu đề trang chứa tên cửa hàng", lambda: expect(page).to_have_title(re.compile("Kho Phong Thủy")))
        check("Logo hiển thị 'Kho Phong Thủy'", lambda: expect(page.locator(".logo")).to_contain_text("Kho Phong Thủy"))
        check("Thanh trên cùng có đủ 4 cam kết mới", lambda: [
            expect(page.locator(".topbar__track > span:not(.topbar__dup)", has_text=t)).to_have_count(1) for t in
            ["Giao hàng toàn quốc", "Kiểm hàng trước khi thanh toán",
             "Tư vấn vật phẩm phong thủy theo tuổi", "Đồng giá 99k"]])

        def no_old_texts():
            body = page.locator("body").inner_text().lower()
            for bad in ["miễn phí vận chuyển", "đền gấp 10", "đánh bóng trọn đời", "chọn theo mệnh",
                        "tư vấn theo mệnh", "đã bán", "giỏ hàng", "%", "đổi trả", "giảm giá"]:
                assert bad not in body, f"vẫn còn chữ '{bad}'"
        check("Không còn nội dung cũ (miễn phí VC, đền 10 lần, đã bán, %, đổi trả, giảm giá...)", no_old_texts)
        check("Không có icon giỏ hàng / user", lambda: expect(page.locator("[class*=cart], [class*=user]")).to_have_count(0))
        check("Menu cấp 1: Trang chủ + 5 sản phẩm + Sản phẩm khác + Xem tử vi",
              lambda: expect(page.locator(".nav__list > li")).to_have_count(8))
        check("Menu 'Sản phẩm khác' có 11 mục, mục đầu là Gói xông nhà", lambda: (
            expect(page.locator(".nav__more-btn")).to_have_text("Sản phẩm khác"),
            expect(page.locator(".nav__sub a")).to_have_count(11),
            expect(page.locator(".nav__sub a").first).to_have_text("Gói xông nhà tẩy uế")))
        check("Menu có 'Xem tử vi', không còn chữ 'bói'", lambda: (
            expect(page.locator(".nav__list > li > a").last).to_have_text("Xem tử vi"),
            expect(page.locator("body")).not_to_contain_text("bói")))

        def dropdown_desktop():
            expect(page.locator(".nav__sub")).to_be_hidden()
            page.click(".nav__more-btn")
            expect(page.locator(".nav__sub")).to_be_visible()
            expect(page.locator(".nav__more-btn")).to_have_attribute("aria-expanded", "true")
            page.keyboard.press("Escape")
            expect(page.locator(".nav__more-btn")).to_have_attribute("aria-expanded", "false")
            page.mouse.move(0, 600)
            expect(page.locator(".nav__sub")).to_be_hidden()
        check("Desktop: bấm 'Sản phẩm khác' mở/đóng menu xổ", dropdown_desktop)
        check("Trang chủ có dải 'Xem tử vi theo ngày sinh' dẫn tới trang xem tử vi",
              lambda: expect(page.locator(".boi-cta a.btn")).to_have_attribute("href", "xem-boi.html"))
        check("Banner đúng câu yêu cầu", lambda: expect(page.locator(".hero h1")).to_have_text(
            "Chọn vật phẩm đem lại bình an, may mắn, tránh xa tai ương, đeo đúng năng lượng của bạn"))
        check("Chỉ có 2 tab: Vật phẩm, Xông nhà", lambda: expect(page.locator("#tabs button")).to_have_text(["Vật phẩm", "Xông nhà"]))
        check(f"Tab Vật phẩm (mặc định) có {N_VAT_PHAM} sản phẩm, sản phẩm cũ đứng trước",
              lambda: (expect(page.locator("#product-grid .card")).to_have_count(N_VAT_PHAM),
                       [expect(page.locator("#product-grid .card").nth(i)).to_have_attribute("href", f"{pid}.html")
                        for i, pid in enumerate(MAIN_IDS)]))

        def all_cards_ok():
            cards = page.locator("#product-grid .card")
            for i in range(cards.count()):
                c = cards.nth(i)
                expect(c.locator(".card__price")).to_have_text("99.000đ")
                expect(c.locator(".stars")).to_have_text("★★★★★")
        check("Mọi card: giá 99.000đ + 5 sao", all_cards_ok)

        def tab_xong_nha():
            page.click("#tabs button:has-text('Xông nhà')")
            expect(page.locator("#product-grid .card")).to_have_count(N_XONG_NHA)
            expect(page.locator("#product-grid .card__name").first).to_have_text("Gói Xông Nhà Tẩy Uế Mang Tài Lộc")
            page.click("#tabs button:has-text('Vật phẩm')")
            expect(page.locator("#product-grid .card")).to_have_count(N_VAT_PHAM)
        check("Chuyển tab Xông nhà ↔ Vật phẩm", tab_xong_nha)

        def search_no_accent():
            page.fill(".search input", "ty huu")
            page.press(".search input", "Enter")
            page.wait_for_url(re.compile(r"q=ty"))
            expect(page.locator("#product-grid .card")).to_have_count(1)
            expect(page.locator("#search-info")).to_be_visible()
        check("Tìm kiếm không dấu 'ty huu' → 1 kết quả", search_no_accent)

        def search_cross_group():
            page.goto(base + "/index.html?q=xông")
            expect(page.locator("#product-grid .card")).to_have_count(1)
        check("Tìm 'xông' tìm được cả sản phẩm nhóm Xông nhà", search_cross_group)

        def search_empty():
            page.goto(base + "/index.html?q=abcxyz")
            expect(page.locator(".empty")).to_be_visible()
            page.click(".empty a")
            expect(page.locator("#product-grid .card")).to_have_count(N_VAT_PHAM)
        check("Tìm không có kết quả → thông báo + link quay lại", search_empty)

        def xss_safe():
            page.goto(base + "/index.html?q=%3Cimg%20src%3Dx%20onerror%3Dwindow.__x%3D1%3E")
            assert page.evaluate("window.__x") is None, "chuỗi tìm kiếm bị thực thi như HTML"
        check("Chuỗi tìm kiếm được escape (không chèn HTML)", xss_safe)

        def footer_info():
            page.goto(base + "/index.html")
            f = page.locator(".footer")
            expect(f).to_contain_text("1727 Đỗ Mười, Phường Tân Thới Hiệp, Quận 12")
            expect(f).to_contain_text("8h – 18h")
        check("Footer có địa chỉ + giờ mở cửa", footer_info)
        check("Link hotline dạng tel:", lambda: expect(page.locator(".hotline")).to_have_attribute("href", re.compile(r"^tel:\d+$")))

        def card_click():
            page.click("#product-grid .card >> nth=1")
            page.wait_for_url(re.compile("la-bo-de-phat-vang"))
            expect(page.locator(".pd__info h1")).to_have_text("Lá Bồ Đề Phật Vàng")
        check("Bấm card → mở đúng trang chi tiết", card_click)

        print("\n[Trang chi tiết]")
        nav_links = page.locator(".nav__list a")
        hrefs = [nav_links.nth(i).get_attribute("href") for i in range(nav_links.count())]
        check("Menu trỏ đúng 16 trang sản phẩm + Xem tử vi", lambda: (_ for _ in ()).throw(AssertionError(hrefs))
              if hrefs[1:] != [f"{i}.html" for i in PRODUCT_IDS] + ["xem-boi.html"] else None)

        for pid in PRODUCT_IDS:
            def detail(pid=pid):
                page.goto(f"{base}/{pid}.html")
                page.wait_for_load_state("networkidle")
                expect(page.locator(".nav__list a.active")).to_have_attribute("href", f"{pid}.html")
                assert page.locator(".pd__info h1").count() == 1
                expect(page.locator(".pd__price")).to_have_text("99.000đ")
                expect(page.locator(".pd__info .stars")).to_have_text("★★★★★")
                name = page.locator(".pd__info h1").inner_text()
                assert name.lower() in page.title().lower(), "title không chứa tên sản phẩm"
                expect(page.locator("#breadcrumb [aria-current=page]")).not_to_be_empty()
                # tabs
                for t in ["t-benefits", "t-usage", "t-notes", "t-meaning"]:
                    page.click(f".pd-tabs__nav button[data-t={t}]")
                    expect(page.locator(f"#{t}")).to_be_visible()
                    expect(page.locator(f".pd-tabs__nav button[data-t={t}]")).to_have_attribute("aria-selected", "true")
                    assert page.locator(".pd-tabs__panel:visible").count() == 1
                # gallery
                thumbs = page.locator(".gallery__thumbs button")
                for i in range(thumbs.count()):
                    thumbs.nth(i).click()
                    src = thumbs.nth(i).get_attribute("data-src")
                    expect(page.locator("#main-img")).to_have_attribute("src", src)
                # related
                expect(page.locator("#related-grid .card")).to_have_count(len(PRODUCT_IDS) - 1)
                assert page.locator(f"#related-grid a[href$='{pid}']").count() == 0, "sản phẩm khác chứa chính nó"
                load_all_images(page)
                bad = broken_images(page)
                assert not bad, f"ảnh lỗi: {bad}"
            check(f"Chi tiết '{pid}': giá, sao, tab, gallery, liên quan, ảnh", detail)

        def legacy_redirect():
            page.goto(base + "/product.html?id=dong-xu-hoa-mai")
            page.wait_for_url(re.compile(r"/dong-xu-hoa-mai\.html$"))
            expect(page.locator(".pd__info h1")).to_have_text("Đồng Xu Hoa Mai")
            page.goto(base + "/product.html?id=<script>")
            page.wait_for_url(re.compile(r"/index\.html$"))
        check("Link cũ product.html?id=… chuyển đúng sang trang tĩnh", legacy_redirect)

        print("\n[SEO & icon]")
        import json, urllib.request
        def raw(path):
            return urllib.request.urlopen(base + path).read().decode("utf-8")
        for path in ["/index.html", "/xem-boi.html"] + [f"/{i}.html" for i in PRODUCT_IDS]:
            def seo(path=path):
                html = raw(path)  # HTML gốc, chưa chạy JS – thứ mà Zalo/Facebook/Google thấy đầu tiên
                for tag in ['<title>', 'name="description"', 'rel="canonical"', 'property="og:title"',
                            'property="og:image"', 'name="twitter:card"', 'rel="icon"', 'rel="apple-touch-icon"',
                            'rel="manifest"', 'name="theme-color"', '<html lang="vi">']:
                    assert tag in html, f"thiếu {tag}"
                title = re.search(r"<title>(.*?)</title>", html).group(1)
                desc = re.search(r'name="description" content="(.*?)"', html).group(1)
                assert 20 <= len(title) <= 75, f"title dài {len(title)}"
                assert 70 <= len(desc) <= 165, f"description dài {len(desc)}"
                assert html.count("<h1") == 1, "phải có đúng 1 thẻ h1"
                assert any(k in html for k in ['class="card"', 'class="pd"', 'id="boi-form"']), "nội dung chưa được build sẵn vào HTML"
                assert "fonts.googleapis" not in html and "fonts.gstatic" not in html, "vẫn tải font từ mạng"
                canon = re.search(r'rel="canonical" href="(.*?)"', html).group(1)
                assert not canon.endswith(".html"), f"canonical nên bỏ đuôi .html (Cloudflare Pages): {canon}"
                ld = json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', html, re.S).group(1))
                types = {g["@type"] for g in ld["@graph"]}
                need = ({"Store", "WebSite"} if path == "/index.html" else
                        {"WebPage", "BreadcrumbList"} if path == "/xem-boi.html" else {"Product", "BreadcrumbList"})
                assert need <= types, f"JSON-LD thiếu {need - types}"
                if "Product" in types:
                    prod = next(g for g in ld["@graph"] if g["@type"] == "Product")
                    assert prod["offers"]["price"] == 99000 and prod["offers"]["priceCurrency"] == "VND"
                    assert "aggregateRating" not in prod, "không khai báo đánh giá giả trong schema"
            check(f"SEO {path}: meta, OG, canonical, 1×h1, JSON-LD, nội dung tĩnh", seo)

        def static_files():
            for f in ["/favicon.ico", "/favicon.svg", "/icons/favicon-32.png", "/icons/apple-touch-icon.png",
                      "/icons/icon-192.png", "/icons/icon-512.png", "/icons/og-image.jpg",
                      "/sitemap.xml", "/robots.txt", "/site.webmanifest"]:
                assert urllib.request.urlopen(base + f).status == 200, f
            sm = raw("/sitemap.xml")
            assert sm.count("<url>") == len(PRODUCT_IDS) + 2, "sitemap phải có đủ URL"
            for f in ["/fonts/roboto-normal-vietnamese-6.woff2", "/css/fonts.css", "/_headers"]:
                assert urllib.request.urlopen(base + f).status == 200, f
            assert "Sitemap:" in raw("/robots.txt")
            json.loads(raw("/site.webmanifest"))
        check("Favicon, icon, OG image, sitemap, robots, manifest đều tải được", static_files)

        def tab_icon():
            page.goto(base + "/index.html")
            href = page.evaluate("document.querySelector('link[rel=icon][type=\"image/svg+xml\"]').href")
            assert href.endswith("favicon.svg")
        check("Trang có favicon hiển thị trên tab", tab_icon)

        def home_images():
            page.goto(base + "/index.html")
            load_all_images(page)
            assert not broken_images(page), broken_images(page)
        check("Trang chủ không có ảnh lỗi", home_images)

        print("\n[Xem tử vi]")
        BOI = base + "/xem-boi.html"

        def boi_submit(d, m, y, gt=None):
            # chọn tháng & năm trước để danh sách ngày co giãn đúng, rồi mới chọn ngày
            for sel, v in [("#boi-thang", m), ("#boi-nam", y), ("#boi-ngay", d)]:
                page.select_option(sel, str(v))
            if gt:
                page.check(f"#boi-gt-{gt}")
            page.click(".boi-form__submit")

        def boi_error(d, m, y, gt, expect_text):
            page.goto(BOI)
            boi_submit(d, m, y, gt)
            expect(page.locator("#boi-error")).to_be_visible()
            expect(page.locator("#boi-error")).to_contain_text(expect_text)
            expect(page.locator("#boi-ket-qua")).to_be_hidden()

        check("Form có label cho từng ô và nhóm giới tính", lambda: [
            page.goto(BOI),
            expect(page.locator("label[for=boi-ngay]")).to_have_text("Ngày sinh"),
            expect(page.locator("label[for=boi-thang]")).to_have_text("Tháng sinh"),
            expect(page.locator("label[for=boi-nam]")).to_have_text("Năm sinh"),
            expect(page.locator(".boi-gt legend")).to_have_text("Giới tính")])
        check("Báo lỗi khi bỏ trống", lambda: boi_error("", "", "", "nam", "đầy đủ"))
        check("Báo lỗi khi chưa chọn giới tính", lambda: boi_error(15, 8, 1995, None, "giới tính"))

        def boi_options():
            page.goto(BOI)
            import datetime
            years = page.locator("#boi-nam option").all_inner_texts()
            assert years[0] == "Năm" and years[1] == str(datetime.date.today().year) and years[-1] == "1930", years[:3] + years[-1:]
            months = page.locator("#boi-thang option").all_inner_texts()
            assert months == ["Tháng"] + [f"Tháng {i}" for i in range(1, 13)], months
            assert page.locator("#boi-ngay option").count() == 32  # "Ngày" + 1..31
        check("Ô chọn: năm từ năm nay về 1930, đủ 12 tháng, 31 ngày", boi_options)

        def boi_days_follow_month():
            page.goto(BOI)
            n_ngay = lambda: page.locator("#boi-ngay option").count() - 1
            page.select_option("#boi-thang", "2"); page.select_option("#boi-nam", "2001")
            assert n_ngay() == 28, f"02/2001 phải có 28 ngày, có {n_ngay()}"
            page.select_option("#boi-nam", "2000")
            assert n_ngay() == 29, "02/2000 (nhuận) phải có 29 ngày"
            page.select_option("#boi-thang", "1"); page.select_option("#boi-ngay", "31")
            page.select_option("#boi-thang", "4")  # 31/4 không tồn tại
            assert n_ngay() == 30
            expect(page.locator("#boi-ngay")).to_have_value("")
            expect(page.locator("#boi-error")).to_contain_text("chỉ có 30 ngày")
            page.select_option("#boi-ngay", "15")
            expect(page.locator("#boi-error")).to_be_hidden()
        check("Danh sách ngày tự co giãn theo tháng/năm, chọn lại khi ngày không còn hợp lệ", boi_days_follow_month)

        def boi_future():
            import datetime
            t = datetime.date.today() + datetime.timedelta(days=1)
            if t.year != datetime.date.today().year:
                return  # 31/12: không có ngày tương lai nào trong năm nay để thử
            boi_error(t.day, t.month, t.year, "nam", "tương lai")
        check("Báo lỗi ngày sinh ở tương lai", boi_future)

        def boi_ket_qua(d, m, y, gt, can_chi, giap, nap_am, hanh, truoc_tet=False):
            def run():
                page.goto(BOI)
                boi_submit(d, m, y, gt)
                kq = page.locator("#boi-ket-qua")
                expect(kq).to_be_visible()
                expect(page.locator("#boi-error")).to_be_hidden()
                facts = page.locator(".boi-facts")
                expect(facts).to_contain_text(can_chi)
                expect(facts).to_contain_text(f"Tuổi {giap}")
                expect(facts).to_contain_text(nap_am)
                expect(facts).to_contain_text(f"Hành {hanh}")
                expect(page.locator(".boi-kq__tet")).to_have_count(1 if truoc_tet else 0)
                expect(page.locator(".boi-kq__giap")).to_contain_text(f"Tuổi {giap}")
                expect(page.locator(".boi-kq__napam")).to_contain_text(f"Ý nghĩa mệnh {nap_am}")
            return run
        for args in [(15, 8, 1995, "nu", "Ất Hợi", "Hợi", "Sơn Đầu Hỏa", "Hỏa"),
                     (1, 1, 1990, "nam", "Kỷ Tỵ", "Tỵ", "Đại Lâm Mộc", "Mộc", True),
                     (15, 2, 2000, "nu", "Canh Thìn", "Thìn", "Bạch Lạp Kim", "Kim"),
                     (24, 1, 2020, "nam", "Kỷ Hợi", "Hợi", "Bình Địa Mộc", "Mộc", True),
                     (25, 1, 2020, "nu", "Canh Tý", "Tý", "Bích Thượng Thổ", "Thổ")]:
            check(f"Kết quả {args[0]:02d}/{args[1]:02d}/{args[2]} → {args[4]}, {args[6]}", boi_ket_qua(*args))

        def boi_topics():
            page.goto(BOI)
            boi_submit(15, 8, 1995, "nu")
            tabs = page.locator(".boi-topics button")
            expect(tabs).to_have_text(["Tài lộc", "Tình duyên", "Sự nghiệp", "Sức khỏe", "Gia đạo"])
            seen_text, seen_goi_y = set(), set()
            for i in range(5):
                tabs.nth(i).click()
                expect(tabs.nth(i)).to_have_attribute("aria-selected", "true")
                expect(page.locator("#boi-luan-giai p")).to_have_count(5); expect(page.locator("#boi-luan-giai h4")).to_have_count(3); expect(page.locator("#boi-luan-giai .boi-loi-nhan")).to_have_count(1)
                cards = page.locator("#boi-goi-y-grid .card")
                expect(cards).to_have_count(3)
                for j in range(3):
                    expect(cards.nth(j).locator(".card__why")).to_contain_text("Hỏa")
                    assert re.fullmatch(r"[a-z0-9-]+\.html", cards.nth(j).get_attribute("href"))
                seen_text.add(page.locator("#boi-luan-giai").inner_text())
                seen_goi_y.add(tuple(cards.nth(j).get_attribute("href") for j in range(3)))
            assert len(seen_text) == 5, "mỗi chủ đề phải ra lời luận giải khác nhau"
            assert len(seen_goi_y) >= 2, "gợi ý vật phẩm phải thay đổi theo chủ đề"
            # vẫn giữ nguyên ngày sinh – không cần nhập lại
            expect(page.locator(".boi-facts")).to_contain_text("Ất Hợi")
        check("5 chủ đề: đổi chủ đề không cần nhập lại, luận giải & gợi ý cập nhật", boi_topics)

        def boi_stable():
            outs = []
            for _ in range(2):
                page.goto(BOI)
                boi_submit(3, 10, 1977, "nu")
                page.click(".boi-topics button:has-text('Sự nghiệp')")
                outs.append(page.locator("#boi-luan-giai").inner_text())
            assert outs[0] == outs[1], "cùng ngày sinh phải ra cùng kết quả"
            page.goto(BOI)
            boi_submit(4, 10, 1977, "nu")
            page.click(".boi-topics button:has-text('Sự nghiệp')")
            assert page.locator("#boi-luan-giai").inner_text() != outs[0], "ngày sinh khác nên ra kết quả khác"
        check("Cùng ngày sinh → cùng kết quả; khác ngày → khác kết quả", boi_stable)

        def boi_keyboard():
            page.goto(BOI)
            boi_submit(15, 8, 1995, "nam")
            page.focus("#boi-tab-taiLoc")
            page.keyboard.press("ArrowRight")
            expect(page.locator("#boi-tab-tinhDuyen")).to_be_focused()
            expect(page.locator("#boi-tab-tinhDuyen")).to_have_attribute("aria-selected", "true")
        check("Dùng phím mũi tên để chuyển chủ đề", boi_keyboard)

        def boi_cta_note():
            expect(page.locator(".boi-kq__note")).to_have_text("Nội dung mang tính tham khảo và giải trí.")
            expect(page.locator(".boi-tu-van a", has_text="Nhận tư vấn thêm")).to_have_attribute("href", re.compile("zalo"))
            expect(page.locator(".boi-tu-van a[href^='tel:']")).to_have_count(1)
        check("Có nút 'Nhận tư vấn thêm' (Zalo/hotline) và ghi chú tham khảo", boi_cta_note)

        def boi_privacy():
            assert "1995" not in page.url and "15" not in page.url.split("/")[-1], f"ngày sinh lộ trên URL: {page.url}"
            storage = page.evaluate("[localStorage.length, sessionStorage.length, document.cookie]")
            assert storage == [0, 0, ""], f"có lưu dữ liệu: {storage}"
        check("Không đưa ngày sinh lên URL, không lưu localStorage/cookie", boi_privacy)

        def boi_mobile():
            page.set_viewport_size({"width": 375, "height": 812})
            page.goto(BOI)
            boi_submit(15, 8, 1995, "nu")
            page.click(".boi-topics button:has-text('Gia đạo')")
            no_overflow(page)
            small = page.evaluate("""() => [...document.querySelectorAll('.boi-topics button, .boi-gt__opt span, .boi-field select, .boi-form__submit, .boi-tu-van .btn')]
                .map(e => [e.innerText || e.id, e.getBoundingClientRect().height]).filter(([, h]) => h < 44)""")
            assert not small, f"vùng chạm < 44px: {small}"
            load_all_images(page)
            page.screenshot(path=os.path.join(SHOTS, "boi_ket_qua_mobile.png"), full_page=True)
            page.set_viewport_size({"width": 1440, "height": 900})
            page.reload()
            boi_submit(15, 8, 1995, "nu")
            load_all_images(page)
            page.screenshot(path=os.path.join(SHOTS, "boi_ket_qua_desktop.png"), full_page=True)
        check("Mobile 375px: kết quả không tràn, nút chạm ≥ 44px", boi_mobile)

        print("\n[Responsive]")
        for vname, (w, h) in VIEWPORTS.items():
            for pname, url in [("home", "/index.html"), ("detail", "/goi-xong-nha-tay-ue.html"), ("boi", "/xem-boi.html")]:
                def resp(w=w, h=h, url=url, vname=vname, pname=pname):
                    page.set_viewport_size({"width": w, "height": h})
                    page.goto(base + url)
                    page.wait_for_load_state("networkidle")
                    load_all_images(page)
                    no_overflow(page)
                    # chữ nội dung không nhỏ hơn 12px
                    small = page.evaluate("""() => [...document.querySelectorAll('main p, main li, main a, main span, main h3')]
                        .filter(e => e.offsetParent && e.innerText.trim() && parseFloat(getComputedStyle(e).fontSize) < 12)
                        .map(e => e.innerText.slice(0, 30))""")
                    assert not small, f"chữ < 12px: {small[:3]}"
                    page.screenshot(path=os.path.join(SHOTS, f"{pname}_{vname}.png"), full_page=True)
                check(f"{vname} {w}px – {pname}: không tràn ngang, cỡ chữ ≥ 12px", resp)

        def mobile_menu():
            page.set_viewport_size({"width": 375, "height": 812})
            page.goto(base + "/index.html")
            expect(page.locator(".nav")).to_be_hidden()
            page.click(".nav-toggle")
            expect(page.locator(".nav")).to_be_visible()
            expect(page.locator(".nav-toggle")).to_have_attribute("aria-expanded", "true")
            page.click(".nav__list a:has-text('Vòng tay ngũ sắc')")
            page.wait_for_url(re.compile("vong-tay-ngu-sac"))
            expect(page.locator(".pd__info h1")).to_have_text("Vòng Tay Ngũ Sắc")
        check("Mobile: mở menu hamburger và điều hướng", mobile_menu)

        def mobile_submenu():
            page.set_viewport_size({"width": 375, "height": 812})
            page.goto(base + "/index.html")
            page.click(".nav-toggle")
            expect(page.locator(".nav__sub")).to_be_hidden()
            page.click(".nav__more-btn")
            expect(page.locator(".nav__sub")).to_be_visible()
            page.click(".nav__sub a:has-text('Nhang trầm')")
            page.wait_for_url(re.compile("nhang-tram"))
            expect(page.locator(".pd__info h1")).to_have_text("Nhang Trầm Hương Sạch")
            expect(page.locator(".nav__more-btn")).to_have_class(re.compile("active"))
        check("Mobile: mở 'Sản phẩm khác' và vào sản phẩm mới", mobile_submenu)

        def mobile_bottom_bar():
            page.set_viewport_size({"width": 375, "height": 812})
            page.goto(base + "/index.html")
            box = page.locator(".float-contact").bounding_box()
            assert box["width"] >= 370 and abs(box["y"] + box["height"] - 812) < 2, f"bar không ở đáy: {box}"
            # nút cuối trang không bị bar che
            page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
            last = page.locator(".footer__bottom").bounding_box()
            bar = page.locator(".float-contact").bounding_box()
            assert last["y"] + last["height"] <= bar["y"] + 1, "thanh liên hệ che mất footer"
        check("Mobile: thanh Gọi/Zalo dính đáy, không che nội dung", mobile_bottom_bar)

        def touch_targets():
            page.set_viewport_size({"width": 375, "height": 812})
            page.goto(base + "/moc-khoa-ty-huu.html")
            small = page.evaluate("""() => [...document.querySelectorAll('button, .btn, .card__btn, .float-contact a, .nav-toggle')]
                .filter(e => e.offsetParent).map(e => [e.innerText.trim().slice(0,20), e.getBoundingClientRect().height])
                .filter(([, h]) => h < 32)""")
            assert not small, f"vùng bấm quá nhỏ: {small}"
        check("Mobile: nút bấm cao ≥ 32px", touch_targets)

        print("\n[Lỗi runtime]")
        check("Không có lỗi JavaScript / console", lambda: (_ for _ in ()).throw(AssertionError(errors[:3])) if errors else None)
        local_fail = [u for u in failed_requests if "127.0.0.1" in u]
        check("Không có request 404 / lỗi tải file nội bộ",
              lambda: (_ for _ in ()).throw(AssertionError(local_fail[:3])) if local_fail else None)
        ext = sorted({u.split("/")[2] for u in external})
        def dist_clean_links():
            dist = os.path.join(ROOT, "dist")
            assert os.path.isdir(dist), "chưa có dist/ – chạy node build.js"
            bad = []
            for f in os.listdir(dist):
                if f.endswith(".html"):
                    html = open(os.path.join(dist, f), encoding="utf-8").read()
                    bad += [f"{f}: {m}" for m in re.findall(r'(?:href|action)="[a-z0-9-]+\.html[^"]*"', html)]
            assert not bad, bad[:5]
            for must in ["index.html", "xem-boi.html", "_headers", "sitemap.xml", "fonts", "js"]:
                assert os.path.exists(os.path.join(dist, must)), f"dist thiếu {must}"
            for never in ["home.png", "tests", "templates", "build.js"]:
                assert not os.path.exists(os.path.join(dist, never)), f"dist không được chứa {never}"
        check("dist/: link nội bộ dạng gọn (/moc-khoa-ty-huu), đủ file, không lẫn file thừa", dist_clean_links)

        check("Không gọi mạng bên ngoài khi chạy (font, thư viện, API)",
              lambda: (_ for _ in ()).throw(AssertionError(ext)) if ext else None)

        browser.close()
    srv.shutdown()

    passed = sum(1 for r in results if r[0])
    print(f"\nKết quả: {passed}/{len(results)} PASS")
    print(f"Ảnh chụp: {SHOTS}")
    sys.exit(0 if passed == len(results) else 1)


if __name__ == "__main__":
    main()

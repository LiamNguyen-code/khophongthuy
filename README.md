# Kho Phong Thủy

Website bán vật phẩm phong thủy + tính năng **Xem tử vi theo ngày sinh**. Chỉ có frontend (HTML/CSS/JS thuần), không backend, không database, không gọi mạng khi chạy.

## Chạy thử ở máy

```bash
python -m http.server 8080
# mở http://localhost:8080
```

## Build

Mỗi khi sửa `js/data.js`, `js/main.js` hoặc `templates/`:

```bash
node build.js
```

Lệnh này tạo sẵn các trang tĩnh chuẩn SEO (`index.html`, trang sản phẩm, `xem-boi.html`), `sitemap.xml`, `robots.txt`, `_headers` và thư mục **`dist/`** để deploy.

Trước khi đưa lên web, sửa `siteUrl`, `hotline`, `zalo` ở đầu `js/data.js`.

## Deploy (Cloudflare Pages)

- Kéo thả thư mục `dist/` vào Cloudflare Pages (Upload assets), **hoặc**
- Kết nối repo này: Build command `node build.js`, Output directory `dist`.

## Test

```bash
node tests/lich-am.test.js        # đổi âm lịch, can chi, nạp âm
node tests/kiem-tra-noi-dung.js   # nội dung luận giải (200 ngày sinh ngẫu nhiên)
python tests/e2e_test.py          # end-to-end (Playwright + Microsoft Edge)
```

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `js/data.js` | Thông tin cửa hàng, sản phẩm |
| `js/main.js` | Render header/footer/thẻ sản phẩm (dùng chung cho trình duyệt và build) |
| `js/boi/lich-am.js` | Đổi dương → âm lịch (thuật toán Hồ Ngọc Đức), can chi, nạp âm |
| `js/boi/noi-dung-*.js` | Nội dung luận giải – sửa tay trực tiếp |
| `js/boi/vat-pham-goi-y.js` | Nhãn mệnh / chủ đề của vật phẩm, điểm chấm gợi ý |
| `js/boi/luan-giai.js` | Ghép nội dung & chọn vật phẩm gợi ý |
| `js/boi/xem-boi.js` | Giao diện trang xem tử vi |
| `templates/` | Khung trang sản phẩm, trang xem tử vi |

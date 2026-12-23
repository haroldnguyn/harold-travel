# Harold Let’s Go

Website tiếng Anh cho dịch vụ tìm nguồn hàng tại Việt Nam, điều phối kiểm hàng và vận chuyển, và chuyến công tác do Harold Nguyen phụ trách từ Hà Nội. Du lịch riêng là dịch vụ bổ sung. Mã nguồn là HTML, CSS và JavaScript tĩnh. Website chạy trực tiếp từ thư mục `dist/`.

## Mở dự án

Nếu nhận được tệp Git bundle, chạy lệnh bên dưới trong thư mục chứa tệp. Gói bàn giao có một snapshot Git sạch của bản hiện tại.

```sh
git clone -b main harold-lets-go.git.bundle harold-lets-go
cd harold-lets-go
```

Nếu chỉ nhận thư mục mã nguồn, mở thư mục đó và chạy:

```sh
python3 -m http.server 3000 --directory dist
```

Mở `http://localhost:3000`. Lệnh trên dùng cho môi trường phát triển của bạn. Dừng bằng Ctrl+C.

## Bàn giao cho Claude

1. Mở thư mục kho Git trong Claude Code.
2. Cho Claude đọc `CLAUDE.md` và `docs/ARCHITECTURE.md`. Dùng `docs/CLAUDE-PROMPT.md` nếu muốn bắt đầu bằng một yêu cầu có sẵn.
3. Giao một đầu việc cụ thể. Ví dụ thay ảnh giới thiệu bằng ảnh Harold đã duyệt, hoặc bổ sung WhatsApp sau khi Harold xác nhận số và trạng thái tài khoản.
4. Xem thay đổi bằng `git diff`, chạy kiểm tra bên dưới rồi tạo commit. Có thể dùng nhánh riêng nếu muốn giữ bản đang triển khai làm điểm so sánh.

## Chỗ cần chỉnh

| Nội dung | Tệp |
| --- | --- |
| Trang chính, dịch vụ sourcing, chuyến thăm nhà máy và các dịch vụ bổ sung | `dist/index.html` |
| Kiểu chữ, màu sắc, bố cục và responsive | `dist/styles.css` |
| Năm lịch trình, lọc điểm đến, bản nháp yêu cầu | `dist/app.js` |
| Email, số WhatsApp, Instagram và Facebook | `dist/contact.js` |
| Chính sách xử lý yêu cầu và quy trình đặt dịch vụ | `dist/privacy.html` |
| Nguồn ảnh và tài nguyên kèm giấy phép | `dist/credits.html`, `dist/assets/` |
| Trang luật du lịch Việt Nam | `dist/vietnam-travel-law.html` |
| Danh sách trang cho công cụ tìm kiếm | `dist/sitemap.xml`, `dist/robots.txt` |
| Tự động đưa lên GitHub Pages | `.github/workflows/pages.yml` |
| Khai báo thư mục `dist/`, dùng trong bước kiểm tra | `.openai/hosting.json` |
| Kiểm tra ảnh và nhật ký 500 lượt tinh chỉnh diện cắt | `docs/IMAGE-QA.md`, `docs/image-framing-500.csv` |
| Vận hành và đưa bản mới lên | `docs/LAUNCH.md` |
| Quy trình báo giá sourcing và mẫu brief cho khách | `docs/SOURCING-OPERATIONS.md`, `docs/BUYER-BRIEF.md` |

## Kiểm tra

Kiểm tra tĩnh dùng Python 3.10+ và Node.js. Kiểm tra trình duyệt dùng Playwright.

```sh
python3 scripts/check.py
npm install --no-save --no-package-lock playwright
npx playwright install chromium
node scripts/browser-smoke.cjs
```

App tĩnh không cần cài package để chạy. Bài kiểm tra trình duyệt nạp tệp tĩnh qua fixture riêng và không gửi email hay tin nhắn. Có thể dùng biến `HLG_CHROMIUM` để trỏ tới Chromium đã cài.

## Triển khai

Website chạy ở https://trip.haroldbusiness.com trên GitHub Pages. Mỗi lần nhánh `main` có thay đổi, `.github/workflows/pages.yml` chạy `scripts/check.py` rồi đưa thư mục `dist/` lên trang thật. Vì vậy chỉ đẩy `main` khi Harold đã duyệt. Các bước, mốc luật cần xem lại và cách quay về bản cũ nằm ở `docs/LAUNCH.md`.

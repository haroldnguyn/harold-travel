# Vận hành và đưa bản mới lên

## Hiện tại

- Website chạy công khai ở https://trip.haroldbusiness.com trên GitHub Pages, bắt buộc HTTPS.
- Tên miền `haroldbusiness.com` quản lý ở Cloudflare. Bản ghi `trip` trỏ về GitHub Pages và để chế độ DNS only. Bản ghi `edu` thuộc website Harold Edu, không sửa khi làm việc với kho này.
- Khách gửi yêu cầu bằng email hoặc WhatsApp từ bản nháp trong trình duyệt. Website không lưu yêu cầu, không gửi tin tự động và không nhận thanh toán.
- Kênh công khai nằm trong `dist/contact.js`: email, WhatsApp, Instagram, Facebook.
- `dist/sitemap.xml` và `dist/robots.txt` giúp công cụ tìm kiếm thấy đủ các trang.

## Đưa bản mới lên

1. Sửa trên một nhánh riêng. Bản gốc trên máy của Harold và nhánh `main` trên GitHub phải cùng một phiên bản.
2. Chạy `python3 scripts/check.py`. Nếu thay đổi chạm tới form, bộ lọc hay liên kết, chạy thêm `node scripts/browser-smoke.cjs`.
3. Xem các phần đã sửa ở cỡ điện thoại và cỡ máy tính.
4. Gửi Harold xem bản nháp. Chỉ đưa lên khi Harold đồng ý.
5. Đẩy nhánh `main`. `.github/workflows/pages.yml` chạy kiểm tra rồi đưa thư mục `dist/` lên, thường mất khoảng một phút.
6. Mở trang thật và xem lại đúng những chỗ đã sửa.
7. Ghi phiên bản mới vào sổ khôi phục và làm một bản sao lưu đầy đủ trên máy của Harold.

Muốn quay lại bản cũ, dùng `git revert` cho thay đổi có lỗi rồi đẩy `main`. Không viết lại lịch sử của `main`.

## Khi thêm, xóa hoặc đổi tên trang

- Cập nhật `dist/sitemap.xml`. `scripts/check.py` báo lỗi nếu sitemap không khớp với các trang trong `dist/`.
- Đặt ngày `lastmod` theo ngày sửa nội dung.
- Thêm link vào chân trang của mọi trang nếu khách cần tìm thấy trang mới.

## Nội dung pháp lý

- Trang `vietnam-travel-law.html` ghi ngày kiểm tra luật, bảng văn bản và nhật ký cập nhật. Khi luật đổi, sửa cả ba chỗ.
- Trang `privacy.html` có tiếng Anh và tiếng Việt. Sửa hai phần cùng lúc.
- Công ty có giấy phép lữ hành ký hợp đồng, chạy tour và nhận tiền của khách. Công ty vận tải có giấy phép quyết định giá cước và ký hợp đồng xe. Công ty môi giới lo việc xem và thuê nhà. Câu chữ mới phải giữ đúng ba vai trò này.
- Tên hộ kinh doanh, địa chỉ, mã số thuế, tên và số giấy phép công ty lữ hành chỉ đăng khi Harold cung cấp và duyệt.
- Các mốc cần xem lại: 01/02/2027 (Nghị định 444/2026 về phạt trong thương mại điện tử), 28/02/2027 (Nghị quyết 66.18 hết hiệu lực), 01/3/2027 (Luật 51/2026 sửa Luật Du lịch), 01/7/2027 (Luật 27/2026 và luật kinh doanh bất động sản mới).

## An toàn

- Kho này công khai. Không đưa lên giấy tờ cá nhân, CV, tài liệu của khách, mật khẩu, mã đăng nhập hay token.
- Harold tự đăng nhập và tự gõ mã xác minh ở GitHub, Cloudflare và Google.

## Mẫu brief và báo giá

Dùng mẫu trong `docs/BUYER-BRIEF.md` và cách báo giá trong `docs/SOURCING-OPERATIONS.md`.

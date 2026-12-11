# Kiểm tra phiên bản hiện tại

- Chạy `python3 scripts/check.py` để kiểm tra HTML, liên kết nội bộ, nguồn ảnh, tài nguyên CSS và cú pháp JavaScript.
- Chạy `node scripts/browser-smoke.cjs` để kiểm tra Chromium ở 320, 390, 768, 1024, 1440 và 1920 px. Bài kiểm tra giải mã chín ảnh ở mỗi độ rộng, kiểm tra nguồn ảnh điện thoại, menu, hành trình, form sourcing, nhà máy, freight và đưa đón.
- Kiểm tra dữ liệu mua hàng được đưa đúng vào bản nháp, ẩn với yêu cầu ngoài phạm vi và còn nguyên khi sửa. Kiểm tra bản nháp email, sao chép, liên kết thử cho WhatsApp và mạng xã hội, cùng email dự phòng khi JavaScript tắt.
- Xem `docs/IMAGE-QA.md` và nhật ký 500 lượt để kiểm tra góc cắt. Bộ kiểm tra có thể xuất ảnh vào thư mục chỉ định bằng biến `HLG_SCREENSHOT_DIR`.

Bài kiểm tra chạy trên bản tĩnh riêng. Không gửi tin nhắn hoặc email thật từ form. Cần xác nhận kênh Meta và WhatsApp thật trước khi dùng chúng để nhận yêu cầu.

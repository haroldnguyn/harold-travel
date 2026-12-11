# Tài khoản và ra mắt

## Hiện tại

Bản website được triển khai ở chế độ riêng. Email công khai đã được cấu hình để khách mở bản nháp yêu cầu. Số WhatsApp với mã quốc gia, Facebook Page và Instagram Business cần Harold xác nhận hoặc hoàn tất trong Meta. Website chưa gửi tin tự động và chưa xử lý thanh toán.

## Định vị và mẫu brief

Giới thiệu Harold Let’s Go là đầu mối sourcing tại Hà Nội cho khách mua hàng và đội công tác quốc tế. Dẫn khách vào một trong hai luồng tìm nguồn từ xa hoặc sang Việt Nam gặp nhà cung cấp. Dùng mẫu trong `docs/BUYER-BRIEF.md` và cách báo giá trong `docs/SOURCING-OPERATIONS.md`.

## Kết nối kênh

1. Harold đăng nhập Meta bằng tài khoản Facebook hiện có, tạo Facebook Page cho Harold Let’s Go và chọn danh mục phù hợp. Tạo tài khoản Instagram riêng cho thương hiệu, chuyển sang tài khoản chuyên nghiệp rồi liên kết với Page.
2. Harold xác nhận số WhatsApp dạng quốc tế và kiểm tra số đang chạy WhatsApp thường hay WhatsApp Business. Dùng bước xác minh do Meta cung cấp. Khi số đã được duyệt để dùng công khai, cập nhật `whatsappNumber` ở `dist/contact.js`. Thêm `instagramHandle` và `facebookUrl` sau khi tạo tài khoản.
3. Mở website trên điện thoại và máy tính để kiểm tra liên kết. Dùng một tài khoản kiểm tra do Harold kiểm soát để xác nhận nhận và trả lời được yêu cầu. Người kiểm tra có thể dùng nút Copy inquiry để chuẩn bị bản nháp.
4. Nếu cần WhatsApp Cloud API, dùng Meta quản lý ứng dụng, số kiểm tra, webhook và token. Đăng ký số chính thức và kiểm tra khả năng dùng cùng WhatsApp Business App trước khi chọn chuyển số. Bước này cần cấu hình phía máy chủ cho tự động hóa. Liên kết nhắn tin trên web dùng click-to-chat và có thể hoạt động độc lập.

[Meta Business Suite](https://business.facebook.com/) · [Kết nối Instagram với Facebook](https://www.facebook.com/business/help/898752960195806) · [Kết nối Page với WhatsApp](https://www.facebook.com/business/help/1583303048513172) · [WhatsApp Cloud API](https://developers.facebook.com/documentation/business-messaging/whatsapp/get-started)

## Trước khi bật công khai

- Kiểm tra tên pháp nhân, thông tin đại diện, dịch vụ nhận trực tiếp và dịch vụ do bên thứ ba cung cấp. Chỉ đăng thông tin danh tính, liên hệ và giấy phép đã xác minh.
- Chốt phí sourcing, phí đối tác, loại tiền, quyền phê duyệt đơn, nơi nhận tiền, tiêu chí QC, điều khoản đổi trả và trách nhiệm giao hàng.
- Mở công khai sau khi Harold duyệt phạm vi, danh tính và kênh liên hệ. Kiểm tra URL mới từ cửa sổ chưa đăng nhập.
- Đo số yêu cầu có thể báo giá, số báo giá được gửi và số đặt dịch vụ. Dùng phản hồi thực tế để ưu tiên tài liệu, nội dung và lộ trình tiếp theo.

[Hướng dẫn ra mắt và mẫu nội dung mạng xã hội](https://chatgpt.com/space/page_c528ba70332c8191baa73d2c903f0108)

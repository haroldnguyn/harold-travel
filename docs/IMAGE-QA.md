# Kiểm tra ảnh và khung cắt

## Thay đổi trên website

- Hàng dịch vụ xe trên trang chủ dùng ảnh đường trên cao ở Hà Nội (Unsplash), hàng thăm nhà máy dùng ảnh xưởng gốm Bát Tràng, đều có ghi nguồn. Phần giới thiệu dùng ảnh Harold cầm lái theo lựa chọn của Harold ngày 25/12/2026. Xe cho khách vẫn do công ty có giấy phép chạy.
- Ảnh đầu trang có bản ngang và dọc, mỗi bản có thêm nguồn nhỏ. Ảnh thẻ chọn nguồn theo kích thước hiển thị. Ảnh chính tải ưu tiên và ảnh dưới nếp gấp tải khi gần vùng nhìn.
- Mỗi ảnh có tỷ lệ kích thước khai báo, mô tả thay thế và điểm cắt theo khoảng độ rộng. Trang ghi nguồn và giấy phép cho các ảnh đang dùng.

## 500 lượt tinh chỉnh có số đo

Đã đo chín khung ảnh ở năm độ rộng tham chiếu trên Chromium. Với từng ảnh, điểm chủ thể và vị trí mong muốn được chọn khi xem ảnh. Công cụ tính vùng dư khi ảnh phủ khung và điều chỉnh `object-position` theo từng lượt. Chỉ ghi nhận lượt làm giảm tổng độ lệch còn lại của điểm cắt so với mục tiêu khả thi đã chọn. Đây là thước đo bố cục ảnh. Giao diện tổng thể được xem lại bằng ảnh chụp máy tính và điện thoại.

- Độ rộng dùng để đo khung: 360, 640, 900, 1200 và 1600 px.
- Tổng chênh lệch điểm cắt giảm từ 988,015 px CSS cộng dồn xuống gần 0 theo mô hình. Mỗi lượt điều chỉnh khoảng 1,976 px CSS cộng dồn.
- `image-framing-500.csv` ghi đủ 500 lượt, thông số trước và sau, cùng mức chênh lệch. `image-frame-measurements.json` lưu dữ liệu đầu vào đã đo.
- Các CSS cuối cùng nằm ở `dist/image-framing.css`. Khi thay ảnh hoặc bố cục, xem lại điểm chủ thể trong `scripts/tune-framing.py`, đo bằng `node scripts/measure-frames.cjs`, rồi chạy `python3 scripts/tune-framing.py`.

## Xác minh và dọn dữ liệu

- Kiểm tra liên kết, cú pháp và giải mã 54 khung ảnh ở sáu độ rộng. Xác nhận điện thoại DPR 1 tải bản hero nhỏ và DPR 2 tải bản sắc nét hơn. Kiểm tra cả thao tác mở yêu cầu sourcing, công tác, vận chuyển và hành trình bổ sung.
- Dọn tám ảnh hero và ảnh mạng xã hội du lịch bị thay thế, CSS của dải lối tắt cũ và nhật ký phiên bản đã lưu trữ. Giữ hai tài nguyên thương hiệu được liên kết từ hướng dẫn ra mắt.
- Gói Claude gồm snapshot của phiên bản hiện tại và Git bundle sạch. Kho triển khai riêng còn lịch sử để có thể truy lại các phiên bản cũ.

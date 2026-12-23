# Cấu trúc và luồng hoạt động

## Trải nghiệm khách hàng

Trang chính mở bằng ảnh Hà Nội lúc hoàng hôn, giới thiệu sourcing từ xa và chuyến thăm nhà máy. Nội dung dẫn tới các khâu mua hàng, lịch công tác mẫu, hậu cần, giới thiệu Harold và form báo giá. Các tour riêng nằm ở phần bổ sung.

| Điểm bắt đầu | Luồng |
| --- | --- |
| Khách tìm nguồn từ xa | Chọn Remote product sourcing, điền sản phẩm, công ty, số lượng và thị trường đích, rồi mở bản nháp để đính kèm ảnh nếu cần |
| Khách cần kiểm hàng hoặc vận chuyển | Chọn Sample, inspection and freight coordination và nêu yêu cầu cho nhà cung cấp |
| Khách muốn có ý tưởng du lịch | Lọc thời lượng và điểm đến, mở lịch trình, rồi chọn Plan this itinerary |
| Khách chỉ cần một dịch vụ | Chọn dịch vụ, form điền sẵn loại yêu cầu và hiện trường thông tin phù hợp |
| Khách đi công tác | Xem ví dụ chuyến khảo sát, mở form dành cho doanh nghiệp, điền ngành và mục tiêu |
| Khách đã sẵn sàng | Xem bản nháp, sửa nếu cần rồi mở email hoặc WhatsApp đã cấu hình |

## File và dữ liệu

- `dist/index.html` lưu thứ tự nội dung, các thẻ lịch trình và form HTML.
- `dist/app.js` lưu dữ liệu chi tiết trong `journeys`. Mỗi mã lịch trình được dùng trong `data-tour` và URL `?journey=`. Khi thêm hoặc sửa lịch trình, cập nhật cả dữ liệu chi tiết và thẻ cùng mã. `data-length` và `data-regions` điều khiển bộ lọc.
- `serviceDetailOptions` điều khiển trường tùy chọn theo dịch vụ. Giá trị option trong form và `data-service` của nút cần khớp giá trị dùng trong JavaScript. `procurementServices` xác định các loại yêu cầu hiện trường công ty, số lượng và thị trường đích. Fieldset bị vô hiệu hóa với các dịch vụ khác để dữ liệu mua hàng không bị đưa vào yêu cầu ngoài phạm vi.
- Bản nháp được tạo bằng `FormData`, mã hóa khi tạo URL email hoặc WhatsApp, và giữ trong bộ nhớ của trang. Website chưa có hệ thống lưu yêu cầu, thanh toán hay CRM.
- `dist/contact.js` định nghĩa các kênh công khai. Mảng điều khiển liên kết chỉ hiện kênh có cấu hình hợp lệ. Email dự phòng khi tắt JavaScript là một liên kết riêng trong HTML.
- `.github/workflows/pages.yml` đưa `dist/` lên GitHub Pages khi nhánh `main` thay đổi. `scripts/check.py` đọc đường dẫn `dist/` từ `.openai/hosting.json`, nên giữ tệp đó.
- `dist/sitemap.xml` liệt kê các trang công khai và `dist/robots.txt` trỏ tới sitemap. Bước kiểm tra báo lỗi nếu sitemap không khớp với các trang.

## Tư liệu

Năm hành trình được biên tập từ các lịch trình Hà Nội, Ninh Bình, tour Hà Nội 3 ngày 2 đêm và chuyến Việt Nam 10 ngày mà Harold cung cấp. Tệp `services.docx` và yêu cầu của Harold định hình nội dung dịch vụ. Bản bàn giao có nội dung đã biên tập dùng trên website. Tư liệu gốc vẫn ở cuộc trò chuyện ban đầu.

Giá niêm yết, tên nhà cung cấp, điều khoản cuối cùng và thông tin pháp nhân cần được xác nhận trước khi dùng trong một báo giá thực tế. Nguồn ảnh được dẫn ở `dist/credits.html`. Giấy phép font nằm cạnh các tệp font trong `dist/assets/`.

[Du lịch Ninh Bình](https://vietnam.travel/place-to-go/red-river-delta/ninh-binh/) · [UNESCO Tràng An](https://whc.unesco.org/en/list/1438/) · [UNESCO Hạ Long và Cát Bà](https://whc.unesco.org/en/list/672/) · [Cổng thị thực điện tử Việt Nam](https://evisa.gov.vn/)

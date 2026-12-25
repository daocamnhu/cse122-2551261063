
# Bài 30 - Bảng điều khiển quản trị Admin Dashboard

## 1. Giới thiệu

Xây dựng giao diện quản trị CSE.TLU Admin bằng Bootstrap 6. Trang tổng hợp các thông tin quan trọng của học phần Web, bao gồm số lượng sinh viên, tình hình nộp bài, điểm trung bình và tiến độ hoàn thành từng chương.

## 2. Công nghệ sử dụng

- HTML5: Tạo cấu trúc và nội dung trang.
- CSS3: Thiết kế bố cục, màu sắc và khả năng hiển thị trên nhiều thiết bị.
- Bootstrap 6.0.0-alpha.2: Xây dựng sidebar, card, navigation, progress và list group.

## 3. Cấu trúc thư mục

```text
ex30/
├── index.html
└── css/
    └── style.css
```

## 4. Các thành phần chính

### Thanh điều hướng
- Hiển thị tên hệ thống CSE.TLU Admin.
- Gồm các mục Tổng quan, Sinh viên, Bài tập và Báo cáo.
- Làm nổi bật mục đang được lựa chọn.

### Khu vực thống kê
Gồm 4 thẻ thông tin:
- Sinh viên: 128.
- Đã nộp: 96.
- Chưa nộp: 32.
- Điểm trung bình: 7.8.

Mỗi thẻ có màu sắc riêng và thanh tiến độ tương ứng.

### Tiến độ học tập
Hiển thị tình trạng hoàn thành của 4 chương:
- HTML5 Cơ bản.
- JavaScript DOM.
- CSS3 Hiện đại.
- Bootstrap 6.

Các huy hiệu màu sắc giúp phân biệt trạng thái học tập.

## 5. Responsive

- Trên màn hình lớn: Sidebar nằm bên trái, nội dung chính chiếm phần còn lại.
- Trên máy tính bảng: Sidebar chuyển lên phía trên, các thẻ thống kê được sắp xếp thành 2 cột.
- Trên điện thoại: Các thẻ thống kê hiển thị theo từng hàng để dễ theo dõi.

## 6. Cách chạy chương trình

1. Mở thư mục `ex30` bằng Visual Studio Code.
2. Mở file `index.html`.
3. Chạy bằng Live Server hoặc trình duyệt.
4. Thay đổi kích thước cửa sổ để kiểm tra giao diện responsive.

## 7. Kết quả

Hoàn thành giao diện Admin Dashboard với bố cục quản trị rõ ràng, có thanh điều hướng, các thẻ thống kê, thanh tiến độ và danh sách trạng thái học tập.

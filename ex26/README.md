# Bài 26 - Form đăng ký Câu lạc bộ Lập trình Web

## 1. Introduction

Bài tập thực hiện xây dựng trang web đăng ký tham gia Câu lạc bộ Lập trình Web dành cho sinh viên.

Biểu mẫu cung cấp các trường thông tin cần thiết để người dùng điền thông tin cá nhân, đăng ký lớp học, lựa chọn những kỹ năng quan tâm và chia sẻ mong muốn khi tham gia câu lạc bộ. Trang web được thiết kế với bố cục trực quan, dễ thao tác và tương thích với nhiều thiết bị.

## 2. Technologies Used

- HTML5: Tạo cấu trúc nội dung và các trường nhập liệu của biểu mẫu.
- CSS3: Xây dựng giao diện, định dạng các thành phần và tối ưu hiển thị trên nhiều màn hình.
- JavaScript: Xử lý thao tác người dùng, xác thực thông tin và phản hồi kết quả đăng ký.
- Bootstrap 6 Alpha 2: Hỗ trợ thiết kế giao diện và bố trí các thành phần.
- Visual Studio Code: Môi trường viết và chỉnh sửa mã nguồn.
- Live Server: Khởi chạy website và xem kết quả trực tiếp trên trình duyệt.

## 3. Folder Structure

```text
ex26/
├── index.html
├── README.md
├── css/
│   └── style.css
└── js/
    └── script.js
```

## 4. Features and Interface

- Cung cấp biểu mẫu đăng ký tham gia Câu lạc bộ Lập trình Web.
- Cho phép người dùng điền họ tên, mã sinh viên và email.
- Hỗ trợ chọn lớp học phù hợp.
- Cung cấp các tùy chọn kỹ năng gồm HTML/CSS, JavaScript và Bootstrap.
- Có khu vực nhập nội dung về định hướng và mục tiêu cá nhân.
- Yêu cầu người đăng ký xác nhận cam kết trước khi hoàn tất.
- Kiểm tra những thông tin cần thiết trước khi gửi biểu mẫu.
- Sử dụng HTML validation để xác thực định dạng địa chỉ email.
- Thông báo kết quả sau khi đăng ký thành công.
- Tích hợp chức năng đặt lại để xóa thông tin đã nhập.
- Giao diện có khả năng hiển thị linh hoạt trên máy tính, máy tính bảng và điện thoại.
- Thiết lập hiệu ứng focus giúp người dùng dễ dàng xác định trường đang thao tác.

## 5. How to Run

1. Khởi động Visual Studio Code và mở thư mục `cse122-2551261075`.
2. Tìm và truy cập thư mục `ex26`.
3. Mở tệp `index.html` trong trình soạn thảo.
4. Nhấn chuột phải và chọn **Open with Live Server**.
5. Trình duyệt sẽ tự động mở trang đăng ký Câu lạc bộ Lập trình Web.

## 6. Interface Screenshot

![Ex26 Registration Form](images/ex26-screenshot.png)
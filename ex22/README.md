# Bài 22 - Xây dựng giao diện chuyển đổi Light / Dark Mode

## 1. Overview

Bài tập thực hành thiết kế website tích hợp chức năng thay đổi giao diện giữa hai chế độ sáng và tối bằng HTML, CSS và JavaScript.

Người dùng có thể dễ dàng chuyển đổi cách hiển thị thông qua nút gạt. Việc sử dụng CSS Variables giúp quản lý màu sắc linh hoạt, đồng thời JavaScript đảm nhiệm việc thay đổi trạng thái giao diện khi có thao tác tương tác.

## 2. Technologies

- **HTML5:** Xây dựng cấu trúc và các thành phần của trang web.
- **CSS3:** Trang trí giao diện với CSS Variables, Flexbox và Media Queries.
- **JavaScript:** Xử lý sự kiện và điều khiển chức năng chuyển đổi giữa hai chế độ hiển thị.

## 3. Project Structure

```text
ex22/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── light-mode.png
    └── dark-mode.png
```

## 4. Main Features

- Tích hợp nút gạt cho phép thay đổi qua lại giữa Light Mode và Dark Mode.
- Khai báo CSS Variables để quản lý các giá trị màu sắc của từng giao diện.
- Sử dụng JavaScript để thêm hoặc loại bỏ class `toi` trên phần tử `body`.
- Tạo hiệu ứng chuyển đổi màu sắc mượt mà khi thay đổi chế độ.
- Cập nhật thông tin trạng thái để người dùng nhận biết giao diện đang được sử dụng.
- Tối ưu khả năng hiển thị trên màn hình nhỏ bằng Media Queries.
- Hỗ trợ thiết lập giảm hiệu ứng chuyển động nhằm cải thiện trải nghiệm sử dụng.

## 5. How to Run

1. Khởi động Visual Studio Code.
2. Mở thư mục chứa bài tập `ex22`.
3. Tìm và mở file `index.html`.
4. Nhấp chuột phải vào file và chọn **Open with Live Server**.
5. Trình duyệt sẽ hiển thị website với chức năng chuyển đổi giao diện sáng và tối.


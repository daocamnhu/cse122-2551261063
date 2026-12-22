# Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## 1. Giới thiệu

Bài thực hành xây dựng ứng dụng máy tính bỏ túi đơn giản bằng HTML, CSS và JavaScript. Website mô phỏng một chiếc máy tính thông thường, cho phép người dùng nhập biểu thức toán học, thực hiện phép tính và hiển thị kết quả.

## 2. Chức năng chính

- Nhập các chữ số từ 0 đến 9 và dấu thập phân.
- Thực hiện các phép tính cộng, trừ, nhân, chia và phần trăm.
- Hỗ trợ sử dụng dấu ngoặc để nhóm biểu thức.
- Nút C: Xóa toàn bộ nội dung đang nhập.
- Nút =: Tính toán và hiển thị kết quả.
- Hỗ trợ thao tác nhập liệu bằng bàn phím nếu được triển khai.

## 3. Công nghệ sử dụng

- **HTML5:** Xây dựng cấu trúc giao diện.
- **CSS3:** Thiết kế giao diện, màu sắc và bố cục bàn phím bằng CSS Grid.
- **JavaScript:** Xử lý sự kiện, nhập dữ liệu và thực hiện các phép tính.

## 4. Cấu trúc thư mục

```text
cse122-<ma-sinh-vien>/
└── ex15/
    ├── README.md
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

### Vai trò các tệp

- `index.html`: Trang chính của ứng dụng.
- `css/style.css`: Chứa toàn bộ mã CSS định dạng giao diện.
- `js/script.js`: Chứa mã JavaScript xử lý các chức năng của máy tính.
- `README.md`: Giới thiệu và mô tả bài thực hành.

## 5. Thiết kế giao diện

### Vỏ máy tính
- Chiều rộng: 320px.
- Màu nền: `#111827`.
- Bo góc: 16px.
- Đổ bóng: `0 20px 50px rgba(0, 0, 0, 0.5)`.

### Màn hình hiển thị
- Màu nền: `#022c22`.
- Màu chữ: `#4ade80`.
- Sử dụng phông chữ monospace.
- Nội dung được căn phải.
- Dòng trên hiển thị biểu thức đang nhập.
- Dòng dưới hiển thị kết quả với cỡ chữ 34px.

### Bàn phím
- Sử dụng CSS Grid với 4 cột và 5 hàng.
- Các nút số có nền xanh xám `#25313f`.
- Các nút phép tính có nền xanh dương `#0d6efd`.
- Nút C có nền đỏ `#dc2626`.
- Nút = có nền xanh lá `#16a34a`.
- Nút số 0 chiếm hai cột bằng thuộc tính `grid-column: span 2`.

## 6. Cách chạy chương trình

1. Tải hoặc clone repository về máy tính.
2. Mở thư mục `ex15` bằng Visual Studio Code.
3. Mở tệp `index.html` bằng trình duyệt hoặc sử dụng Live Server.
4. Sử dụng các nút trên giao diện để nhập biểu thức và thực hiện phép tính.

## 7. Mục tiêu thực hành

- Rèn luyện kỹ năng xây dựng giao diện bằng HTML và CSS.
- Sử dụng CSS Grid để bố trí các nút máy tính.
- Thực hành xử lý sự kiện click và sự kiện bàn phím bằng JavaScript.
- Làm quen với việc xử lý biểu thức toán học.
- Biết cách tổ chức mã nguồn thành các tệp HTML, CSS và JavaScript riêng biệt.

---

**Bài 15 – Ứng dụng Máy tính bỏ túi đơn giản (Calculator).**

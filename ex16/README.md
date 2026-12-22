# Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## 1. Giới thiệu

Bài thực hành xây dựng ứng dụng quản lý danh sách việc cần làm (To-do List) bằng HTML, CSS và JavaScript. Ứng dụng cho phép người dùng thêm, xóa và đánh dấu trạng thái hoàn thành của từng công việc, đồng thời tự động thống kê số lượng công việc chưa hoàn thành.

## 2. Chức năng chính

- **Thêm công việc:** Nhập tên công việc vào ô nhập liệu và nhấn nút "Thêm" hoặc phím Enter để thêm vào danh sách.
- **Đánh dấu hoàn thành:** Nhấn vào ô vuông hoặc dòng công việc để thay đổi trạng thái hoàn thành.
- **Hiển thị trạng thái:** Công việc đã hoàn thành sẽ có ô đánh dấu màu tím, chữ chuyển sang màu xám và được gạch ngang.
- **Xóa công việc:** Nhấn nút "Xoá" để loại bỏ công việc khỏi danh sách.
- **Thống kê công việc:** Tự động cập nhật số lượng công việc chưa hoàn thành sau mỗi thao tác thêm, xóa hoặc đánh dấu hoàn thành.

## 3. Công nghệ sử dụng

- **HTML5:** Xây dựng cấu trúc giao diện ứng dụng.
- **CSS3:** Thiết kế giao diện, màu sắc, bố cục và hiệu ứng hiển thị trạng thái công việc.
- **JavaScript:** Quản lý mảng dữ liệu công việc, thao tác DOM, xử lý sự kiện và cập nhật số lượng công việc chưa hoàn thành.

## 4. Cấu trúc thư mục

Bài làm được tổ chức theo cấu trúc quy định:

```text
cse122-<ma-sinh-vien>/
└── ex16/
    ├── README.md
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
        └── script.js
```

### Vai trò các tệp

- `index.html`: Trang chính, chứa cấu trúc giao diện ứng dụng.
- `css/style.css`: Chứa toàn bộ mã CSS định dạng giao diện.
- `js/script.js`: Chứa mã JavaScript xử lý các chức năng của ứng dụng.
- `README.md`: Giới thiệu và mô tả bài thực hành.

## 5. Thiết kế giao diện

### Khung ứng dụng
- Chiều rộng: `600px`.
- Màu nền: `#FFFFFF`.
- Bo góc: `12px`.
- Sử dụng hiệu ứng đổ bóng để tạo chiều sâu cho giao diện.
- Ẩn nội dung tràn ra ngoài bằng `overflow: hidden`.

### Thanh tiêu đề
- Màu nền: `#6d28d9`.
- Màu chữ: `#FFFFFF`.
- Padding: `18px 24px`.
- Hiển thị tiêu đề "Danh sách việc cần làm" và phần mô tả phụ.

### Thanh nhập liệu
- Gồm một ô nhập tên công việc và nút "Thêm".
- Ô nhập liệu sử dụng `flex: 1` để chiếm phần không gian còn lại.
- Nút thêm có màu nền tím `#6d28d9`.
- Hỗ trợ thêm công việc bằng nút bấm hoặc phím Enter.

### Danh sách công việc
Mỗi công việc gồm:
- Ô đánh dấu trạng thái hoàn thành.
- Tên công việc.
- Nút "Xoá" để xóa công việc.

Khi công việc được đánh dấu hoàn thành:
- Ô đánh dấu chuyển sang màu tím `#6d28d9`.
- Tên công việc được gạch ngang.
- Màu chữ chuyển sang xám `#9ca3af`.

### Nút xóa
- Màu nền: `#fde2e2`.
- Màu chữ: `#b91c1c`.
- Bo góc: `6px`.
- Padding: `5px 12px`.

### Chân danh sách
Hiển thị thống kê số lượng công việc chưa hoàn thành theo định dạng:

"Còn X việc chưa hoàn thành".

Số lượng được cập nhật tự động khi người dùng thêm, xóa hoặc thay đổi trạng thái công việc.

## 6. Cách chạy chương trình

1. Tải hoặc clone repository về máy tính.
2. Mở thư mục `ex16` bằng Visual Studio Code.
3. Mở tệp `index.html` bằng trình duyệt hoặc sử dụng tiện ích Live Server.
4. Nhập tên công việc và nhấn "Thêm" để tạo công việc mới.
5. Nhấn vào công việc để đánh dấu hoàn thành hoặc sử dụng nút "Xoá" để xóa công việc.

## 7. Mục tiêu thực hành

- Rèn luyện kỹ năng xây dựng giao diện bằng HTML5 và CSS3.
- Thực hành quản lý dữ liệu bằng mảng trong JavaScript.
- Sử dụng DOM để thêm, xóa và cập nhật các phần tử HTML.
- Xử lý sự kiện click và keydown.
- Xây dựng chức năng bật/tắt trạng thái hoàn thành của công việc.
- Sử dụng JavaScript để tự động thống kê và cập nhật dữ liệu trên giao diện.

---

**Bài 16 – Ứng dụng Quản lý danh sách việc cần làm (To-do List).**
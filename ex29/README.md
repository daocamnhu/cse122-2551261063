
# Bài 29 - Bảng dữ liệu sinh viên và phân trang

## 1. Giới thiệu

Xây dựng giao diện quản lý kết quả học tập bằng Bootstrap 6. Trang hiển thị danh sách sinh viên dưới dạng bảng, kèm thông tin điểm trung bình và trạng thái học tập. Ngoài ra, giao diện có thanh phân trang để mô phỏng việc chuyển đổi giữa các trang dữ liệu.

## 2. Công nghệ sử dụng

- HTML5: Xây dựng cấu trúc trang.
- CSS3: Tùy chỉnh màu sắc, khoảng cách và giao diện.
- Bootstrap 6.0.0-alpha.2: Sử dụng các thành phần bảng, huy hiệu, thẻ và phân trang.

## 3. Cấu trúc thư mục

```text
ex29/
├── index.html
└── css/
    └── style.css
```

## 4. Các chức năng và thành phần

- Hiển thị tiêu đề Bảng kết quả học tập.
- Sử dụng huy hiệu để thể hiện học kỳ hiện tại.
- Trình bày danh sách 5 sinh viên với đầy đủ thông tin.
- Phân biệt trạng thái Đạt và Thi lại bằng màu sắc.
- Sử dụng bảng có hiệu ứng xen kẽ và đổi màu khi di chuột.
- Bổ sung thanh phân trang gồm các nút Trước, 1, 2, 3 và Sau.
- Khi chọn số trang, trạng thái trang đang chọn được cập nhật.
- Bảng có thể cuộn ngang khi hiển thị trên màn hình nhỏ.

## 5. Cách chạy bài

1. Mở thư mục `ex29` bằng Visual Studio Code.
2. Mở file `index.html`.
3. Chạy bằng Live Server hoặc mở trực tiếp trên trình duyệt.
4. Thu nhỏ cửa sổ trình duyệt để kiểm tra khả năng hiển thị responsive.

## 6. Kết quả

Hoàn thành giao diện bảng kết quả học tập với Bootstrap 6, đáp ứng các yêu cầu về trình bày dữ liệu, huy hiệu trạng thái và phân trang.

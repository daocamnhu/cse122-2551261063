# Bài 28 - Trình chiếu ảnh Carousel và Tabs

## 1. Project Overview

Bài tập xây dựng website khám phá các địa điểm du lịch nổi tiếng thông qua hình ảnh và nội dung giới thiệu.

Trang web kết hợp hai thành phần chính là Carousel và Tabs của Bootstrap 6. Carousel giúp người dùng quan sát lần lượt các danh lam thắng cảnh, trong khi Tabs phân chia thông tin thành từng nội dung riêng biệt như giới thiệu, lịch trình và chi phí chuyến đi.

## 2. Tools and Technologies

- **HTML5:** Xây dựng bố cục trang và tổ chức các thành phần hiển thị.
- **CSS3:** Tùy chỉnh giao diện, kích thước hình ảnh, vị trí chú thích và khả năng hiển thị responsive.
- **JavaScript:** Theo dõi sự kiện chuyển đổi hình ảnh và xử lý tương tác bổ sung.
- **Bootstrap 6 Alpha 2:** Cung cấp các thành phần Carousel, Nav Pills, Tab Content và hệ thống tiện ích.
- **Visual Studio Code:** Phục vụ quá trình xây dựng và chỉnh sửa chương trình.
- **Live Server:** Chạy thử website trực tiếp trên trình duyệt.

## 3. Source Code Structure

```text
ex28/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    └── 3-thac-ban-gioc.jpg
```

## 4. Website Components

### Image Carousel
- Trình bày hình ảnh của ba địa điểm: Vịnh Hạ Long, Hang Sơn Đoòng và Thác Bản Giốc.
- Hiển thị tên địa danh cùng phần mô tả trực tiếp trên mỗi hình ảnh.
- Tích hợp hai nút điều hướng để chuyển đến ảnh trước hoặc ảnh tiếp theo.
- Sử dụng các nút chỉ mục để lựa chọn nhanh từng slide.
- Thiết lập chế độ tự động trình chiếu theo thuộc tính của Bootstrap.

### Navigation Pills and Tabs
- Xây dựng thanh điều hướng gồm ba mục: Giới thiệu, Lịch trình và Chi phí.
- Mỗi mục tương ứng với một vùng nội dung riêng.
- Cho phép chuyển đổi nội dung mà không cần tải lại trang.
- Làm nổi bật tab đang được lựa chọn.

### JavaScript Interaction
- Lắng nghe sự kiện sau khi Carousel hoàn tất chuyển ảnh.
- Xác định slide hiện tại và lấy tên địa điểm tương ứng.
- Kết hợp với cơ chế xử lý sự kiện có sẵn của Bootstrap.

### Responsive Design
- Giới hạn chiều rộng nội dung để giao diện cân đối.
- Sử dụng hình ảnh có khả năng tự điều chỉnh và cắt theo kích thước khung.
- Thay đổi kích thước chữ, khoảng cách và chiều cao ảnh trên màn hình nhỏ.
- Đảm bảo các thành phần hiển thị thuận tiện trên nhiều thiết bị.

## 5. Launch Instructions

1. Mở Visual Studio Code.
2. Truy cập repository `cse122-2551261063`.
3. Mở thư mục `ex28`.
4. Kiểm tra các tệp HTML, CSS, JavaScript và hình ảnh.
5. Chọn file `index.html`, nhấn chuột phải và chạy bằng **Open with Live Server**.
6. Truy cập website trên trình duyệt để trải nghiệm Carousel và các tab thông tin.

# Bài 23 - Xây dựng thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## 1. Overview

Bài tập thực hành thiết kế một website trưng bày hình ảnh các địa điểm du lịch và danh lam thắng cảnh nổi tiếng tại Việt Nam.

Trang web sử dụng CSS Grid để sắp xếp hình ảnh theo dạng lưới. Đồng thời, kết hợp CSS Hover, Transform và Transition để tạo hiệu ứng phóng to ảnh khi người dùng di chuyển con trỏ chuột lên từng khung hình.

Giao diện được xây dựng theo hướng trực quan, giúp việc xem và khám phá các địa danh trở nên sinh động hơn.

## 2. Technologies

- **HTML5:** Xây dựng cấu trúc nội dung và các thành phần của thư viện ảnh.
- **CSS3:** Thiết kế giao diện và định dạng hình ảnh.
- **CSS Grid Layout:** Tổ chức các khung ảnh theo bố cục dạng lưới.
- **CSS Transitions:** Tạo hiệu ứng chuyển động mượt mà.
- **CSS Transform:** Điều chỉnh kích thước hình ảnh khi tương tác.
- **Responsive Web Design:** Tối ưu giao diện trên nhiều loại thiết bị.

## 3. Project Structure

```text id="q7m2zn"
ex23/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── ex23-screenshot.png
```

## 4. Main Features

- Xây dựng bộ sưu tập gồm 6 hình ảnh về các danh thắng tiêu biểu của Việt Nam.
- Sắp xếp hình ảnh thành 3 cột trên giao diện máy tính bằng CSS Grid.
- Thiết lập chiều cao mỗi ảnh là 180px và sử dụng `object-fit: cover` để đảm bảo hình ảnh hiển thị cân đối.
- Thiết kế khung ảnh với góc bo tròn 12px cùng hiệu ứng đổ bóng.
- Áp dụng `overflow: hidden` để kiểm soát phần hình ảnh vượt ra ngoài khung.
- Tích hợp hiệu ứng Hover Zoom với `transform: scale(1.12)` khi rê chuột lên ảnh.
- Sử dụng CSS Transition giúp quá trình phóng to và thu nhỏ hình ảnh diễn ra tự nhiên.
- Thêm lớp phủ gradient ở phía dưới mỗi ảnh để hiển thị tên địa danh.
- Điều chỉnh bố cục linh hoạt: 3 cột trên máy tính, 2 cột trên tablet và 1 cột trên điện thoại.
- Hỗ trợ tùy chọn giảm chuyển động theo thiết lập của hệ điều hành.

## 5. How to Run

1. Khởi chạy Visual Studio Code.
2. Mở thư mục dự án `ex23`.
3. Truy cập file `index.html`.
4. Chạy trang web bằng trình duyệt hoặc tiện ích Live Server.
5. Di chuyển con trỏ chuột lên các hình ảnh để trải nghiệm hiệu ứng phóng to Hover Zoom.


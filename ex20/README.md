# Bài 20 - CSS3 & SVG Image Effects

## 1. Overview

Bài tập thực hành xây dựng website minh họa các kỹ thuật xử lý hình ảnh thông qua CSS3 Filter và SVG Filter.

Trang web cho phép người dùng tương tác với các nút chức năng để áp dụng nhiều hiệu ứng khác nhau lên hình ảnh hoa hồng. Qua đó, người dùng có thể quan sát sự thay đổi về màu sắc, hình dạng và cách hiển thị của hình ảnh.

## 2. Technologies

- **HTML5:** Xây dựng cấu trúc trang web.
- **CSS3:** Định dạng giao diện và tạo hiệu ứng hình ảnh.
- **CSS3 Filter:** Áp dụng các bộ lọc hình ảnh.
- **SVG Filter:** Tạo những hiệu ứng nâng cao bằng bộ lọc SVG.
- **JavaScript (ES Modules):** Xử lý tương tác và điều khiển các hiệu ứng.
- **Responsive Web Design:** Điều chỉnh giao diện phù hợp với nhiều kích thước màn hình.

## 3. Project Structure

```text
ex20/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── hoahong.gif
    └── ex20-screenshot.png
```

## 4. Main Features

- Trình bày hình ảnh hoa hồng với dòng tiêu đề "Special For You".
- Tích hợp 13 nút chức năng cho phép thay đổi hiệu ứng hình ảnh.
- Hỗ trợ các hiệu ứng: Gray, Xray, Invert, FlipH, FlipV, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask và Alpha.
- Khai thác CSS3 Filter để áp dụng các bộ lọc trực tiếp lên hình ảnh.
- Kết hợp SVG Filter nhằm triển khai hiệu ứng Wave và Mask.
- Sử dụng JavaScript để tiếp nhận và xử lý thao tác lựa chọn hiệu ứng.
- Tạo trạng thái nổi bật cho nút đang được người dùng lựa chọn.
- Áp dụng Media Queries để tối ưu cách hiển thị trên các thiết bị có màn hình nhỏ.

## 5. How to Run

1. Khởi động Visual Studio Code.
2. Mở thư mục dự án `ex20`.
3. Truy cập file `index.html`.
4. Mở trang web bằng trình duyệt hoặc sử dụng tiện ích Live Server.
5. Chọn các nút hiệu ứng để trải nghiệm sự thay đổi trên hình ảnh hoa hồng.




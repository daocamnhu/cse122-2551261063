
const carousel = document.querySelector("#trinh");

const slideNames = [
    "Vịnh Hạ Long",
    "Hang Sơn Đoòng",
    "Thác Bản Giốc"
];

carousel.addEventListener("slid.bs.carousel", function () {
    const activeSlide = carousel.querySelector(".carousel-item.active");

    const slideIndex = Array.from(
        carousel.querySelectorAll(".carousel-item")
    ).indexOf(activeSlide);

    console.log("Đang xem:", slideNames[slideIndex]);
});

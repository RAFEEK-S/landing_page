var hamburger = document.getElementById("header-bar");
var headerList = document.getElementById("header-list");

hamburger.addEventListener("click", () => {
  headerList.classList.toggle("show");
});

const slides = document.querySelectorAll(".slider-item");
const balls = document.querySelectorAll(".ball-items");
const left = document.getElementById("left-slide");
const right = document.getElementById("right-slide");
console.log(slides);
let index = 0;
function ballSlide() {
  balls.forEach((ball, i) => {
    if (i === index) {
      ball.style.background = "red";
    } else {
      ball.style.background = "grey";
    }
  });
}
ballSlide();

function showSlide() {
  slides.forEach((s) => s.classList.remove("active"));
  slides[index].classList.add("active");
}

function prevSlide() {
  index--;
  if (index < 0) index = slides.length - 1;
  ballSlide();
}
function nextSlide() {
  index++;
  if (index >= slides.length) index = 0;
  ballSlide();
}

left.addEventListener("click", () => {
  prevSlide();
  showSlide();
  ballSlide();
});

right.addEventListener("click", () => {
  nextSlide();
  showSlide();
  ballSlide();
});

// setinterval used for auto slide the image:

// setInterval(() => {
//   nextSlide();
//   showSlide();
// },3000);

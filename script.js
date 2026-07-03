const carousel = document.querySelector(".carousel");
const carouselTrack = document.querySelector(".carousel-track");

const slides = document.querySelectorAll(".carousel-track img");

const prevBtn = document.querySelector("#prev-btn");
const nextBtn = document.querySelector("#next-btn");

let currentIndex = 0;
let slideWidth = carousel.clientWidth;
const totalSlides = slides.length;

function showSlide(){
    const position = currentIndex * slideWidth;
    carouselTrack.style.transform = `translateX(-${position}px)`;
}

function nextSlide(){
    currentIndex++;
    if(currentIndex >= totalSlides){
        currentIndex = 0;
    }
    showSlide();
}

function prevSlide(){
    currentIndex--;
    if(currentIndex < 0){
        currentIndex = totalSlides - 1;
    }
    showSlide();
}

prevBtn.addEventListener("click", prevSlide);

nextBtn.addEventListener("click", nextSlide);

window.addEventListener("resize", () => {
    slideWidth = carousel.clientWidth;
    showSlide();
})

showSlide();
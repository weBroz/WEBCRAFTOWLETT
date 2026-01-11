const navSlide = () => {
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');
const navLinks = document.querySelectorAll('.nav-links li');
burger.addEventListener('click', () => {
nav.classList.toggle('nav-active');
navLinks.forEach((link, index) => {
if (link.style.animation) {
link.style.animation = ''
} else {
link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
}
});
burger.classList.toggle('toggle');
});
}
navSlide();

let mouseCursor = document.querySelector(".custom-cursor");
let cursorDot = document.querySelector(".cursor-dot");
window.addEventListener("mousemove", cursor);
function cursor(e) {
if(window.innerWidth > 768) {
mouseCursor.style.top = e.clientY + "px";
mouseCursor.style.left = e.clientX + "px";
cursorDot.style.top = e.clientY + "px";
cursorDot.style.left = e.clientX + "px";
}
}
document.addEventListener('mousedown', () => {
mouseCursor.style.transform = "translate(-50%, -50%) scale(0.5)";
mouseCursor.style.background = "#6c63ff";
});
document.addEventListener('mouseup', () => {
mouseCursor.style.transform = "translate(-50%, -50%) scale(1)";
mouseCursor.style.background = "transparent";
});

let isScrolled = false;
const navLogo = document.getElementById('nav-logo');
window.addEventListener('scroll', function(){
const nav = document.querySelector('nav');
if(window.scrollY > 50){
if(!isScrolled){
nav.classList.add('scrolled');
navLogo.src = 'owlett2.png';
isScrolled = true;
}
} else {
if(isScrolled){
nav.classList.remove('scrolled');
navLogo.src = 'owlett1.png';
isScrolled = false;
}
}
})

const cards = document.querySelectorAll('.card');
const observer = new IntersectionObserver(entries => {
entries.forEach(entry => {
if(entry.isIntersecting){
entry.target.style.opacity = '1';
entry.target.style.transform = 'translateY(0)';
}
})
}, { threshold: 0.1 });
cards.forEach(card => {
observer.observe(card);
})

let slideIndex = 1;
showSlides(slideIndex);
document.querySelector('.prev-btn').addEventListener('click', () => {
showSlides(slideIndex -= 1)
})
document.querySelector('.next-btn').addEventListener('click', () => {
showSlides(slideIndex += 1)
})
function showSlides(n) {
let i;
let slides = document.getElementsByClassName("slide");
if (n > slides.length) {slideIndex = 1}    
if (n < 1) {slideIndex = slides.length}
for (i = 0; i < slides.length; i++) {
slides[i].style.display = "none";  
}
slides[slideIndex-1].style.display = "block";  
}

const modal = document.getElementById("infoModal");
const successModal = document.getElementById("successModal");
const modalImg = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const closeBtn = document.getElementsByClassName("close-btn")[0];
const closeSuccessBtn = document.getElementsByClassName("close-success")[0];
const openBtns = document.querySelectorAll('.open-modal');
const successBtns = document.querySelectorAll('.show-success');

openBtns.forEach(btn => {
btn.addEventListener('click', function() {
let parentCard = this.closest('.card');
let title = parentCard.getAttribute('data-title');
let desc = parentCard.getAttribute('data-desc');
let img = parentCard.getAttribute('data-img');
modalTitle.textContent = title;
modalDesc.textContent = desc;
modalImg.src = img;
modal.style.display = "block";
});
});

successBtns.forEach(btn => {
btn.addEventListener('click', function(e) {
e.preventDefault();
modal.style.display = "none";
successModal.style.display = "block";
});
});

closeBtn.onclick = function() {
modal.style.display = "none";
}
closeSuccessBtn.onclick = function() {
successModal.style.display = "none";
}
window.onclick = function(event) {
if (event.target == modal) {
modal.style.display = "none";
}
if (event.target == successModal) {
successModal.style.display = "none";
}
}

const particlesContainer = document.getElementById('particles');
const particleCount = 50;
for(let i=0; i<particleCount; i++){
const particle = document.createElement('div');
particle.classList.add('particle-shape');
const size = Math.random() * 20 + 5;
particle.style.width = `${size}px`;
particle.style.height = `${size}px`;
particle.style.left = `${Math.random() * 100}%`;
particle.style.animationDuration = `${Math.random() * 10 + 5}s`;
particle.style.animationDelay = `${Math.random() * 5}s`;
if(Math.random() > 0.5){
particle.style.borderRadius = '50%';
} else {
particle.style.borderRadius = '2px';
}
particlesContainer.appendChild(particle);
}

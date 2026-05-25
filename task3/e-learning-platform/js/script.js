// FAQ

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {

question.addEventListener("click", () => {

const answer = question.nextElementSibling;

answer.style.display =
answer.style.display === "block"
? "none"
: "block";

});

});

// MOBILE MENU

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if(menuToggle){

menuToggle.addEventListener("click", () => {

navLinks.classList.toggle("active");

});

}

// SCROLL ANIMATION

const cards = document.querySelectorAll(".course-card");

window.addEventListener("scroll", () => {

cards.forEach(card => {

const top = card.getBoundingClientRect().top;

if(top < window.innerHeight - 100){

card.classList.add("show");

}

});

});
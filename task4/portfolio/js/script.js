// ================= LOADER =================

window.addEventListener("load", () => {
  document.getElementById("loader").style.display = "none";
});

// ================= TYPING EFFECT =================

const words = [
  "Python Developer",
  "Web Developer",
  "Automation Engineer",
  "Web Scraping Expert"
];

let wordIndex = 0;
let charIndex = 0;

const typingElement = document.querySelector(".typing");

function typeEffect() {

  if(charIndex < words[wordIndex].length){

    typingElement.textContent += words[wordIndex][charIndex];
    charIndex++;

    setTimeout(typeEffect, 100);

  } else {

    setTimeout(eraseEffect, 1500);
  }
}

function eraseEffect(){

  if(charIndex > 0){

    typingElement.textContent =
      words[wordIndex].substring(0, charIndex - 1);

    charIndex--;

    setTimeout(eraseEffect, 50);

  } else {

    wordIndex++;

    if(wordIndex >= words.length){
      wordIndex = 0;
    }

    setTimeout(typeEffect, 500);
  }
}

typeEffect();

// ================= MOBILE MENU =================

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ================= SCROLL PROGRESS =================

window.addEventListener("scroll", () => {

  let scrollTop = document.documentElement.scrollTop;

  let scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  let progress = (scrollTop / scrollHeight) * 100;

  document.getElementById("progress-bar").style.width =
    progress + "%";
});

// ================= SCROLL TOP =================

const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

  if(window.scrollY > 300){
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top:0,
    behavior:"smooth"
  });
});

// ================= ACTIVE NAV LINKS =================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop;

    if(pageYOffset >= sectionTop - 200){
      current = section.getAttribute("id");
    }
  });

  navItems.forEach(a => {

    a.classList.remove("active");

    if(a.getAttribute("href") === `#${current}`){
      a.classList.add("active");
    }
  });
});

// ================= CONTACT FORM =================

document
  .getElementById("contact-form")
  .addEventListener("submit", function(e){

    e.preventDefault();

    alert("Message Sent Successfully!");
  });
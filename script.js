/* ===========================
FILE: script.js
=========================== */

// LOADER

window.addEventListener("load", () => {

  setTimeout(() => {

    document.getElementById("loader").style.opacity = "0";

    setTimeout(() => {
      document.getElementById("loader").style.display = "none";
    }, 1000);

  }, 1200);

});

// SMOOTH SCROLL

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", e => {

    e.preventDefault();

    document.querySelector(
      anchor.getAttribute("href")
    ).scrollIntoView({
      behavior: "smooth"
    });

  });

});

// CURSOR GLOW

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", e => {

  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";

});

// TYPING EFFECT

const roles = [
  "Modern Websites",
  "AI Interfaces",
  "Scalable Systems",
  "Premium UI/UX"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const typeText = document.getElementById("type-text");

function typeEffect(){

  const current = roles[roleIndex];

  if(!deleting){
    typeText.textContent =
      current.substring(0,charIndex++);
  }

  else{
    typeText.textContent =
      current.substring(0,charIndex--);
  }

  if(!deleting &&
     charIndex === current.length + 1){

      deleting = true;

      setTimeout(typeEffect,1200);
      return;
  }

  if(deleting && charIndex === 0){

    deleting = false;

    roleIndex =
      (roleIndex + 1) % roles.length;
  }

  setTimeout(typeEffect,deleting ? 40 : 90);

}

typeEffect();

// REVEAL ANIMATION

const reveals =
  document.querySelectorAll(".reveal");

const observer =
  new IntersectionObserver(

    entries => {

      entries.forEach(entry => {

        if(entry.isIntersecting){
          entry.target.classList.add("active");
        }

      });

    },

    {
      threshold:0.15
    }

);

reveals.forEach(el => observer.observe(el));

// SCROLL PROGRESS

const progress =
  document.querySelector(".scroll-progress");

window.addEventListener("scroll", () => {

  const totalHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const scroll =
    (window.scrollY / totalHeight) * 100;

  progress.style.width = scroll + "%";

});

// NAVBAR EFFECT

const navbar =
  document.querySelector(".navbar");

window.addEventListener("scroll", () => {

  if(window.scrollY > 50){

    navbar.style.boxShadow =
      "0 10px 30px rgba(0,0,0,.08)";
  }

  else{
    navbar.style.boxShadow = "none";
  }

});

// DARK MODE

const themeToggle =
  document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("dark");

});

// HERO PARALLAX

const heroContent =
  document.querySelector(".hero-content");

document.addEventListener("mousemove", e => {

  const x =
    (window.innerWidth / 2 - e.pageX) / 40;

  const y =
    (window.innerHeight / 2 - e.pageY) / 40;

  heroContent.style.transform =
    `translate(${x}px, ${y}px)`;

});
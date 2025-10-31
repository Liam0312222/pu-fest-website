// script.js

// Simple interactive alert
document.addEventListener("DOMContentLoaded", () => {
  console.log("PU Festival & Student Day Website Loaded!");

  // Example: add smooth scrolling effect for navigation links
  const links = document.querySelectorAll("nav a");
  links.forEach(link => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href.startsWith("#")) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Example: add a small pop-up greeting
  setTimeout(() => {
    alert("Welcome to the PU Festival & Student Day website!");
  }, 1000);

  // No local video input; static video source defined in HTML
});
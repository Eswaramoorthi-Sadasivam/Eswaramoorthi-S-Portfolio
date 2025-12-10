// Current date and time
function updateTime() {
  const now = new Date();
  document.getElementById("date-time").textContent =
    "Current Date & Time: " + now.toLocaleString();
}
updateTime();
setInterval(updateTime, 1000);

// Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("active"));

// Smooth scroll for nav links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
    // Close mobile menu after click
    if(navLinks.classList.contains('active')) navLinks.classList.remove('active');
  });
});

// Highlight active nav link on scroll
const sections = document.querySelectorAll("section, header");
const navLinkEls = document.querySelectorAll(".nav-links li a");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });
  navLinkEls.forEach(link => {
    link.classList.remove("active");
    if(link.getAttribute("href") === "#" + current) link.classList.add("active");
  });
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

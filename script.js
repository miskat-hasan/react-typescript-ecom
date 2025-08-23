// <!-- JS for Mobile Menu -->
const menuBtn = document.getElementById("menu-btn");
const menuIcon = document.getElementById("menu-icon");
const mobileMenu = document.getElementById("mobile-menu");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");

  if (!mobileMenu.classList.contains("hidden")) {
    mobileMenu.classList.add("animate-slideDown");
    menuIcon.classList.remove("fa-bars");
    menuIcon.classList.add("fa-xmark");
  } else {
    menuIcon.classList.remove("fa-xmark");
    menuIcon.classList.add("fa-bars");
  }
});

// <!-- Percentage Animation Script -->
function animateValue(id, start, end, duration, suffix = "%") {
  let obj = document.getElementById(id);
  let range = end - start;
  let current = start;
  let increment = end > start ? 0.01 : -0.01;
  let stepTime = Math.abs(Math.floor(duration / range));

  let timer = setInterval(function () {
    current += increment;
    obj.textContent = current.toFixed(2) + suffix;
    if (
      (increment > 0 && current >= end) ||
      (increment < 0 && current <= end)
    ) {
      clearInterval(timer);
    }
  }, stepTime);
}

// Run Animations on Page Load
window.onload = function () {
  animateValue("btc-percent", 0, 3.45, 2000); // Bitcoin +3.45%
  animateValue("eth-percent", 0, -1.25, 2000); // Ethereum -1.25%
  animateValue("xrp-percent", 0, 5.78, 2000); // Ripple +5.78%
};

window.onscroll = function () {
  scrollFunction();
};

function scrollFunction() {
  if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
    navbar.style.paddingTop = "16px";
    navbar.style.paddingBottom = "16px";
    navbar.style.backgroundColor = "rgba(11, 15, 23, 0.9)";
  } else {
    navbar.style.paddingTop = "28px";
    navbar.style.paddingBottom = "28px";
    navbar.style.backgroundColor = "transparent";
  }
}

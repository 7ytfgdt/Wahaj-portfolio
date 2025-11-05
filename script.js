// Auto set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Navbar active link handling
const navLinks = document.querySelectorAll(".nav-link");
const currentPath = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
  if (link.getAttribute("href") === currentPath) {
    link.classList.add("active");
  } else {
    link.classList.remove("active");
  }
});

// jQuery hover glow effect for buttons and brand name
$(document).ready(function () {
  $(".glow-hover, .glow-btn").hover(
    function () {
      $(this).addClass("glow-active");
    },
    function () {
      $(this).removeClass("glow-active");
    }
  );
});

// Smooth scroll (for internal anchors)
$('a[href*="#"]').on("click", function (e) {
  const target = $(this.getAttribute("href"));
  if (target.length) {
    e.preventDefault();
    $("html, body").animate(
      {
        scrollTop: target.offset().top - 60,
      },
      600
    );
  }
});


document.addEventListener("DOMContentLoaded", () => {

  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  // Close mobile menu after clicking a navigation link
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });

  // Programme selection
  const programmeSelect = document.getElementById("programme");

  document.querySelectorAll("[data-programme]").forEach(link => {
    link.addEventListener("click", () => {
      programmeSelect.value = link.dataset.programme;
    });
  });

  // Cinematic video handling
  const heroVideo = document.querySelector(".hero-video");

  if (heroVideo) {
    const playVideo = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        heroVideo.pause();
        return;
      }

      const playPromise = heroVideo.play();

      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Browser may block autoplay; the poster remains visible.
        });
      }
    };

    playVideo();
  }

  // Scroll reveal animations
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Footer year
  document.getElementById("year").textContent =
    new Date().getFullYear();

  // Enquiry form
  const enrolForm = document.getElementById("enrolForm");
  const formStatus = document.getElementById("formStatus");

  enrolForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!enrolForm.reportValidity()) return;

    const formData = new FormData(enrolForm);

    const name = formData.get("studentName").trim();
    const email = formData.get("studentEmail").trim();
    const phone = formData.get("studentPhone").trim();
    const programme = formData.get("programme");
    const message = formData.get("message").trim();

    const subject = encodeURIComponent(
      "EMMY-NET Learning Centre Enquiry"
    );

    const body = encodeURIComponent(
      `Hello EMMY-NET Learning Centre,

I would like to make an enquiry.

Name: ${name}
Email: ${email}
Phone: ${phone}
Programme: ${programme}

Message:
${message}

Thank you.`
    );

    formStatus.textContent =
      "Opening your email application. Please check the message before sending.";

    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  });

});
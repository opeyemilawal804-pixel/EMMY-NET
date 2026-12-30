document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const opened = navLinks.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(opened));
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Reveal elements smoothly as visitors scroll
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add("visible"));
  }

  // Select programme from course cards
  const programme = document.getElementById("programme");

  document.querySelectorAll("[data-programme]").forEach(link => {
    link.addEventListener("click", () => {
      if (programme) programme.value = link.dataset.programme;
    });
  });

  // Hero classroom video
  const video = document.querySelector(".hero-video");

  if (video) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
    } else {
      video.play().catch(() => {
        // The poster image remains visible if autoplay is blocked.
      });
    }
  }

  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Enquiry form
  const form = document.getElementById("enrolForm");
  const status = document.getElementById("formStatus");

  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      const data = new FormData(form);

      const subject = encodeURIComponent("EMMY-NET Learning Centre Enquiry");

      const body = encodeURIComponent(
`Hello EMMY-NET Learning Centre,

I would like to make an enquiry.

Name: ${data.get("studentName")}
Email: ${data.get("studentEmail")}
Phone: ${data.get("studentPhone")}
Programme: ${data.get("programme")}

Message:
${data.get("message")}

Thank you.`
      );

      if (status) {
        status.textContent =
          "Your email application will open. Please review and send your enquiry.";
      }

      window.location.href = `mailto:?subject=${subject}&body=${body}`;
    });
  }

});

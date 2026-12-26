/* =========================================
   1. CUSTOM CURSOR ANIMATION
========================================= */

const cursor = document.querySelector(".cursor");
const cursorGlow = document.querySelector(".cursor-glow");

let mouseX = 0;
let mouseY = 0;
let glowX = 0;
let glowY = 0;

const isTouchDevice = window.matchMedia(
  "(hover: none), (pointer: coarse)",
).matches;

if (cursor && cursorGlow && !isTouchDevice) {
  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    cursor.style.left = mouseX + "px";
    cursor.style.top = mouseY + "px";
  });

  function animateCursor() {
    glowX += (mouseX - glowX) * 0.15;
    glowY += (mouseY - glowY) * 0.15;

    cursorGlow.style.left = glowX + "px";
    cursorGlow.style.top = glowY + "px";

    requestAnimationFrame(animateCursor);
  }

  animateCursor();

  document.querySelectorAll("a, button, input, textarea").forEach((element) => {
    element.addEventListener("mouseenter", () => {
      cursorGlow.style.width = "55px";
      cursorGlow.style.height = "55px";
    });

    element.addEventListener("mouseleave", () => {
      cursorGlow.style.width = "35px";
      cursorGlow.style.height = "35px";
    });
  });
}

/* =========================================
   2. MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    if (icon) {
      icon.classList.toggle("fa-bars");
      icon.classList.toggle("fa-xmark");
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");

      const icon = menuToggle.querySelector("i");

      if (icon) {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
      }
    });
  });
}

/* =========================================
   3. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(
  ".section-heading, .about-card, .about-details, " +
    ".skill-card, .timeline-card, .project-card, " +
    ".experience-card, .contact-info, .contact-form",
);

revealElements.forEach((element) => {
  element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("show");
  });
}

/* =========================================
   4. NAVBAR SCROLL EFFECT
========================================= */

const header = document.querySelector(".header");

function handleNavbarScroll() {
  if (!header) return;

  if (window.scrollY > 50) {
    header.style.background = "rgba(8, 7, 13, 0.95)";
    header.style.boxShadow = "0 5px 30px rgba(0, 0, 0, 0.25)";
  } else {
    header.style.background = "rgba(8, 7, 13, 0.78)";
    header.style.boxShadow = "none";
  }
}

window.addEventListener("scroll", handleNavbarScroll);
handleNavbarScroll();

/* =========================================
   5. ACTIVE NAVIGATION LINK
========================================= */

const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute("id");

          navLinks.forEach((link) => {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentId) {
              link.classList.add("active");
            }
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" },
  );

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });
}

/* =========================================
   6. DATABASE API INTEGRATION
========================================= */

const API_URL = "/api";

async function fetchAPI(endpoint) {
  try {
    const response = await fetch(`${API_URL}/${endpoint}`);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.message || "API request failed");
    }

    return result.data;
  } catch (error) {
    console.error(`Gagal mengambil ${endpoint}:`, error);
    return null;
  }
}

/* =========================================
   7. LOAD PROFILE FROM MYSQL
========================================= */

async function loadProfile() {
  const profile = await fetchAPI("profile");

  if (!profile) return;

  const setText = (id, value) => {
    const element = document.getElementById(id);

    if (element && value) {
      element.textContent = value;
    }
  };

  const fullName = profile.full_name || "";
  const nameParts = fullName.trim().split(/\s+/);

  setText("hero-name", nameParts[0]);
  setText("hero-lastname", nameParts.slice(1).join(" "));
  setText("hero-profession", profile.profession);

  setText("hero-description", profile.bio);
  setText("about-name", profile.full_name);
  setText("about-profession", profile.profession);
  setText("about-location", profile.location);
  setText("about-bio", profile.bio);

  const photo = document.getElementById("profile-photo");

  if (photo && profile.photo) {
    photo.src = profile.photo;
  }
}

/* =========================================
   8. LOAD SKILLS FROM MYSQL
========================================= */

async function loadSkills() {
  const skillsList = document.getElementById("skills-list");

  if (!skillsList) return;

  try {
    const skills = await fetchAPI("skills");

    skillsList.innerHTML = "";

    if (!skills.length) {
      skillsList.textContent = "Belum ada data skills.";
      return;
    }

    skills.forEach((skill) => {
      const card = document.createElement("div");
      card.className = "skill-card";

      const icon = document.createElement("i");
      const skillName = skill.skill_name.toLowerCase();

      // Menentukan ikon berdasarkan nama skill
      if (skillName.includes("html")) {
        icon.className = "fab fa-html5";
      } else if (skillName.includes("css")) {
        icon.className = "fab fa-css3-alt";
      } else if (skillName.includes("javascript")) {
        icon.className = "fab fa-js";
      } else if (skillName.includes("word")) {
        icon.className = "fas fa-file-word";
      } else if (skillName.includes("canva")) {
        icon.className = "fas fa-palette";
      } else if (skillName.includes("speaking")) {
        icon.className = "fas fa-comments";
      } else {
        icon.className = "fas fa-code";
      }

      const title = document.createElement("h3");
      title.textContent = skill.skill_name;

      const description = document.createElement("p");
      description.textContent = skill.category || "Professional Skill";

      card.appendChild(icon);
      card.appendChild(title);
      card.appendChild(description);

      skillsList.appendChild(card);
    });
  } catch (error) {
    console.error("Gagal memuat Skills:", error);
  }
}

/* =========================================
   9. LOAD EDUCATION FROM MYSQL
========================================= */

async function loadEducation() {
  const educationList = document.getElementById("education-list");

  if (!educationList) return;

  try {
    const education = await fetchAPI("education");

    educationList.innerHTML = "";

    if (!education.length) {
      educationList.textContent = "Belum ada data pendidikan.";
      return;
    }

    education.forEach((item) => {
      const timelineItem = document.createElement("div");
      timelineItem.className = "timeline-item";

      const dot = document.createElement("div");
      dot.className = "timeline-dot";

      const card = document.createElement("div");
      card.className = "timeline-card";

      const date = document.createElement("span");
      date.className = "timeline-date";

      const startYear = item.start_year || "";
      const endYear = item.end_year || "Sekarang";

      date.textContent = startYear
        ? `${startYear} - ${endYear}`
        : "Education History";

      const title = document.createElement("h3");
      title.textContent = item.institution;

      const degree = document.createElement("p");
      degree.textContent = [item.degree, item.major]
        .filter(Boolean)
        .join(" - ");

      const description = document.createElement("p");
      description.textContent = item.description || "";

      card.appendChild(date);
      card.appendChild(title);
      card.appendChild(degree);
      card.appendChild(description);

      timelineItem.appendChild(dot);
      timelineItem.appendChild(card);

      educationList.appendChild(timelineItem);
    });
  } catch (error) {
    console.error("Gagal memuat Education:", error);
  }
}

/* =========================================
   10. LOAD PROJECTS FROM MYSQL
========================================= */

async function loadProjects() {
  const projectsList = document.getElementById("projects-list");

  if (!projectsList) return;

  try {
    const projects = await fetchAPI("projects");

    projectsList.innerHTML = "";

    if (!projects.length) {
      projectsList.textContent = "Belum ada data proyek.";
      return;
    }

    projects.forEach((project) => {
      const card = document.createElement("div");
      card.className = "project-card";

      const imageContainer = document.createElement("div");
      imageContainer.className = "project-image";

      if (project.image) {
        const image = document.createElement("img");
        image.src = project.image;
        image.alt = project.project_name;
        imageContainer.appendChild(image);
      } else {
        const icon = document.createElement("i");
        icon.className = "fas fa-laptop-code";
        imageContainer.appendChild(icon);
      }

      const info = document.createElement("div");
      info.className = "project-info";

      const category = document.createElement("span");
      category.className = "project-category";
      category.textContent = project.category || "Project";

      const title = document.createElement("h3");
      title.textContent = project.project_name;

      const description = document.createElement("p");
      description.textContent = project.description || "";

      info.appendChild(category);
      info.appendChild(title);
      info.appendChild(description);

      if (project.project_url) {
        const link = document.createElement("a");
        link.href = project.project_url;
        link.textContent = "View Project";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        info.appendChild(link);
      }

      card.appendChild(imageContainer);
      card.appendChild(info);

      projectsList.appendChild(card);
    });
  } catch (error) {
    console.error("Gagal memuat Projects:", error);
  }
}

/* =========================================
   11. LOAD EXPERIENCES FROM MYSQL
========================================= */

async function loadExperiences() {
  const experienceList = document.getElementById("experience-list");

  if (!experienceList) return;

  try {
    const experiences = await fetchAPI("experiences");

    experienceList.innerHTML = "";

    if (!experiences.length) {
      experienceList.textContent = "Belum ada data pengalaman.";
      return;
    }

    experiences.forEach((item) => {
      const card = document.createElement("div");
      card.className = "experience-card";

      const icon = document.createElement("i");
      icon.className = "fas fa-briefcase";

      const content = document.createElement("div");

      const title = document.createElement("h3");
      title.textContent = item.title;

      const organization = document.createElement("p");
      organization.textContent = item.organization || "";

      const date = document.createElement("p");

      date.textContent = [
        item.start_date || "26",
        item.end_date || "27 November 2026",
      ]
        .filter(Boolean)
        .join(" - ");

      if (!date.textContent) {
        date.style.display = "none";
      }

      const description = document.createElement("p");
      description.textContent = item.description || "";

      content.appendChild(title);
      content.appendChild(organization);
      content.appendChild(date);
      content.appendChild(description);

      card.appendChild(icon);
      card.appendChild(content);

      experienceList.appendChild(card);
    });
  } catch (error) {
    console.error("Gagal memuat Experiences:", error);
  }
}

/* =========================================
   12. CONTACT FORM TO MYSQL
========================================= */

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const subject = document.querySelector("#subject").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (!name || !email || !subject || !message) {
      if (formStatus) {
        formStatus.textContent = "Mohon lengkapi semua kolom.";
      }
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      if (formStatus) {
        formStatus.textContent = "Format email tidak valid.";
      }
      return;
    }

    const submitButton = contactForm.querySelector('button[type="submit"]');

    if (submitButton) submitButton.disabled = true;

    if (formStatus) {
      formStatus.textContent = "Mengirim pesan...";
    }

    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Gagal mengirim pesan.");
      }

      if (formStatus) {
        formStatus.textContent = "Pesan berhasil dikirim!";
      }

      contactForm.reset();
    } catch (error) {
      console.error(error);

      if (formStatus) {
        formStatus.textContent = "Pesan gagal dikirim. Silakan coba lagi.";
      }
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
}

/* =========================================
   13. BUTTON HOVER INTERACTION
========================================= */

const buttons = document.querySelectorAll(".button");

buttons.forEach((button) => {
  button.addEventListener("mouseenter", () => {
    button.style.transition = "all 0.3s ease";
  });
});

/* =========================================
   14. FOOTER YEAR
========================================= */

const footerText = document.querySelector(".footer-content p");

if (footerText) {
  footerText.textContent = `© ${new Date().getFullYear()} Raditya Septi Pratama. All Rights Reserved.`;
}

/* =========================================
   15. WEBSITE INITIALIZATION
========================================= */

document.addEventListener("DOMContentLoaded", async () => {
  console.log("Raditya Portfolio Website Loaded Successfully!");

  await Promise.all([
    loadProfile(),
    loadSkills(),
    loadEducation(),
    loadProjects(),
    loadExperiences(),
  ]);
});

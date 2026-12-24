const siteHeader = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  const setMenuOpen = (isOpen) => {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
    navLinks.classList.toggle("is-open", isOpen);
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      navLinks.classList.contains("is-open") &&
      siteHeader &&
      !siteHeader.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 650 && navLinks.classList.contains("is-open")) {
      setMenuOpen(false);
    }
  });
}

const profilePhotoDialog = document.querySelector("#profile-photo-dialog");
const profilePhotoOpeners = [...document.querySelectorAll("[data-open-profile-photo]")];
const profilePhotoClose = document.querySelector("[data-close-profile-photo]");
let lastProfilePhotoOpener = null;

if (profilePhotoDialog) {
  profilePhotoOpeners.forEach((button) => {
    button.addEventListener("click", () => {
      lastProfilePhotoOpener = button;
      profilePhotoDialog.showModal();
    });
  });

  profilePhotoClose?.addEventListener("click", () => profilePhotoDialog.close());

  profilePhotoDialog.addEventListener("click", (event) => {
    if (event.target === profilePhotoDialog) {
      profilePhotoDialog.close();
    }
  });

  profilePhotoDialog.addEventListener("close", () => {
    lastProfilePhotoOpener?.focus();
  });
}

const profileMenus = [...document.querySelectorAll(".profile-menu")];

document.addEventListener("click", (event) => {
  profileMenus.forEach((menu) => {
    if (menu.open && !menu.contains(event.target)) {
      menu.open = false;
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    profileMenus.forEach((menu) => {
      menu.open = false;
    });
  }
});


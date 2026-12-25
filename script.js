const siteHeader = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const menuBackdrop = document.querySelector(".nav-backdrop");
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  const setMenuOpen = (isOpen) => {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
    navLinks.setAttribute("aria-hidden", String(!isOpen));
    navLinks.classList.toggle("is-open", isOpen);
    siteHeader?.classList.toggle("is-menu-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    if (isOpen) {
      navLinks.querySelector(".drawer-nav a")?.focus();
    } else {
      menuToggle.focus();
    }
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  menuBackdrop?.addEventListener("click", () => setMenuOpen(false));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
      setMenuOpen(false);
    }
  });
}



const photoDialog = document.createElement("dialog");
photoDialog.className = "profile-photo-dialog";
photoDialog.setAttribute("aria-label", "Foto profil Sakhi Alvin Syaputra");
photoDialog.innerHTML = '<button type="button" class="dialog-close" aria-label="Tutup foto">×</button><img src="favicon.svg?v=2" alt="Sakhi Alvin Syaputra">';
document.body.append(photoDialog);

document.querySelectorAll(".brand-photo-button, .drawer-profile-photo").forEach((button) => {
  button.addEventListener("click", () => photoDialog.showModal());
});
photoDialog.addEventListener("click", (event) => {
  if (event.target === photoDialog || event.target.closest(".dialog-close")) {
    photoDialog.close();
  }
});

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("open")) {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 672) {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

const projectDialog = document.querySelector(".project-dialog");
const projectCards = document.querySelectorAll(".project-card");

if (projectDialog && projectCards.length) {
  const dialogImage = projectDialog.querySelector(".dialog-image");
  const dialogTitle = projectDialog.querySelector(".dialog-title");
  const closeButton = projectDialog.querySelector(".dialog-close");
  let activeCard = null;

  const openProject = (card) => {
    const image = card.querySelector("img");
    const title = card.querySelector("h2");

    if (!image || !title) {
      return;
    }

    activeCard = card;
    dialogImage.src = image.currentSrc || image.src;
    dialogImage.alt = image.alt;
    dialogTitle.textContent = title.textContent;
    projectDialog.showModal();
    document.body.classList.add("modal-open");
  };

  const closeProject = () => {
    projectDialog.close();
  };

  projectCards.forEach((card) => {
    card.addEventListener("click", () => openProject(card));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProject(card);
      }
    });
  });

  closeButton.addEventListener("click", closeProject);

  projectDialog.addEventListener("click", (event) => {
    if (event.target === projectDialog) {
      closeProject();
    }
  });

  projectDialog.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    activeCard?.focus();
  });
}

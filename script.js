// Obtendo elementos do html
const projectsList = document.querySelector("#featured-projects");
const previousProjectButton = document.querySelector(".projects-prev");
const nextProjectButton = document.querySelector(".projects-next");

// Desativa as setas quando a lista chega ao início ou ao fim.
function updateProjectsButton() {
  previousProjectButton.disabled = projectsList.scrollLeft <= 1;
  nextProjectButton.disabled =
    projectsList.scrollLeft + projectsList.clientWidth >= projectsList.scrollWidth - 1;
}

// Move a lista pelo tamanho de um card, incluindo o espaço entre eles.
function scrollProjects(direction) {
  const card = projectsList.querySelector(".project-card");
  const gap = parseFloat(getComputedStyle(projectsList).columnGap);

  projectsList.scrollBy({
    left: direction * (card.getBoundingClientRect().width + gap),
    behavior: "smooth",
  });
}

// Liga cada seta à direção correspondente.
previousProjectButton.addEventListener("click", () => scrollProjects(-1));
nextProjectButton.addEventListener("click", () => scrollProjects(1));

// Atualiza os estados das setas ao rolar, redimensionar ou carregar a página.
projectsList.addEventListener("scroll", updateProjectsButton);
window.addEventListener("resize", updateProjectsButton);
updateProjectsButton();

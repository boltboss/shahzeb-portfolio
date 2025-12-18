document.addEventListener("DOMContentLoaded", () => {
  const projectCards = document.querySelectorAll(".project-card");

  projectCards.forEach(card => {
    card.addEventListener("click", () => {
      const isActive = card.classList.contains("active");

      // Close all cards
      projectCards.forEach(c => c.classList.remove("active"));

      // Toggle current card
      if (!isActive) {
        card.classList.add("active");
      }
    });
  });
});

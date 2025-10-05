// Select all filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

// Filter logic
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    // Remove active class from all
    filterButtons.forEach(btn => btn.classList.remove("active"));
    // Add active to clicked button
    button.classList.add("active");

    const category = button.getAttribute("data-category");

    galleryItems.forEach(item => {
      if (category === "all" || item.classList.contains(category)) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

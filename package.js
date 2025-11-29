document.addEventListener("DOMContentLoaded", () => {
    const selected = localStorage.getItem("selectedDestination");
    if (!selected) return;

    const boxes = document.querySelectorAll(".home-packages .box");

    boxes.forEach(box => {
      const title = box.querySelector("h3")?.textContent.toLowerCase();
      if (title && selected.toLowerCase().includes(title)) {
        box.classList.add("highlight-box");
        box.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });

    // Clear after use
    localStorage.removeItem("selectedDestination");
  });
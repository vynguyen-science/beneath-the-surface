// Opens an artwork in a large view, with its title and note
const viewer = document.getElementById("art-viewer");
const viewerImg = viewer.querySelector("img");
const viewerText = viewer.querySelector(".art-viewer-text");

document.querySelectorAll(".art-open").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".art-card");
    const img = button.querySelector("img");
    viewerImg.src = img.src;
    viewerImg.alt = img.alt;
    viewerText.innerHTML = card.querySelector("figcaption").innerHTML;
    viewer.showModal();
  });
});

viewer.querySelector(".art-close").addEventListener("click", () => viewer.close());

// Clicking the dark area around the artwork also closes it
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close();
});

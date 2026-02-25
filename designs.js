const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const nonThumbnailGrids = document.querySelectorAll(
  ".non-thumbnail-category .design-grid"
);

function sizeKeyForCard(card) {
  const img = card.querySelector("img");
  return `${img.naturalWidth}x${img.naturalHeight}`;
}

function applyNonThumbnailRatios() {
  const nonThumbnailCards = document.querySelectorAll(
    ".non-thumbnail-category .design-card"
  );

  nonThumbnailCards.forEach((card) => {
    const img = card.querySelector("img");
    if (!img || !img.naturalWidth || !img.naturalHeight) return;
    const media = card.querySelector(".design-media");
    media.style.setProperty("--media-ratio", `${img.naturalWidth} / ${img.naturalHeight}`);
  });
}

function arrangeNonThumbnailRows() {
  nonThumbnailGrids.forEach((grid) => {
    const cards = Array.from(grid.querySelectorAll(".design-card"));
    const rows = [];
    let currentRow = [];
    let currentKey = "";

    cards.forEach((card) => {
      const key = sizeKeyForCard(card);

      if (currentRow.length === 0) {
        currentRow.push(card);
        currentKey = key;
        return;
      }

      if (currentRow.length === 1 && key === currentKey) {
        currentRow.push(card);
        rows.push(currentRow);
        currentRow = [];
        currentKey = "";
        return;
      }

      rows.push(currentRow);
      currentRow = [card];
      currentKey = key;
    });

    if (currentRow.length > 0) {
      rows.push(currentRow);
    }

    grid.innerHTML = "";
    rows.forEach((row) => {
      const rowEl = document.createElement("div");
      rowEl.className = `pair-row ${row.length === 1 ? "single" : "double"}`;
      row.forEach((card) => rowEl.appendChild(card));
      grid.appendChild(rowEl);
    });
  });
}

function openLightbox(src, alt) {
  lightboxImage.src = src;
  lightboxImage.alt = alt || "Selected design";
  lightbox.classList.add("is-open");
  document.body.classList.add("lightbox-open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  document.body.classList.remove("lightbox-open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}

function bindLightboxToImages() {
  const galleryImages = document.querySelectorAll(".design-media img");
  galleryImages.forEach((img) => {
    img.addEventListener("click", () => openLightbox(img.src, img.alt));
  });
}

lightbox.addEventListener("click", (event) => {
  if (event.target !== lightboxImage) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
    closeLightbox();
  }
});

window.addEventListener("load", () => {
  applyNonThumbnailRatios();
  arrangeNonThumbnailRows();
  bindLightboxToImages();
});

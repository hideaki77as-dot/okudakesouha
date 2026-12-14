const preview = document.querySelector("#formation-preview");

if (preview && typeof preview.showModal === "function") {
  const previewImage = preview.querySelector("img");

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }

    const trigger = target.closest("[data-preview-image]");
    if (trigger) {
      const sourceImage = trigger.querySelector("img");
      if (!sourceImage) {
        return;
      }

      previewImage.src = sourceImage.currentSrc || sourceImage.src;
      previewImage.alt = sourceImage.alt;
      preview.showModal();
      return;
    }

    if (target.closest("[data-preview-close]")) {
      preview.close();
    }
  });

  preview.addEventListener("click", (event) => {
    if (event.target === preview) {
      preview.close();
    }
  });

  preview.addEventListener("close", () => {
    previewImage.removeAttribute("src");
    previewImage.alt = "";
  });
}
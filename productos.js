
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll(".zoom-lupa");

  images.forEach(img => {
    const lupa = document.createElement("div");
    lupa.classList.add("lupa");
    const zoomImg = document.createElement("img");
    zoomImg.src = img.src;
    lupa.appendChild(zoomImg);
    img.parentElement.style.position = "relative";
    img.parentElement.appendChild(lupa);

    img.addEventListener("mousemove", (e) => {
      const rect = img.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const lupaSize = lupa.offsetWidth / 2;

      lupa.style.display = "block";
      lupa.style.left = `${x - lupaSize}px`;
      lupa.style.top = `${y - lupaSize}px`;

      zoomImg.style.left = `${-x * 1}px`;
      zoomImg.style.top = `${-y * 1}px`;
    });

    img.addEventListener("mouseleave", () => {
      lupa.style.display = "none";
    });
  });
});

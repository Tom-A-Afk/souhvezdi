document.addEventListener("DOMContentLoaded", () => {
  const consts = document.querySelectorAll(".constellation");
  const info = document.getElementById("info");
  const title = document.getElementById("info-title");
  const desc = document.getElementById("info-desc");
  const close = document.getElementById("close");

  function showInfo(node) {
    consts.forEach((c) => c.classList.remove("active"));
    node.classList.add("active");
    const name = node.dataset.name || "Souhvězdí";
    const d = node.dataset.desc || "Informace nejsou dostupné.";
    title.textContent = name;
    desc.textContent = d;
    info.setAttribute("aria-hidden", "false");
  }

  function hideInfo() {
    consts.forEach((c) => c.classList.remove("active"));
    info.setAttribute("aria-hidden", "true");
  }

  consts.forEach((c) => {
    c.addEventListener("click", (e) => {
      // klik může přijít na element uvnitř g — použij nejbližší .constellation
      const target = e.currentTarget;
      showInfo(target);
    });
    // umožní kliknout i na jednotlivé hvězdy
    c.querySelectorAll(".star").forEach((s) => {
      s.style.pointerEvents = "auto";
    });
  });

  close.addEventListener("click", hideInfo);

  // zavřít ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") hideInfo();
  });

  // pokud kliknutí mimo SVG panel, zavřít
  document.addEventListener("click", (e) => {
    if (
      !e.target.closest(".constellation") &&
      !e.target.closest("#info") &&
      !e.target.closest("#close")
    ) {
      hideInfo();
    }
  });
});

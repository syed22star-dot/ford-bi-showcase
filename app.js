(function () {
  const pages = Array.isArray(window.FORD_PBI_PAGES) ? window.FORD_PBI_PAGES : [];
  if (!pages.length) return;

  let activeIndex = 0;
  let zoomMode = "fit"; // "fit" | "native" | number
  let modalOpen = false;

  const pageListEl = document.getElementById("page-list");
  const pageSelectEl = document.getElementById("page-select");
  const thumbStripEl = document.getElementById("thumb-strip");
  const stageImg = document.getElementById("stage-img");
  const stageViewport = document.getElementById("canvas-viewport");
  const loadingEl = document.getElementById("canvas-loading");

  const metaTagEl = document.getElementById("meta-tag");
  const metaTitleEl = document.getElementById("meta-title");
  const metaSpecsEl = document.getElementById("meta-specs");
  const metaObjEl = document.getElementById("meta-objective");
  const metaVisEl = document.getElementById("meta-visuals");
  const metaShaEl = document.getElementById("meta-sha");
  const zoomLabelEl = document.getElementById("zoom-label");
  const downloadBtn = document.getElementById("download-btn");

  const modalEl = document.getElementById("fullscreen-modal");
  const modalImg = document.getElementById("modal-img");
  const modalViewport = document.getElementById("modal-viewport");
  const modalTitleEl = document.getElementById("modal-title");
  const modalSpecsEl = document.getElementById("modal-specs");
  const modalZoomLabelEl = document.getElementById("modal-zoom-label");
  const modalDownloadBtn = document.getElementById("modal-download");

  function fmtKb(bytes) {
    return `${(bytes / 1024).toFixed(0)} KB`;
  }

  function effectiveScale() {
    if (zoomMode === "fit") return null;
    if (zoomMode === "native") return 1;
    return Number(zoomMode);
  }

  function applyZoomToTarget(img, viewport, page, labelEl) {
    const scale = effectiveScale();
    if (scale === null) {
      img.classList.remove("scaled");
      img.style.width = "";
      viewport.classList.remove("zoomed");
      labelEl.textContent = "Fit";
    } else {
      img.classList.add("scaled");
      img.style.width = `${Math.round(page.nativeWidth * scale)}px`;
      viewport.classList.add("zoomed");
      labelEl.textContent = zoomMode === "native" ? "1:1 (100%)" : `${Math.round(scale * 100)}%`;
    }
  }

  function updateZoomViews() {
    const page = pages[activeIndex];
    applyZoomToTarget(stageImg, stageViewport, page, zoomLabelEl);
    if (modalOpen) {
      applyZoomToTarget(modalImg, modalViewport, page, modalZoomLabelEl);
    }
  }

  function renderLists() {
    pageListEl.innerHTML = "";
    pageSelectEl.innerHTML = "";
    thumbStripEl.innerHTML = "";

    pages.forEach((p, idx) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "page-item" + (idx === activeIndex ? " active" : "");
      item.innerHTML = `<span class="page-item-num">Page ${String(p.id).padStart(2, "0")} · ${p.nativeWidth}×${p.nativeHeight}</span><span class="page-item-title">${p.title}</span>`;
      item.addEventListener("click", () => selectPage(idx));
      pageListEl.appendChild(item);

      const opt = document.createElement("option");
      opt.value = String(idx);
      opt.textContent = `${String(p.id).padStart(2, "0")}. ${p.title}`;
      pageSelectEl.appendChild(opt);

      const card = document.createElement("button");
      card.type = "button";
      card.className = "thumb-card" + (idx === activeIndex ? " active" : "");
      card.innerHTML = `<img src="${p.thumbUrl}" alt="Thumbnail ${p.title}" loading="eager" /><div class="thumb-label">${String(p.id).padStart(2, "0")}. ${p.title}</div>`;
      card.addEventListener("click", () => selectPage(idx));
      thumbStripEl.appendChild(card);
    });
    pageSelectEl.value = String(activeIndex);
  }

  function selectPage(idx) {
    activeIndex = (idx + pages.length) % pages.length;
    const p = pages[activeIndex];
    zoomMode = "fit";

    loadingEl.classList.remove("hidden");
    stageImg.onload = () => loadingEl.classList.add("hidden");
    stageImg.src = p.fullUrl;
    stageImg.alt = `${p.title} — Lossless Power BI Desktop Capture`;

    if (modalOpen) {
      modalImg.src = p.fullUrl;
      modalImg.alt = stageImg.alt;
      modalTitleEl.textContent = `${String(p.id).padStart(2, "0")}. ${p.title}`;
      modalSpecsEl.textContent = `${p.nativeWidth}×${p.nativeHeight} · ${fmtKb(p.fileBytes)}`;
    }

    metaTagEl.textContent = `Report Page ${String(p.id).padStart(2, "0")} (${activeIndex + 1} of ${pages.length}) · ${p.audience}`;
    metaTitleEl.textContent = p.title;
    metaSpecsEl.textContent = `${p.nativeWidth} × ${p.nativeHeight} · ${fmtKb(p.fileBytes)} · ${p.aspectRatioLabel}`;
    metaObjEl.textContent = p.objective;
    metaVisEl.textContent = p.visuals;
    metaShaEl.textContent = `Verified Asset SHA-256: ${p.sha256}`;

    downloadBtn.href = p.fullUrl;
    downloadBtn.download = p.downloadFilename;
    modalDownloadBtn.href = p.fullUrl;
    modalDownloadBtn.download = p.downloadFilename;

    renderLists();
    updateZoomViews();
    stageViewport.scrollTo(0, 0);
  }

  function stepZoom(delta) {
    const base = effectiveScale() ?? 0.45;
    const next = Math.min(2.0, Math.max(0.25, Number((base + delta).toFixed(2))));
    zoomMode = next;
    updateZoomViews();
  }

  function bindPan(viewport) {
    let active = false;
    let startX = 0;
    let startY = 0;
    let scrollLeft = 0;
    let scrollTop = 0;

    viewport.addEventListener("mousedown", (e) => {
      if (effectiveScale() === null) return;
      active = true;
      viewport.classList.add("dragging");
      startX = e.pageX;
      startY = e.pageY;
      scrollLeft = viewport.scrollLeft;
      scrollTop = viewport.scrollTop;
    });

    window.addEventListener("mousemove", (e) => {
      if (!active) return;
      viewport.scrollLeft = scrollLeft - (e.pageX - startX);
      viewport.scrollTop = scrollTop - (e.pageY - startY);
    });

    window.addEventListener("mouseup", () => {
      active = false;
      viewport.classList.remove("dragging");
    });
  }

  function setModal(open) {
    modalOpen = open;
    if (open) {
      const p = pages[activeIndex];
      modalImg.src = p.fullUrl;
      modalTitleEl.textContent = `${String(p.id).padStart(2, "0")}. ${p.title}`;
      modalSpecsEl.textContent = `${p.nativeWidth}×${p.nativeHeight} · ${fmtKb(p.fileBytes)}`;
      modalEl.classList.remove("hidden");
      document.body.style.overflow = "hidden";
      updateZoomViews();
    } else {
      modalEl.classList.add("hidden");
      document.body.style.overflow = "";
    }
  }

  document.getElementById("prev-btn").addEventListener("click", () => selectPage(activeIndex - 1));
  document.getElementById("next-btn").addEventListener("click", () => selectPage(activeIndex + 1));
  document.getElementById("page-select").addEventListener("change", (e) => selectPage(Number(e.target.value)));
  document.getElementById("zoom-in-btn").addEventListener("click", () => stepZoom(0.2));
  document.getElementById("zoom-out-btn").addEventListener("click", () => stepZoom(-0.2));
  document.getElementById("fit-btn").addEventListener("click", () => { zoomMode = "fit"; updateZoomViews(); });
  document.getElementById("native-btn").addEventListener("click", () => { zoomMode = "native"; updateZoomViews(); });
  document.getElementById("fullscreen-btn").addEventListener("click", () => setModal(true));

  document.getElementById("modal-prev").addEventListener("click", () => selectPage(activeIndex - 1));
  document.getElementById("modal-next").addEventListener("click", () => selectPage(activeIndex + 1));
  document.getElementById("modal-zoom-in").addEventListener("click", () => stepZoom(0.2));
  document.getElementById("modal-zoom-out").addEventListener("click", () => stepZoom(-0.2));
  document.getElementById("modal-fit").addEventListener("click", () => { zoomMode = "fit"; updateZoomViews(); });
  document.getElementById("modal-native").addEventListener("click", () => { zoomMode = "native"; updateZoomViews(); });
  document.getElementById("modal-close").addEventListener("click", () => setModal(false));

  stageImg.addEventListener("click", () => {
    if (effectiveScale() === null) setModal(true);
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("ford-bi-theme", document.documentElement.classList.contains("dark") ? "dark" : "light");
    } catch {
      // Ignore storage access restriction
    }
  });

  try {
    if (localStorage.getItem("ford-bi-theme") === "dark") {
      document.documentElement.classList.add("dark");
    }
  } catch {
    // Ignore storage access restriction
  }

  window.addEventListener("keydown", (e) => {
    if (e.target && ["SELECT", "INPUT", "TEXTAREA"].includes(e.target.tagName)) return;
    if (e.key === "ArrowLeft") selectPage(activeIndex - 1);
    else if (e.key === "ArrowRight") selectPage(activeIndex + 1);
    else if (e.key === "+" || e.key === "=") stepZoom(0.2);
    else if (e.key === "-") stepZoom(-0.2);
    else if (e.key === "0") { zoomMode = "fit"; updateZoomViews(); }
    else if (e.key === "Escape" && modalOpen) setModal(false);
  });

  bindPan(stageViewport);
  bindPan(modalViewport);
  selectPage(0);
})();

/**
 * Muhammad Tomy Iskandar — Online CV Scripts
 * Pure Vanilla JS — Zero external libraries for maximum loading speed.
 */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* -------------------------------------------------------------
   * Dynamic Year & Experience Counter (started Nov 2019)
   * ----------------------------------------------------------- */
  const now = new Date();
  const yearEl = $("#tahun");
  if (yearEl) yearEl.textContent = String(now.getFullYear());

  const startYear = 2019;
  const startMonth = 10; // November (0-indexed)
  let expYears = now.getFullYear() - startYear;
  if (now.getMonth() < startMonth) expYears -= 1;
  expYears = Math.max(expYears, 1);
  const expEl = $("#expYears");
  const heroExpEl = $("#heroExpYears");
  if (expEl) expEl.textContent = String(expYears);
  if (heroExpEl) heroExpEl.textContent = String(expYears);

  /* -------------------------------------------------------------
   * Mobile Navigation Drawer
   * ----------------------------------------------------------- */
  const navToggle = $("#mobileNavToggle");
  const navBackdrop = $("#navBackdrop");

  const setMobileNav = (open) => {
    document.body.classList.toggle("mobile-nav-active", open);
    if (navToggle) {
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    }
  };

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      const isOpen = document.body.classList.contains("mobile-nav-active");
      setMobileNav(!isOpen);
    });
  }
  if (navBackdrop) {
    navBackdrop.addEventListener("click", () => setMobileNav(false));
  }

  /* -------------------------------------------------------------
   * Smooth Scroll & Active Nav Highlight
   * ----------------------------------------------------------- */
  const navLinks = $$("#navbar .scrollto");
  const sections = navLinks
    .map((link) => (link.hash ? $(link.hash) : null))
    .filter(Boolean);

  $$(".scrollto").forEach((link) => {
    link.addEventListener("click", (e) => {
      const hash = link.getAttribute("href");
      if (!hash || !hash.startsWith("#")) return;
      const target = $(hash);
      if (!target) return;
      e.preventDefault();
      setMobileNav(false);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const backToTop = $("#backToTop");
  const onScroll = () => {
    const scrollPos = window.scrollY;
    if (backToTop) {
      backToTop.classList.toggle("active", scrollPos > 240);
    }

    const offset = scrollPos + 220;
    let activeId = sections.length ? sections[0].id : "";
    for (const sec of sections) {
      if (offset >= sec.offsetTop) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.hash === `#${activeId}`);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* -------------------------------------------------------------
   * Lightweight Typed Role Effect (replaces typed.js)
   * ----------------------------------------------------------- */
  const typedEl = $("#typed");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typedEl && !prefersReducedMotion) {
    const items = (typedEl.getAttribute("data-typed-items") || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (items.length > 1) {
      let itemIdx = 0;
      let charIdx = items[0].length;
      let deleting = true;

      const tick = () => {
        const current = items[itemIdx];
        if (deleting) {
          charIdx -= 1;
          typedEl.textContent = current.slice(0, charIdx);
          if (charIdx <= 0) {
            deleting = false;
            itemIdx = (itemIdx + 1) % items.length;
            setTimeout(tick, 320);
            return;
          }
          setTimeout(tick, 36);
        } else {
          charIdx += 1;
          typedEl.textContent = current.slice(0, charIdx);
          if (charIdx >= current.length) {
            deleting = true;
            setTimeout(tick, 2100);
            return;
          }
          setTimeout(tick, 68);
        }
      };
      setTimeout(tick, 2200);
    }
  }

  /* -------------------------------------------------------------
   * Scroll Reveal Animation via IntersectionObserver
   * ----------------------------------------------------------- */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* -------------------------------------------------------------
   * Portfolio Data (All 19 Projects — Images Lazy-Loaded)
   * ----------------------------------------------------------- */
  const IMG_DIR = "assets/img/portfolio/";
  const portfolioItems = [
    {
      id: "absensi",
      title: "Absensi",
      category: "Web",
      desc: "Attendance application to monitor seminar participants easily using QR codes.",
      images: ["absensi 1.png", "absensi 2.png", "absensi 3.png"]
    },
    {
      id: "sidia",
      title: "SIDIA",
      category: "Web",
      desc: "Inventory information system to organize stock and inventory data using the FIFO method.",
      images: ["sidia 1.png", "sidia 2.png", "sidia 3.png"]
    },
    {
      id: "simbmd",
      title: "SIMBMD",
      category: "Web",
      desc: "Information system for managing regional property and asset records.",
      images: ["simbmd 1.png", "simbmd 2.png", "simbmd 3.png"]
    },
    {
      id: "simbig",
      title: "SIMBIG",
      category: "Web",
      desc: "Property management information system built for PT Industri Gula Glenmore.",
      images: ["simbig 1.png", "simbig 2.png", "simbig 3.png"]
    },
    {
      id: "guestbook",
      title: "Guestbook",
      category: "Web",
      desc: "Guestbook management application with WhatsApp broadcast promotion at Java Turtle Homestay.",
      images: ["turtle 1.png", "turtle 2.png", "turtle 3.png"]
    },
    {
      id: "wedding",
      title: "Wedding Invitation",
      category: "Web",
      desc: "Online wedding invitation web application.",
      images: ["wedding online 1.png", "wedding online 2.png", "wedding online 3.png"]
    },
    {
      id: "reclaim",
      title: "Re-Claim",
      category: "Android",
      desc: "Android application to record disbursements or reimbursements and generate reports.",
      images: ["re-claim 1.png", "re-claim 2.png", "re-claim 3.png"]
    },
    {
      id: "terminalku",
      title: "Terminalku",
      category: "Web",
      desc: "Weekly work progress and finance monitoring system for terminal construction projects.",
      images: ["terminal 1.png", "terminal 2.png", "terminal 3.png"]
    },
    {
      id: "gispipa",
      title: "GISPIPA",
      category: "Web",
      desc: "Geographic information system displaying HIPPAM pipeline distribution routes.",
      images: ["gispipa 1.png", "gispipa 2.png", "gispipa 3.png"]
    },
    {
      id: "ska",
      title: "SKA & SKT",
      category: "Web",
      desc: "Certificate of Expertise and Skills (SKA & SKT) data management system.",
      images: ["ska 1.png", "ska 2.png", "ska 3.png"]
    },
    {
      id: "simanis",
      title: "SIMANIS",
      category: "Android",
      desc: "Project monitoring app covering weekly progress reports and project finance reporting.",
      images: ["simanis 1.png", "simanis 2.png", "simanis 3.png"]
    },
    {
      id: "konseparsitek",
      title: "Web Company Profile",
      category: "Web",
      desc: "Company profile and information system for PT Concept Design Architect.",
      images: ["konseparsitek 1.png", "konseparsitek 2.png", "konseparsitek 3.png"]
    },
    {
      id: "pelayanan",
      title: "Letter Service Information System",
      category: "Web",
      desc: "Web system streamlining village letter-making services at Bulusari Village.",
      images: ["pelayanan 1.png", "pelayanan 2.png", "pelayanan 3.png"]
    },
    {
      id: "ping",
      title: "Ping App",
      category: "Android",
      desc: "Wi-Fi router connectivity monitoring application built for PT Barata Indonesia.",
      images: ["ping 1.png", "ping 2.png", "ping 3.png"]
    },
    {
      id: "pengaduan",
      title: "Complaint Note App",
      category: "Android",
      desc: "Application for logging and tracking IT complaints at PT Barata Indonesia.",
      images: ["pengaduan 1.png", "pengaduan 2.png", "pengaduan 3.png"]
    },
    {
      id: "fish",
      title: "Fish Feeder App",
      category: "Android",
      desc: "Real-time smart fishpond monitoring and control system based on IoT with MQTT.",
      images: ["fish 1.png", "fish 2.png", "fish 3.png"]
    },
    {
      id: "pandutani",
      title: "Pandutani App",
      category: "Android",
      desc: "Food farming guide with plant info, planting schedules, disease expert system, and discussions.",
      images: ["pandutani 1.png", "pandutani 2.png", "pandutani 3.png"]
    },
    {
      id: "dikopi",
      title: "Dikopi App",
      category: "Android",
      desc: "Diagnostic application for identifying diseases in coffee plants.",
      images: ["dikopi 1.png", "dikopi 2.png", "dikopi 3.png"]
    },
    {
      id: "pixelstory",
      title: "Pixelstory App",
      category: "Android",
      desc: "Mobile image editing application.",
      images: ["pixelstory 1.png", "pixelstory 2.png", "pixelstory 3.png"]
    }
  ];

  const portfolioGrid = $("#portfolioGrid");
  const escapeHtml = (str) =>
    str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  if (portfolioGrid) {
    portfolioGrid.innerHTML = portfolioItems
      .map((item) => {
        const isAndroid = item.category === "Android";
        const cover = encodeURI(IMG_DIR + item.images[0]);
        return `
          <article class="portfolio-card" data-category="${escapeHtml(item.category)}" data-id="${escapeHtml(item.id)}" tabindex="0" role="button" aria-label="View screenshots for ${escapeHtml(item.title)}">
            <div class="portfolio-thumb">
              <img src="${cover}" alt="${escapeHtml(item.title)} preview" loading="lazy" decoding="async" width="400" height="300">
              <span class="photo-count-badge">
                <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
                ${item.images.length}
              </span>
            </div>
            <div class="portfolio-body">
              <span class="portfolio-category-badge${isAndroid ? " is-android" : ""}">${escapeHtml(item.category)}</span>
              <h3>${escapeHtml(item.title)}</h3>
              <p class="portfolio-desc">${escapeHtml(item.desc)}</p>
              <span class="btn-gallery">
                View Screenshots
                <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
              </span>
            </div>
          </article>`;
      })
      .join("");
  }

  /* -------------------------------------------------------------
   * Portfolio Category Filter
   * ----------------------------------------------------------- */
  const filterBtns = $$(".portfolio-filters .filter-btn");
  const cards = $$(".portfolio-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  /* -------------------------------------------------------------
   * Lightweight Accessible Portfolio Gallery Modal
   * ----------------------------------------------------------- */
  const modal = $("#portfolioModal");
  const modalTitle = $("#portfolioModalTitle");
  const modalCat = $("#portfolioModalCategory");
  const modalCloseBtn = $("#modalCloseBtn");
  const mainImg = $("#galleryMainImg");
  const captionEl = $("#galleryCaption");
  const counterEl = $("#galleryCounter");
  const thumbsEl = $("#galleryThumbs");
  const prevBtn = $("#galleryPrev");
  const nextBtn = $("#galleryNext");
  const stage = $("#galleryStage");

  let activeItem = null;
  let activeIndex = 0;
  let lastFocused = null;

  const showSlide = (idx) => {
    if (!activeItem) return;
    const total = activeItem.images.length;
    activeIndex = (idx + total) % total;
    const src = encodeURI(IMG_DIR + activeItem.images[activeIndex]);

    mainImg.alt = `${activeItem.title} — Screenshot ${activeIndex + 1}`;
    if (mainImg.getAttribute("src") !== src) {
      mainImg.style.opacity = "0.35";
      mainImg.onload = () => {
        mainImg.style.opacity = "1";
      };
      mainImg.src = src;
      if (mainImg.complete) mainImg.style.opacity = "1";
    } else {
      mainImg.style.opacity = "1";
    }

    counterEl.textContent = `${activeIndex + 1} / ${total}`;
    captionEl.textContent = activeItem.desc;

    $$(".gallery-thumb-btn", thumbsEl).forEach((btn, i) => {
      btn.classList.toggle("active", i === activeIndex);
      if (i === activeIndex) {
        btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });
  };

  const openModal = (id) => {
    const item = portfolioItems.find((p) => p.id === id);
    if (!item || !modal) return;

    lastFocused = document.activeElement;
    activeItem = item;
    modalTitle.textContent = item.title;
    modalCat.textContent = item.category;
    modalCat.classList.toggle("is-android", item.category === "Android");

    thumbsEl.innerHTML = "";
    item.images.forEach((file, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-thumb-btn";
      btn.setAttribute("aria-label", `View screenshot ${idx + 1}`);
      const img = document.createElement("img");
      img.src = encodeURI(IMG_DIR + file);
      img.alt = `${item.title} thumbnail ${idx + 1}`;
      img.decoding = "async";
      btn.appendChild(img);
      btn.addEventListener("click", () => showSlide(idx));
      thumbsEl.appendChild(btn);
    });

    showSlide(0);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => modal.classList.add("is-open"));
    modalCloseBtn.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => {
      modal.hidden = true;
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }, 180);
  };

  cards.forEach((card) => {
    const id = card.getAttribute("data-id");
    card.addEventListener("click", () => openModal(id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(id);
      }
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (prevBtn) prevBtn.addEventListener("click", () => showSlide(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => showSlide(activeIndex + 1));

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal && !modal.hidden) {
        closeModal();
      } else if (document.body.classList.contains("mobile-nav-active")) {
        setMobileNav(false);
      }
    }
    if (modal && !modal.hidden) {
      if (e.key === "ArrowLeft") showSlide(activeIndex - 1);
      if (e.key === "ArrowRight") showSlide(activeIndex + 1);
    }
  });

  // Touch swipe inside gallery stage
  if (stage) {
    let startX = 0;
    stage.addEventListener("touchstart", (e) => {
      startX = e.changedTouches[0].screenX;
    }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].screenX - startX;
      if (Math.abs(diff) > 45) {
        showSlide(diff < 0 ? activeIndex + 1 : activeIndex - 1);
      }
    }, { passive: true });
  }
})();

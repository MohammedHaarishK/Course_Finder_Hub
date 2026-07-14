/* ==========================================================================
   Course Finder Hub — application logic
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------
   * Data
   * ---------------------------------------------------------------- */

  const CATEGORIES = [
    { id: "web-dev", name: "Web Development", icon: "code" },
    { id: "data-science", name: "Data Science", icon: "bar" },
    { id: "design", name: "UI/UX Design", icon: "pen" },
    { id: "business", name: "Business", icon: "briefcase" },
    { id: "marketing", name: "Marketing", icon: "megaphone" },
    { id: "photography", name: "Photography", icon: "camera" },
    { id: "personal-dev", name: "Personal Development", icon: "compass" },
    { id: "languages", name: "Languages", icon: "globe" },
  ];

  const CATEGORY_LOOKUP = CATEGORIES.reduce((acc, c) => {
    acc[c.id] = c.name;
    return acc;
  }, {});

  const GRADIENTS = [
    "linear-gradient(135deg,#1f6b4f,#3fa87d)",
    "linear-gradient(135deg,#b8622e,#f2985a)",
    "linear-gradient(135deg,#2a5a8a,#4f8fc7)",
    "linear-gradient(135deg,#7a4fb0,#b07adf)",
    "linear-gradient(135deg,#a3413f,#d9736f)",
    "linear-gradient(135deg,#1f7a7a,#3fbdbd)",
    "linear-gradient(135deg,#8a6d1f,#c99a2e)",
    "linear-gradient(135deg,#3a4f8a,#6e86c7)",
  ];

  const COURSES = [
    {
      id: 1,
      title: "Modern JavaScript from the Ground Up",
      instructor: "Priya Nandan",
      category: "web-dev",
      level: "Beginner",
      price: 0,
      oldPrice: null,
      rating: 4.8,
      students: 128400,
      date: "2026-05-01",
      tags: ["JavaScript", "Web Development"],
    },
    {
      id: 2,
      title: "React & TypeScript: Build Production Apps",
      instructor: "Marcus Alden",
      category: "web-dev",
      level: "Intermediate",
      price: 49.99,
      oldPrice: 89.99,
      rating: 4.9,
      students: 96200,
      date: "2026-06-12",
      tags: ["JavaScript", "React"],
    },
    {
      id: 3,
      title: "Python for Data Analysis",
      instructor: "Elena Ruiz",
      category: "data-science",
      level: "Beginner",
      price: 39.99,
      oldPrice: 69.99,
      rating: 4.7,
      students: 154300,
      date: "2026-03-22",
      tags: ["Data Science", "Python"],
    },
    {
      id: 4,
      title: "Machine Learning A-Z: Hands-On Python",
      instructor: "David Okafor",
      category: "data-science",
      level: "Advanced",
      price: 84.99,
      oldPrice: 129.99,
      rating: 4.6,
      students: 87600,
      date: "2026-01-15",
      tags: ["Data Science"],
    },
    {
      id: 5,
      title: "UI/UX Design Fundamentals",
      instructor: "Sofia Bianchi",
      category: "design",
      level: "Beginner",
      price: 0,
      oldPrice: null,
      rating: 4.7,
      students: 73200,
      date: "2026-04-30",
      tags: ["UI/UX", "Design"],
    },
    {
      id: 6,
      title: "Figma Mastery: From Wireframe to Prototype",
      instructor: "Noah Kim",
      category: "design",
      level: "Intermediate",
      price: 34.99,
      oldPrice: 59.99,
      rating: 4.8,
      students: 61200,
      date: "2026-06-01",
      tags: ["UI/UX", "Figma"],
    },
    {
      id: 7,
      title: "The Complete Digital Marketing Guide",
      instructor: "Grace Lindqvist",
      category: "marketing",
      level: "Beginner",
      price: 29.99,
      oldPrice: 49.99,
      rating: 4.5,
      students: 112800,
      date: "2026-02-10",
      tags: ["Marketing"],
    },
    {
      id: 8,
      title: "SEO That Actually Works in 2026",
      instructor: "Tomas Varga",
      category: "marketing",
      level: "Intermediate",
      price: 44.99,
      oldPrice: null,
      rating: 4.6,
      students: 39800,
      date: "2026-06-28",
      tags: ["Marketing", "SEO"],
    },
    {
      id: 9,
      title: "Business Strategy for Startup Founders",
      instructor: "Amara Chukwu",
      category: "business",
      level: "Intermediate",
      price: 59.99,
      oldPrice: 99.99,
      rating: 4.7,
      students: 45200,
      date: "2026-03-05",
      tags: ["Business"],
    },
    {
      id: 10,
      title: "Financial Modeling & Valuation",
      instructor: "Henrik Lund",
      category: "business",
      level: "Advanced",
      price: 74.99,
      oldPrice: null,
      rating: 4.5,
      students: 28900,
      date: "2026-05-19",
      tags: ["Business", "Finance"],
    },
    {
      id: 11,
      title: "Portrait Photography: Light & Composition",
      instructor: "Isabelle Moreau",
      category: "photography",
      level: "Beginner",
      price: 0,
      oldPrice: null,
      rating: 4.6,
      students: 51300,
      date: "2026-04-02",
      tags: ["Photography"],
    },
    {
      id: 12,
      title: "Mastering Lightroom & Photo Editing",
      instructor: "Diego Fuentes",
      category: "photography",
      level: "Intermediate",
      price: 27.99,
      oldPrice: 44.99,
      rating: 4.4,
      students: 22700,
      date: "2026-01-28",
      tags: ["Photography"],
    },
    {
      id: 13,
      title: "Public Speaking with Confidence",
      instructor: "Rachel Osei",
      category: "personal-dev",
      level: "Beginner",
      price: 0,
      oldPrice: null,
      rating: 4.8,
      students: 88900,
      date: "2026-06-05",
      tags: ["Personal Development"],
    },
    {
      id: 14,
      title: "Time Management for Deep Work",
      instructor: "Lars Andersen",
      category: "personal-dev",
      level: "Beginner",
      price: 19.99,
      oldPrice: 29.99,
      rating: 4.5,
      students: 63400,
      date: "2026-02-20",
      tags: ["Personal Development"],
    },
    {
      id: 15,
      title: "Conversational Spanish in 30 Days",
      instructor: "Camila Reyes",
      category: "languages",
      level: "Beginner",
      price: 24.99,
      oldPrice: 39.99,
      rating: 4.7,
      students: 145600,
      date: "2026-05-14",
      tags: ["Languages"],
    },
    {
      id: 16,
      title: "Japanese for Absolute Beginners",
      instructor: "Kenji Watanabe",
      category: "languages",
      level: "Beginner",
      price: 0,
      oldPrice: null,
      rating: 4.6,
      students: 71200,
      date: "2026-03-30",
      tags: ["Languages"],
    },
    {
      id: 17,
      title: "Advanced Node.js & Microservices",
      instructor: "Marcus Alden",
      category: "web-dev",
      level: "Advanced",
      price: 69.99,
      oldPrice: 109.99,
      rating: 4.8,
      students: 34500,
      date: "2026-06-20",
      tags: ["Web Development", "Node.js"],
    },
    {
      id: 18,
      title: "SQL for Data Analysts",
      instructor: "Elena Ruiz",
      category: "data-science",
      level: "Beginner",
      price: 0,
      oldPrice: null,
      rating: 4.7,
      students: 167800,
      date: "2026-02-08",
      tags: ["Data Science", "SQL"],
    },
    {
      id: 19,
      title: "Deep Learning with PyTorch",
      instructor: "David Okafor",
      category: "data-science",
      level: "Advanced",
      price: 89.99,
      oldPrice: 149.99,
      rating: 4.9,
      students: 41200,
      date: "2026-06-30",
      tags: ["Data Science"],
    },
    {
      id: 20,
      title: "Design Systems for Product Teams",
      instructor: "Sofia Bianchi",
      category: "design",
      level: "Advanced",
      price: 54.99,
      oldPrice: null,
      rating: 4.6,
      students: 18300,
      date: "2026-04-11",
      tags: ["UI/UX", "Design"],
    },
    {
      id: 21,
      title: "Social Media Marketing Masterclass",
      instructor: "Grace Lindqvist",
      category: "marketing",
      level: "Intermediate",
      price: 39.99,
      oldPrice: 64.99,
      rating: 4.4,
      students: 58700,
      date: "2026-01-09",
      tags: ["Marketing"],
    },
    {
      id: 22,
      title: "Negotiation Skills for Managers",
      instructor: "Amara Chukwu",
      category: "business",
      level: "Intermediate",
      price: 0,
      oldPrice: null,
      rating: 4.5,
      students: 33100,
      date: "2026-05-25",
      tags: ["Business"],
    },
    {
      id: 23,
      title: "Street Photography: Storytelling in Motion",
      instructor: "Isabelle Moreau",
      category: "photography",
      level: "Advanced",
      price: 32.99,
      oldPrice: 49.99,
      rating: 4.3,
      students: 12400,
      date: "2026-03-17",
      tags: ["Photography"],
    },
    {
      id: 24,
      title: "Mindfulness & Stress Management",
      instructor: "Rachel Osei",
      category: "personal-dev",
      level: "Beginner",
      price: 0,
      oldPrice: null,
      rating: 4.7,
      students: 99200,
      date: "2026-06-08",
      tags: ["Personal Development"],
    },
    {
      id: 25,
      title: "French for Travelers",
      instructor: "Camila Reyes",
      category: "languages",
      level: "Beginner",
      price: 14.99,
      oldPrice: 24.99,
      rating: 4.5,
      students: 47600,
      date: "2026-02-27",
      tags: ["Languages"],
    },
    {
      id: 26,
      title: "CSS Layouts: Grid, Flexbox & Beyond",
      instructor: "Priya Nandan",
      category: "web-dev",
      level: "Beginner",
      price: 0,
      oldPrice: null,
      rating: 4.6,
      students: 102300,
      date: "2026-04-19",
      tags: ["Web Development", "CSS"],
    },
  ];

  const CATEGORY_ICONS = {
    code: '<path d="m9 18-6-6 6-6M15 6l6 6-6 6"/>',
    bar: '<path d="M4 20V10M12 20V4M20 20v-7"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    briefcase:
      '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    megaphone:
      '<path d="m3 11 18-5v12L3 14v-3Z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    camera:
      '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3"/>',
    compass:
      '<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12Z"/>',
    globe:
      '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z"/>',
  };

  /* ------------------------------------------------------------------
   * State
   * ---------------------------------------------------------------- */

  const state = {
    query: "",
    category: null,
    level: null,
    price: null, // 'free' | 'paid'
    minRating: 0,
    sort: "relevance",
    view: "grid",
    visibleCount: 9,
    favorites: loadFavorites(),
  };

  const PAGE_SIZE = 9;

  /* ------------------------------------------------------------------
   * Storage helpers
   * ---------------------------------------------------------------- */

  function loadFavorites() {
    try {
      const raw = window.localStorage.getItem("cfh_favorites");
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch (err) {
      return new Set();
    }
  }

  function saveFavorites() {
    try {
      window.localStorage.setItem(
        "cfh_favorites",
        JSON.stringify(Array.from(state.favorites)),
      );
    } catch (err) {
      /* localStorage unavailable — ignore */
    }
  }

  function loadTheme() {
    try {
      return window.localStorage.getItem("cfh_theme");
    } catch (err) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem("cfh_theme", theme);
    } catch (err) {
      /* ignore */
    }
  }

  /* ------------------------------------------------------------------
   * DOM references
   * ---------------------------------------------------------------- */

  const el = {
    themeToggle: document.getElementById("themeToggle"),
    menuToggle: document.getElementById("menuToggle"),
    mobileNav: document.getElementById("mobileNav"),
    heroSearchForm: document.getElementById("heroSearchForm"),
    heroSearchInput: document.getElementById("heroSearchInput"),
    statCourses: document.getElementById("statCourses"),
    statCategories: document.getElementById("statCategories"),
    statInstructors: document.getElementById("statInstructors"),
    categoryGrid: document.getElementById("categoryGrid"),
    categoryFilterList: document.getElementById("categoryFilterList"),
    levelFilterList: document.getElementById("levelFilterList"),
    priceFilterList: document.getElementById("priceFilterList"),
    ratingRange: document.getElementById("ratingRange"),
    ratingValue: document.getElementById("ratingValue"),
    resetFilters: document.getElementById("resetFilters"),
    resultsCount: document.getElementById("resultsCount"),
    activeFilters: document.getElementById("activeFilters"),
    sortSelect: document.getElementById("sortSelect"),
    gridViewBtn: document.getElementById("gridViewBtn"),
    listViewBtn: document.getElementById("listViewBtn"),
    courseGrid: document.getElementById("courseGrid"),
    emptyState: document.getElementById("emptyState"),
    emptyStateReset: document.getElementById("emptyStateReset"),
    loadMoreBtn: document.getElementById("loadMoreBtn"),
    faqAccordion: document.getElementById("faqAccordion"),
    newsletterForm: document.getElementById("newsletterForm"),
    newsletterMessage: document.getElementById("newsletterMessage"),
    footerYear: document.getElementById("footerYear"),
    backToTop: document.getElementById("backToTop"),
    toast: document.getElementById("toast"),
  };

  /* ------------------------------------------------------------------
   * Utilities
   * ---------------------------------------------------------------- */

  function formatPrice(value) {
    if (value === 0) return "Free";
    return "$" + value.toFixed(2);
  }

  function formatStudents(n) {
    if (n >= 1000) return (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + "k";
    return String(n);
  }

  function initials(title) {
    return title
      .split(" ")
      .filter((w) => /[A-Za-z0-9]/.test(w[0]))
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("");
  }

  function gradientFor(id) {
    return GRADIENTS[id % GRADIENTS.length];
  }

  let toastTimer = null;
  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.toast.classList.remove("is-visible");
    }, 2200);
  }

  function animateCount(target, endValue, suffix) {
    const duration = 900;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(endValue * eased);
      target.textContent = current.toLocaleString() + (suffix || "");
      if (progress < 1) window.requestAnimationFrame(tick);
    }
    window.requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------
   * Theme
   * ---------------------------------------------------------------- */

  function initTheme() {
    const stored = loadTheme();
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = stored || (prefersDark ? "dark" : "light");
    applyTheme(theme);
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    saveTheme(theme);
  }

  el.themeToggle.addEventListener("click", () => {
    const isDark =
      document.documentElement.getAttribute("data-theme") === "dark";
    applyTheme(isDark ? "light" : "dark");
  });

  /* ------------------------------------------------------------------
   * Mobile nav
   * ---------------------------------------------------------------- */

  el.menuToggle.addEventListener("click", () => {
    const isOpen = el.mobileNav.classList.toggle("is-open");
    el.menuToggle.classList.toggle("is-active", isOpen);
    el.menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  el.mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      el.mobileNav.classList.remove("is-open");
      el.menuToggle.classList.remove("is-active");
      el.menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll("[data-scroll]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.querySelector(btn.getAttribute("data-scroll"));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* ------------------------------------------------------------------
   * Render: categories
   * ---------------------------------------------------------------- */

  function renderCategoryGrid() {
    el.categoryGrid.innerHTML = CATEGORIES.map((cat) => {
      const count = COURSES.filter((c) => c.category === cat.id).length;
      return `
        <button type="button" class="category-card" data-category="${cat.id}">
          <span class="category-icon">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">${CATEGORY_ICONS[cat.icon]}</svg>
          </span>
          <h3>${cat.name}</h3>
          <span>${count} course${count === 1 ? "" : "s"}</span>
        </button>
      `;
    }).join("");

    el.categoryGrid.querySelectorAll(".category-card").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.getAttribute("data-category");
        state.category = state.category === id ? null : id;
        state.visibleCount = PAGE_SIZE;
        syncFilterUI();
        renderResults();
        document
          .getElementById("browse")
          .scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* ------------------------------------------------------------------
   * Render: filter chip lists
   * ---------------------------------------------------------------- */

  function renderFilterChips() {
    el.categoryFilterList.innerHTML = CATEGORIES.map(
      (cat) =>
        `<button type="button" class="filter-chip" data-filter="category" data-value="${cat.id}">${cat.name}</button>`,
    ).join("");

    const levels = ["Beginner", "Intermediate", "Advanced"];
    el.levelFilterList.innerHTML = levels
      .map(
        (lvl) =>
          `<button type="button" class="filter-chip" data-filter="level" data-value="${lvl}">${lvl}</button>`,
      )
      .join("");

    const prices = [
      { value: "free", label: "Free" },
      { value: "paid", label: "Paid" },
    ];
    el.priceFilterList.innerHTML = prices
      .map(
        (p) =>
          `<button type="button" class="filter-chip" data-filter="price" data-value="${p.value}">${p.label}</button>`,
      )
      .join("");

    document.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const filter = chip.getAttribute("data-filter");
        const value = chip.getAttribute("data-value");
        if (filter === "category") {
          state.category = state.category === value ? null : value;
        } else if (filter === "level") {
          state.level = state.level === value ? null : value;
        } else if (filter === "price") {
          state.price = state.price === value ? null : value;
        }
        state.visibleCount = PAGE_SIZE;
        syncFilterUI();
        renderResults();
      });
    });
  }

  function syncFilterUI() {
    document
      .querySelectorAll('.filter-chip[data-filter="category"]')
      .forEach((chip) => {
        chip.classList.toggle(
          "is-active",
          chip.getAttribute("data-value") === state.category,
        );
      });
    document
      .querySelectorAll('.filter-chip[data-filter="level"]')
      .forEach((chip) => {
        chip.classList.toggle(
          "is-active",
          chip.getAttribute("data-value") === state.level,
        );
      });
    document
      .querySelectorAll('.filter-chip[data-filter="price"]')
      .forEach((chip) => {
        chip.classList.toggle(
          "is-active",
          chip.getAttribute("data-value") === state.price,
        );
      });
    document.querySelectorAll(".category-card").forEach((card) => {
      card.classList.toggle(
        "is-active",
        card.getAttribute("data-category") === state.category,
      );
    });
    renderActiveFilterPills();
  }

  function renderActiveFilterPills() {
    const pills = [];
    if (state.query) pills.push({ key: "query", label: `“${state.query}”` });
    if (state.category)
      pills.push({ key: "category", label: CATEGORY_LOOKUP[state.category] });
    if (state.level) pills.push({ key: "level", label: state.level });
    if (state.price)
      pills.push({
        key: "price",
        label: state.price === "free" ? "Free" : "Paid",
      });
    if (state.minRating > 0)
      pills.push({
        key: "minRating",
        label: `${state.minRating.toFixed(1)}+ rating`,
      });

    if (!pills.length) {
      el.activeFilters.innerHTML = "";
      return;
    }

    el.activeFilters.innerHTML = pills
      .map(
        (p) =>
          `<span class="active-filter-pill" data-key="${p.key}">${p.label}<button type="button" aria-label="Remove filter">&times;</button></span>`,
      )
      .join("");

    el.activeFilters
      .querySelectorAll(".active-filter-pill button")
      .forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.parentElement.getAttribute("data-key");
          if (key === "query") {
            state.query = "";
            el.heroSearchInput.value = "";
          } else if (key === "minRating") {
            state.minRating = 0;
            el.ratingRange.value = "0";
            el.ratingValue.textContent = "Any rating";
          } else {
            state[key] = null;
          }
          state.visibleCount = PAGE_SIZE;
          syncFilterUI();
          renderResults();
        });
      });
  }

  /* ------------------------------------------------------------------
   * Filtering / sorting
   * ---------------------------------------------------------------- */

  function getFilteredCourses() {
    const q = state.query.trim().toLowerCase();

    let list = COURSES.filter((course) => {
      if (q) {
        const haystack = (
          course.title +
          " " +
          course.instructor +
          " " +
          course.tags.join(" ")
        ).toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (state.category && course.category !== state.category) return false;
      if (state.level && course.level !== state.level) return false;
      if (state.price === "free" && course.price !== 0) return false;
      if (state.price === "paid" && course.price === 0) return false;
      if (course.rating < state.minRating) return false;
      return true;
    });

    switch (state.sort) {
      case "rating-desc":
        list = list.slice().sort((a, b) => b.rating - a.rating);
        break;
      case "students-desc":
        list = list.slice().sort((a, b) => b.students - a.students);
        break;
      case "price-asc":
        list = list.slice().sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = list.slice().sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list = list.slice().sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      default:
        break;
    }

    return list;
  }

  /* ------------------------------------------------------------------
   * Render: course cards
   * ---------------------------------------------------------------- */

  function courseCardHTML(course) {
    const isFav = state.favorites.has(course.id);
    const priceHTML =
      course.price === 0
        ? `<span class="course-price is-free">Free</span>`
        : `${course.oldPrice ? `<span class="course-price-old">$${course.oldPrice.toFixed(2)}</span>` : ""}<span class="course-price">${formatPrice(course.price)}</span>`;

    return `
      <article class="course-card" data-id="${course.id}" style="animation-delay:${Math.min((course.id % PAGE_SIZE) * 40, 320)}ms">
        <div class="course-thumb" style="background:${gradientFor(course.id)}">
          <span class="level-badge">${course.level}</span>
          <button type="button" class="bookmark-btn ${isFav ? "is-active" : ""}" data-id="${course.id}" aria-label="${isFav ? "Remove from saved" : "Save course"}" aria-pressed="${isFav}">
            <svg viewBox="0 0 24 24" width="16" height="16"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/></svg>
          </button>
          <span style="position:relative;z-index:1">${initials(course.title)}</span>
        </div>
        <div class="course-body">
          <span class="course-category">${CATEGORY_LOOKUP[course.category]}</span>
          <h3 class="course-title">${course.title}</h3>
          <p class="course-instructor">By ${course.instructor}</p>
          <div class="course-meta">
            <span class="course-rating">
              <svg viewBox="0 0 24 24" width="14" height="14"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8l-6.2 3.3 1.2-6.9-5-4.9 6.9-1L12 2Z"/></svg>
              ${course.rating.toFixed(1)}
            </span>
            <span>${formatStudents(course.students)} students</span>
          </div>
          <div class="course-footer">
            <div>${priceHTML}</div>
            <button type="button" class="view-btn-sm" data-id="${course.id}">View course</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderResults() {
    const filtered = getFilteredCourses();
    const visible = filtered.slice(0, state.visibleCount);

    el.resultsCount.textContent = filtered.length
      ? `${filtered.length} course${filtered.length === 1 ? "" : "s"} found`
      : "No courses found";

    el.emptyState.hidden = filtered.length !== 0;
    el.courseGrid.hidden = filtered.length === 0;
    el.loadMoreBtn.style.display =
      state.visibleCount < filtered.length ? "inline-flex" : "none";

    el.courseGrid.innerHTML = visible.map(courseCardHTML).join("");

    el.courseGrid.querySelectorAll(".bookmark-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = Number(btn.getAttribute("data-id"));
        toggleFavorite(id, btn);
      });
    });

    el.courseGrid.querySelectorAll(".view-btn-sm").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.getAttribute("data-id"));
        const course = COURSES.find((c) => c.id === id);
        if (course) {
          localStorage.setItem("cfh_selected_course", JSON.stringify(course));
          window.location.href = "course.html";
        }
      });
    });
  }

  function toggleFavorite(id, btn) {
    const course = COURSES.find((c) => c.id === id);
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      showToast("Removed from saved courses");
    } else {
      state.favorites.add(id);
      showToast("Saved to your list");
    }
    saveFavorites();
    if (btn) {
      btn.classList.toggle("is-active", state.favorites.has(id));
      btn.setAttribute("aria-pressed", String(state.favorites.has(id)));
      btn.setAttribute(
        "aria-label",
        state.favorites.has(id) ? "Remove from saved" : "Save course",
      );
    }
  }

  /* ------------------------------------------------------------------
   * Search
   * ---------------------------------------------------------------- */

  el.heroSearchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    state.query = el.heroSearchInput.value;
    state.visibleCount = PAGE_SIZE;
    syncFilterUI();
    renderResults();
    document.getElementById("browse").scrollIntoView({ behavior: "smooth" });
  });

  let searchDebounce = null;
  el.heroSearchInput.addEventListener("input", () => {
    window.clearTimeout(searchDebounce);
    searchDebounce = window.setTimeout(() => {
      state.query = el.heroSearchInput.value;
      state.visibleCount = PAGE_SIZE;
      syncFilterUI();
      renderResults();
    }, 220);
  });

  document.querySelectorAll(".tag-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const tag = chip.getAttribute("data-tag");
      el.heroSearchInput.value = tag;
      state.query = tag;
      state.visibleCount = PAGE_SIZE;
      syncFilterUI();
      renderResults();
      document.getElementById("browse").scrollIntoView({ behavior: "smooth" });
    });
  });

  /* ------------------------------------------------------------------
   * Rating slider
   * ---------------------------------------------------------------- */

  el.ratingRange.addEventListener("input", () => {
    const value = Number(el.ratingRange.value);
    state.minRating = value;
    el.ratingValue.textContent =
      value === 0 ? "Any rating" : `${value.toFixed(1)}+ stars`;
    state.visibleCount = PAGE_SIZE;
    renderActiveFilterPills();
    renderResults();
  });

  /* ------------------------------------------------------------------
   * Sort + view toggle
   * ---------------------------------------------------------------- */

  el.sortSelect.addEventListener("change", () => {
    state.sort = el.sortSelect.value;
    renderResults();
  });

  el.gridViewBtn.addEventListener("click", () => setView("grid"));
  el.listViewBtn.addEventListener("click", () => setView("list"));

  function setView(view) {
    state.view = view;
    el.courseGrid.classList.toggle("is-list", view === "list");
    el.gridViewBtn.classList.toggle("is-active", view === "grid");
    el.gridViewBtn.setAttribute("aria-pressed", String(view === "grid"));
    el.listViewBtn.classList.toggle("is-active", view === "list");
    el.listViewBtn.setAttribute("aria-pressed", String(view === "list"));
  }

  /* ------------------------------------------------------------------
   * Reset
   * ---------------------------------------------------------------- */

  function resetFilters() {
    state.query = "";
    state.category = null;
    state.level = null;
    state.price = null;
    state.minRating = 0;
    state.visibleCount = PAGE_SIZE;
    el.heroSearchInput.value = "";
    el.ratingRange.value = "0";
    el.ratingValue.textContent = "Any rating";
    syncFilterUI();
    renderResults();
  }

  el.resetFilters.addEventListener("click", resetFilters);
  el.emptyStateReset.addEventListener("click", resetFilters);

  /* ------------------------------------------------------------------
   * Load more
   * ---------------------------------------------------------------- */

  el.loadMoreBtn.addEventListener("click", () => {
    state.visibleCount += PAGE_SIZE;
    renderResults();
  });

  /* ------------------------------------------------------------------
   * FAQ accordion
   * ---------------------------------------------------------------- */

  el.faqAccordion.querySelectorAll(".accordion-item").forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    const panel = item.querySelector(".accordion-panel");

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");

      el.faqAccordion.querySelectorAll(".accordion-item").forEach((other) => {
        other.classList.remove("is-open");
        other
          .querySelector(".accordion-trigger")
          .setAttribute("aria-expanded", "false");
        other.querySelector(".accordion-panel").style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  /* ------------------------------------------------------------------
   * Newsletter
   * ---------------------------------------------------------------- */

  el.newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = el.newsletterForm.querySelector('input[type="email"]');
    if (input && input.value) {
      el.newsletterMessage.textContent = `Thanks! We'll send updates to ${input.value}.`;
      input.value = "";
      showToast("Subscribed successfully");
    }
  });

  /* ------------------------------------------------------------------
   * Back to top
   * ---------------------------------------------------------------- */

  window.addEventListener("scroll", () => {
    el.backToTop.classList.toggle("is-visible", window.scrollY > 500);
  });

  el.backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ------------------------------------------------------------------
   * Init
   * ---------------------------------------------------------------- */

  function init() {
    initTheme();
    el.footerYear.textContent = String(new Date().getFullYear());

    renderCategoryGrid();
    renderFilterChips();
    syncFilterUI();
    renderResults();

    const categoryCount = CATEGORIES.length;
    const instructorCount = new Set(COURSES.map((c) => c.instructor)).size;
    animateCount(el.statCourses, COURSES.length);
    animateCount(el.statCategories, categoryCount);
    animateCount(el.statInstructors, instructorCount);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

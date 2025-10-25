// script.js
// Theme toggle + fade-in animations for product gallery

(function () {
  const root = document.documentElement;
  const toggleInput = document.getElementById("theme-toggle-input");
  const themeLabel = document.getElementById("theme-label");
  const YEAR = document.getElementById("year");

  // set year in footer
  if (YEAR) YEAR.textContent = new Date().getFullYear();

  // --- Theme handling ---
  const THEME_KEY = "site-theme"; // 'light' | 'dark' | null(for system)'
  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      toggleInput.checked = true;
      themeLabel.textContent = "Dark";
      toggleInput.setAttribute("aria-pressed", "true");
    } else if (theme === "light") {
      root.setAttribute("data-theme", "light");
      toggleInput.checked = false;
      themeLabel.textContent = "Light";
      toggleInput.setAttribute("aria-pressed", "false");
    } else {
      // follow system preference
      root.removeAttribute("data-theme");
      const prefersDark =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;
      toggleInput.checked = prefersDark;
      themeLabel.textContent = prefersDark ? "Dark" : "Light";
      toggleInput.setAttribute("aria-pressed", prefersDark ? "true" : "false");
    }
  }

  function loadTheme() {
    try {
      const stored = localStorage.getItem(THEME_KEY);
      applyTheme(stored);
    } catch (e) {
      applyTheme(null);
    }
  }

  function saveTheme(theme) {
    try {
      if (theme === null) localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      // ignore storage errors
    }
  }

  // Toggle handler
  toggleInput.addEventListener("change", () => {
    const isDark = toggleInput.checked;
    applyTheme(isDark ? "dark" : "light");
    saveTheme(isDark ? "dark" : "light");
  });

  // allow toggling with keyboard on the label
  document.querySelectorAll(".theme-toggle").forEach((el) => {
    el.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        toggleInput.checked = !toggleInput.checked;
        toggleInput.dispatchEvent(new Event("change"));
      }
    });
  });

  // initialize
  loadTheme();

  // If user hasn't explicitly chosen a theme, update label when system preference changes
  try {
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", (e) => {
        const stored = localStorage.getItem(THEME_KEY);
        if (!stored) {
          applyTheme(null);
        }
      });
  } catch (e) {
    // ignore old browsers
  }

  // --- Fade-in animation using IntersectionObserver ---
  const cards = document.querySelectorAll(".card");

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target); // animate once
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    cards.forEach((card) => io.observe(card));
  } else {
    // fallback: reveal all
    cards.forEach((c) => c.classList.add("in-view"));
  }

  // Accessibility: allow Enter on card to activate primary button
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") {
        const btn = card.querySelector(".btn-primary");
        if (btn) btn.click();
      }
    });
  });

  // demo 'Buy' buttons (replace with real logic)
  document.querySelectorAll(".btn-primary").forEach((btn) => {
    btn.addEventListener("click", (ev) => {
      const card = btn.closest(".card");
      const title = card
        ? card.querySelector(".card-title").textContent
        : "product";
      alert(`Added "${title}" to cart — demo action.`);
    });
  });
})();

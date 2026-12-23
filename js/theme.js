(() => {
  const themeButton = document.querySelector(".theme-toggle");
  const themeStorageKey = "portfolio-theme";
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  let savedTheme = null;
  let hasUserChangedTheme = false;

  try {
    const storedValue = window.localStorage.getItem(themeStorageKey);
    if (storedValue === "light" || storedValue === "dark") savedTheme = storedValue;
  } catch (error) {
    // Private browsing or browser policy can block storage; in-memory theme still works.
  }

  let currentTheme = savedTheme || (systemTheme.matches ? "dark" : "light");

  const renderTheme = (theme) => {
    currentTheme = theme;
    const isDark = theme === "dark";
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle("dark-mode", isDark);

    if (!themeButton) return;

    themeButton.setAttribute("aria-pressed", String(isDark));
    themeButton.setAttribute("aria-label", isDark ? "라이트 모드로 전환" : "다크 모드로 전환");
    themeButton.title = isDark ? "라이트 모드로 전환" : "다크 모드로 전환";
    themeButton.querySelector("span").textContent = isDark ? "☀" : "◐";
  };

  renderTheme(currentTheme);

  themeButton?.addEventListener("click", () => {
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    hasUserChangedTheme = true;
    renderTheme(nextTheme);

    try {
      window.localStorage.setItem(themeStorageKey, nextTheme);
      savedTheme = nextTheme;
    } catch (error) {
      // Theme changes remain active for this page even if they cannot be saved.
    }
  });

  systemTheme.addEventListener("change", (event) => {
    if (!savedTheme && !hasUserChangedTheme) renderTheme(event.matches ? "dark" : "light");
  });
})();

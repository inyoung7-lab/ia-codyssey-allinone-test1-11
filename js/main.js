(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".site-nav");
  const siteHeader = document.querySelector(".site-header");
  const backToTopButton = document.querySelector(".back-to-top");
  const { matches: prefersReducedMotion } = window.matchMedia("(prefers-reduced-motion: reduce)");
  const desktopViewport = window.matchMedia("(min-width: 768px)");

  const setMenuOpen = (isOpen) => {
    if (!menuButton || !siteNav) return;

    siteNav.classList.toggle("active", isOpen);
    menuButton.classList.toggle("active", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
    menuButton.title = isOpen ? "메뉴 닫기" : "메뉴 열기";
    menuButton.querySelector("span").textContent = isOpen ? "×" : "☰";
  };

  if (menuButton && siteNav) {
    menuButton.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("active");
      menuButton.classList.toggle("active", isOpen);
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
      menuButton.title = isOpen ? "메뉴 닫기" : "메뉴 열기";
      menuButton.querySelector("span").textContent = isOpen ? "×" : "☰";
    });

    siteNav.querySelectorAll("a[href^='#']").forEach((link) => {
      link.addEventListener("click", () => {
        if (!desktopViewport.matches) setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && siteNav.classList.contains("active")) {
        setMenuOpen(false);
        menuButton.focus();
      }
    });

    desktopViewport.addEventListener("change", (event) => {
      if (event.matches) setMenuOpen(false);
    });
  }

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (!link) return;

    const targetId = decodeURIComponent(link.getAttribute("href").slice(1));
    const targetSection = document.getElementById(targetId);
    if (!targetSection) return;

    event.preventDefault();
    targetSection.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start"
    });

    if (siteNav && siteNav.contains(link) && !desktopViewport.matches) {
      setMenuOpen(false);
    }
  });

  const updateScrollUI = () => {
    const currentScrollY = window.scrollY;

    if (siteHeader) siteHeader.classList.toggle("is-scrolled", currentScrollY >= 60);
    if (backToTopButton) backToTopButton.hidden = currentScrollY < 300;
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  backToTopButton?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  });

  const revealTargets = document.querySelectorAll(
    ".section-heading, .about-intro, .info-card, .skill-card, .project-state, .contact-copy, .contact-form-wrap"
  );

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    try {
      const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });

      revealTargets.forEach((target) => {
        target.classList.add("reveal-on-scroll");
        observer.observe(target);
      });
      document.documentElement.classList.add("reveal-enabled");
    } catch (error) {
      revealTargets.forEach((target) => {
        target.classList.remove("reveal-on-scroll", "is-visible");
      });
    }
  }

  const typingText = document.querySelector(".typing-text");
  if (typingText && !prefersReducedMotion) {
    const fullText = typingText.textContent.trim();
    let characterIndex = 0;
    typingText.textContent = "";

    const typeNextCharacter = () => {
      typingText.textContent = fullText.slice(0, characterIndex + 1);
      characterIndex += 1;

      if (characterIndex < fullText.length) {
        window.setTimeout(typeNextCharacter, 55);
      }
    };

    window.setTimeout(typeNextCharacter, 250);
  }

  // 메뉴 동작 설정을 모두 마친 뒤에만 모바일에서 닫힌 메뉴 스타일을 사용합니다.
  if (menuButton && siteNav) document.body.classList.add("menu-enhanced");
})();

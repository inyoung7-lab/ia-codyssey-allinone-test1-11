(() => {
  const projectStatus = document.querySelector("#project-status");
  const projectGrid = document.querySelector("#project-grid");
  const projectFilters = document.querySelector("#project-filters");
  const retryButton = document.querySelector("#project-retry");
  const githubApiUrl = "https://api.github.com/users/inyoung7-lab/repos";
  const pageSize = 100;
  const maximumPages = 10;

  if (!projectStatus || !projectGrid || !projectFilters || !retryButton) return;

  const projectsState = {
    status: "loading",
    repositories: [],
    activeLanguage: "All",
    message: ""
  };

  let currentRequest = null;
  let requestNumber = 0;

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/gu, (character) => {
    const replacements = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
    return replacements[character];
  });

  const getSafeRepositoryUrl = (value) => {
    try {
      const url = new URL(value);
      const validPath = /^\/[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+\/?$/u.test(url.pathname);
      if (url.protocol !== "https:" || url.hostname !== "github.com" || url.port || !validPath) return "";
      return url.href;
    } catch (error) {
      return "";
    }
  };

  const getLanguages = () => {
    const { repositories } = projectsState;
    const languages = repositories
      .map(({ language }) => language)
      .filter((language) => typeof language === "string" && language.trim() !== "");

    const uniqueLanguages = [...new Set(languages)].filter((language) => language !== "All");
    return ["All", ...uniqueLanguages];
  };

  const renderFilters = () => {
    const languages = getLanguages();
    projectFilters.hidden = projectsState.status !== "success";
    projectFilters.innerHTML = languages.map((language) => {
      const isSelected = projectsState.activeLanguage === language;
      return `<button class="filter-chip${isSelected ? " is-selected" : ""}" type="button" data-language="${escapeHtml(language)}" aria-pressed="${isSelected}">${escapeHtml(language)}</button>`;
    }).join("");

    projectFilters.querySelectorAll("button[data-language]").forEach((button) => {
      button.addEventListener("click", () => {
        projectsState.activeLanguage = button.dataset.language || "All";
        renderProjects();
      });
    });
  };

  const renderRepositoryCard = (repository) => {
    const {
      name,
      description,
      language,
      stargazers_count: stars,
      html_url: repositoryUrl
    } = repository;
    const safeUrl = getSafeRepositoryUrl(repositoryUrl);
    const safeName = escapeHtml(name || "이름 없는 저장소");
    const safeDescription = escapeHtml(description || "GitHub 저장소에 아직 설명이 없습니다.");
    const safeLanguage = escapeHtml(language || "언어 정보 없음");
    const starCount = Number.isFinite(Number(stars)) ? Number(stars).toLocaleString("ko-KR") : "0";
    const repositoryLink = safeUrl
      ? `<a class="project-card-link" href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${safeName} 저장소를 새 탭에서 열기">저장소 보기 <span aria-hidden="true">↗</span></a>`
      : "<span class=\"project-card-unavailable\">저장소 링크를 확인할 수 없습니다.</span>";

    return `
      <article class="project-card">
        <div class="project-card-topline">
          <span class="project-language">${safeLanguage}</span>
          <span class="project-stars" aria-label="별표 ${escapeHtml(starCount)}개">★ ${escapeHtml(starCount)}</span>
        </div>
        <h3>${safeName}</h3>
        <p class="project-description">${safeDescription}</p>
        ${repositoryLink}
      </article>
    `;
  };

  const renderProjects = () => {
    const { status, repositories, activeLanguage, message } = projectsState;
    projectGrid.setAttribute("aria-busy", String(status === "loading"));
    projectStatus.classList.remove("is-loading", "is-error", "is-success", "is-empty", "is-info");
    retryButton.hidden = status !== "error";
    projectGrid.innerHTML = "";

    if (status === "loading") {
      projectStatus.classList.add("is-loading");
      projectStatus.textContent = "GitHub 공개 저장소를 불러오고 있습니다.";
      projectFilters.hidden = true;
      return;
    }

    if (status === "error") {
      projectStatus.classList.add("is-error");
      projectStatus.textContent = message;
      projectFilters.hidden = true;
      return;
    }

    if (status === "empty") {
      projectStatus.classList.add("is-empty");
      projectStatus.textContent = "표시할 공개 저장소가 없습니다.";
      projectFilters.hidden = true;
      return;
    }

    const visibleRepositories = activeLanguage === "All"
      ? repositories
      : repositories.filter(({ language }) => language === activeLanguage);

    renderFilters();

    if (visibleRepositories.length === 0) {
      projectStatus.classList.add("is-info");
      projectStatus.textContent = `언어가 ${activeLanguage}인 저장소가 없습니다.`;
      return;
    }

    projectStatus.classList.add("is-success");
    projectStatus.textContent = message || `${visibleRepositories.length}개의 공개 저장소를 표시하고 있습니다.`;
    projectGrid.innerHTML = visibleRepositories.map(renderRepositoryCard).join("");
  };

  const getApiErrorMessage = (statusCode) => {
    if (statusCode === 403 || statusCode === 429) {
      return "GitHub API 요청 제한에 도달했습니다. 잠시 기다린 뒤 다시 시도해 주세요.";
    }
    if (statusCode === 404) return "GitHub 사용자를 찾을 수 없습니다. 사용자명을 확인해 주세요.";
    return `GitHub 저장소 요청에 실패했습니다. (HTTP ${statusCode})`;
  };

  const fetchRepositories = async (signal) => {
    const repositories = [];
    let currentPage = 1;

    while (currentPage <= maximumPages) {
      const requestUrl = `${githubApiUrl}?per_page=${pageSize}&page=${currentPage}&sort=updated`;
      const response = await fetch(requestUrl, {
        headers: { Accept: "application/vnd.github+json" },
        signal
      });

      if (!response.ok) {
        const apiError = new Error(getApiErrorMessage(response.status));
        apiError.status = response.status;
        throw apiError;
      }

      let pageRepositories;
      try {
        pageRepositories = await response.json();
      } catch (error) {
        const invalidJsonError = new Error("GitHub API 응답을 읽지 못했습니다. 잠시 후 다시 시도해 주세요.");
        invalidJsonError.kind = "invalid-response";
        throw invalidJsonError;
      }

      if (!Array.isArray(pageRepositories)) {
        const invalidShapeError = new Error("GitHub API 응답 형식이 예상과 다릅니다.");
        invalidShapeError.kind = "invalid-response";
        throw invalidShapeError;
      }

      repositories.push(...pageRepositories);
      if (pageRepositories.length < pageSize) {
        return { repositories, wasLimited: false };
      }
      currentPage += 1;
    }

    return { repositories, wasLimited: true };
  };

  const loadRepositories = async () => {
    requestNumber += 1;
    const thisRequestNumber = requestNumber;

    currentRequest?.abort();
    currentRequest = new AbortController();
    projectsState.status = "loading";
    projectsState.message = "";
    renderProjects();

    try {
      const { repositories, wasLimited } = await fetchRepositories(currentRequest.signal);
      if (thisRequestNumber !== requestNumber) return;

      projectsState.repositories = repositories;
      projectsState.activeLanguage = "All";
      projectsState.message = wasLimited
        ? `최대 ${maximumPages * pageSize}개까지 표시하고 있습니다.`
        : "";
      projectsState.status = repositories.length > 0 ? "success" : "empty";
    } catch (error) {
      if (error.name === "AbortError" || thisRequestNumber !== requestNumber) return;
      projectsState.repositories = [];
      projectsState.status = "error";
      if (error.status) {
        projectsState.message = error.message;
      } else if (error.kind === "invalid-response") {
        projectsState.message = error.message;
      } else {
        projectsState.message = "네트워크 오류로 저장소를 불러오지 못했습니다. 연결을 확인한 뒤 다시 시도해 주세요.";
      }
    }

    renderProjects();
    currentRequest = null;
  };

  retryButton.addEventListener("click", loadRepositories);
  loadRepositories();
})();

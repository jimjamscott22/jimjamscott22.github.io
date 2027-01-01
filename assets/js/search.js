// assets/js/search.js
// Client-side search for blog posts and notes

(function () {
  const searchContainer = document.getElementById("search-container");
  if (!searchContainer) return;

  const searchInput = document.getElementById("search-input");
  const searchResults = document.getElementById("search-results");
  const searchCount = document.getElementById("search-count");
  const dataUrl =
    searchContainer.dataset.searchDataUrl || "/assets/data/search-data.json";

  // The tag filter and full post list step aside while results are showing
  const postBrowser = document.getElementById("post-browser");

  let searchIndex = [];

  function clearResults() {
    searchResults.innerHTML = "";
    if (searchCount) searchCount.textContent = "";
    if (postBrowser) postBrowser.hidden = false;
  }

  async function loadSearchIndex() {
    if (searchIndex.length > 0) return searchIndex;

    if (typeof window.searchData !== "undefined") {
      searchIndex = window.searchData;
      return searchIndex;
    }

    try {
      const response = await fetch(dataUrl, { credentials: "same-origin" });
      if (!response.ok) {
        throw new Error(`Search data request failed: ${response.status}`);
      }
      const data = await response.json();
      searchIndex = Array.isArray(data) ? data : [];
      return searchIndex;
    } catch (error) {
      console.warn("Unable to load search data", error);
      if (searchCount) {
        searchCount.textContent = "Search index unavailable";
      }
      return [];
    }
  }

  let searchIndexPromise = null;

  function normalizeText(text) {
    if (typeof text !== "string") return "";
    return text.toLowerCase().trim();
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function highlightText(text, query) {
    if (!query) return escapeHtml(text);
    const escapedQuery = escapeRegex(query);
    const regex = new RegExp(`(${escapedQuery})`, "gi");
    const escapedText = escapeHtml(text);
    return escapedText.replace(regex, "<mark>$1</mark>");
  }

  async function performSearch(query) {
    const normalizedQuery = normalizeText(query);

    if (!normalizedQuery || normalizedQuery.length < 2) {
      clearResults();
      return;
    }

    if (!searchIndexPromise) {
      searchIndexPromise = loadSearchIndex();
    }
    const loader = window.TermLoader;
    const pending = loader && searchCount && searchIndex.length === 0
      ? loader.inline(searchCount, "indexing")
      : null;
    await searchIndexPromise;
    if (pending) pending.stop();

    // The box may have changed while the index loaded
    if (normalizeText(searchInput.value) !== normalizedQuery) return;

    if (searchIndex.length === 0) {
      searchIndexPromise = null;
      clearResults();
      if (searchCount) searchCount.textContent = "Search index unavailable";
      return;
    }

    const results = searchIndex.filter((item) => {
      const titleMatch = normalizeText(item.title).includes(normalizedQuery);
      const contentMatch = normalizeText(item.content).includes(normalizedQuery);
      const tagsMatch =
        item.tags &&
        item.tags.some((tag) =>
        normalizeText(tag).includes(normalizedQuery)
        );
      return titleMatch || contentMatch || tagsMatch;
    });

    displayResults(results, normalizedQuery);
  }

  function displayResults(results, query) {
    if (postBrowser) postBrowser.hidden = true;
    if (searchCount) {
      searchCount.textContent = results.length === 0
        ? "No results found"
        : `${results.length} result${results.length !== 1 ? 's' : ''} found`;
    }

    if (results.length === 0) {
      const emptyDiv = document.createElement("div");
      emptyDiv.className = "search-empty";

      const p1 = document.createElement("p");
      p1.innerHTML = 'No matches for "<strong></strong>"';
      p1.querySelector("strong").textContent = query;

      const p2 = document.createElement("p");
      p2.className = "search-hint";
      p2.textContent = "Try different keywords or check your spelling.";

      emptyDiv.appendChild(p1);
      emptyDiv.appendChild(p2);
      searchResults.innerHTML = "";
      searchResults.appendChild(emptyDiv);
      return;
    }

    searchResults.innerHTML = "";

    results.forEach((item) => {
      // Truncate at word boundary for better readability
      let excerpt = item.content.substring(0, 200);
      const lastSpace = excerpt.lastIndexOf(" ");
      if (lastSpace > 150) {
        excerpt = excerpt.substring(0, lastSpace);
      }
      excerpt += "...";
      const highlightedTitle = highlightText(item.title, query);
      const highlightedExcerpt = highlightText(excerpt, query);

      const article = document.createElement("article");
      article.className = "row row--post search-result-item";

      const date = document.createElement("span");
      date.className = "meta";
      date.textContent = item.date;

      const main = document.createElement("div");
      main.className = "row-main";

      const h3 = document.createElement("h3");
      const link = document.createElement("a");
      link.className = "title-link";
      link.href = item.url;
      link.innerHTML = highlightedTitle;
      h3.appendChild(link);

      const excerptP = document.createElement("p");
      excerptP.innerHTML = highlightedExcerpt;

      main.appendChild(h3);
      main.appendChild(excerptP);

      if (item.tags && item.tags.length > 0) {
        const tagsDiv = document.createElement("div");
        tagsDiv.className = "card-meta";
        item.tags.forEach((tag) => {
          const tagSpan = document.createElement("span");
          tagSpan.className = "badge tag";
          tagSpan.textContent = tag;
          tagsDiv.appendChild(tagSpan);
        });
        main.appendChild(tagsDiv);
      }

      article.appendChild(date);
      article.appendChild(main);

      searchResults.appendChild(article);
    });
  }

  // Debounce search to avoid too many searches while typing
  let searchTimeout;
  function debouncedSearch(query) {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      performSearch(query).catch(() => {
        if (searchCount) searchCount.textContent = "Search unavailable";
      });
    }, 300);
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      debouncedSearch(e.target.value);
    });

    // Clear search on Escape key
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        clearTimeout(searchTimeout);
        searchInput.value = "";
        clearResults();
      }
    });
  }
})();

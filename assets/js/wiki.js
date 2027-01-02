document.addEventListener('DOMContentLoaded', function() {
  const STORAGE_KEY = 'jamielab-wiki-filters-v1';
  const searchInput = document.getElementById('wiki-search');
  const wikiGrid = document.getElementById('wiki-grid');
  const wikiCards = wikiGrid ? wikiGrid.querySelectorAll('.wiki-card') : [];
  const countDisplay = document.getElementById('wiki-count');
  const filterButtons = document.querySelectorAll('.wiki-filter-btn');
  const wikiDataUrl = wikiGrid?.dataset.wikiDataUrl || '/assets/data/wiki-data.json';

  if (!wikiGrid || wikiCards.length === 0) {
    return; // Exit if not on wiki page
  }

  let activeCategory = 'all';
  let activeType = 'all';
  let searchTerm = '';
  let wikiDataMap = null;
  let wikiDataLoadPromise = null;

  function normalizePath(url) {
    try {
      return new URL(url, window.location.origin).pathname.replace(/\/$/, '');
    } catch (e) {
      return '';
    }
  }

  function loadWikiData() {
    if (wikiDataMap) {
      return Promise.resolve(wikiDataMap);
    }

    if (wikiDataLoadPromise) {
      return wikiDataLoadPromise;
    }

    wikiDataLoadPromise = fetch(wikiDataUrl, { credentials: 'same-origin' })
      .then(response => {
        if (!response.ok) {
          throw new Error(`Wiki data request failed: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        const map = new Map();
        if (Array.isArray(data)) {
          data.forEach(item => {
            const key = normalizePath(item.url);
            if (key) map.set(key, item);
          });
        }
        wikiDataMap = map;
        return wikiDataMap;
      })
      .catch((error) => {
        console.warn('Unable to load wiki data', error);
        wikiDataMap = new Map();
        return wikiDataMap;
      });

    return wikiDataLoadPromise;
  }

  function getContentMatch(dataMap, cardUrl, term) {
    if (!term || !dataMap || dataMap.size === 0) return false;
    const key = normalizePath(cardUrl);
    const item = dataMap.get(key);
    const content = item?.content ? String(item.content).toLowerCase() : '';
    return content.includes(term);
  }

  // Load saved filters
  function loadFilters() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const filters = JSON.parse(saved);
        activeCategory = filters.category || 'all';
        activeType = filters.type || 'all';
      }
    } catch (e) {
      // Fail silently
    }
  }

  // Save filters
  function saveFilters() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        category: activeCategory,
        type: activeType
      }));
    } catch (e) {
      // Fail silently
    }
  }

  // Apply filters
  async function applyFilters() {
    let visibleCount = 0;
    let dataMap = null;
    const shouldSearchContent = searchTerm.length >= 2;
    if (shouldSearchContent) {
      dataMap = await loadWikiData();
    }

    for (const card of wikiCards) {
      const cardCategory = card.dataset.category;
      const cardType = card.dataset.type;
      const cardTitle = card.dataset.title;
      const cardTags = card.dataset.tags;
      const cardUrl = card.dataset.url || '';

      const categoryMatch = activeCategory === 'all' || cardCategory === activeCategory;
      const typeMatch = activeType === 'all' || cardType === activeType;
      let searchMatch = !searchTerm ||
        cardTitle.includes(searchTerm) ||
        cardTags.includes(searchTerm);

      if (!searchMatch && shouldSearchContent) {
        searchMatch = getContentMatch(dataMap, cardUrl, searchTerm);
      }

      if (categoryMatch && typeMatch && searchMatch) {
        card.classList.remove('hidden');
        visibleCount++;
      } else {
        card.classList.add('hidden');
      }
    }

    if (countDisplay) {
      countDisplay.textContent = `Showing ${visibleCount} of ${wikiCards.length} notes`;
    }
  }

  // Mark one button in a filter group as active. Returns false, changing nothing, if none matches.
  function press(group, value) {
    const buttons = Array.from(filterButtons).filter(b => b.dataset[group] !== undefined);
    if (!buttons.some(b => b.dataset[group] === value)) return false;
    buttons.forEach(b => {
      const on = b.dataset[group] === value;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    return true;
  }

  // Search functionality
  let searchTimeout;
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        searchTerm = this.value.toLowerCase().trim();
        applyFilters();
      }, 300);
    });
  }

  // Filter button clicks
  filterButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const category = this.dataset.category;
      const type = this.dataset.type;

      if (category !== undefined) {
        // Update category filter
        press('category', category);
        activeCategory = category;
      } else if (type !== undefined) {
        // Update type filter
        press('type', type);
        activeType = type;
      }

      saveFilters();
      applyFilters();
    });
  });

  // Initialize
  loadFilters();

  // Show the saved filters; a saved value whose button no longer exists falls back to "all"
  if (!press('category', activeCategory)) {
    activeCategory = 'all';
    press('category', activeCategory);
  }
  if (!press('type', activeType)) {
    activeType = 'all';
    press('type', activeType);
  }

  applyFilters();
});

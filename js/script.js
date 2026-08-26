const BASE_URL = 'https://newsapi.org/v2/top-headlines';
const DEFAULT_COUNTRY = 'us';

const tickerTrack = document.getElementById('ticker-track');
const statusBanner = document.getElementById('status-banner');
const featuredWrap = document.getElementById('featured-wrap');
const featuredStory = document.getElementById('featured-story');
const sideList = document.getElementById('side-list');
const storyGrid = document.getElementById('story-grid');
const emptyState = document.getElementById('empty-state');
const deskButtons = document.querySelectorAll('.desk-btn');
const liveClock = document.getElementById('live-clock');
const liveDate = document.getElementById('live-date');

let currentCategory = 'general';

document.addEventListener('DOMContentLoaded', () => {
    startClock();
    loadNews(currentCategory);
});

deskButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        deskButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.dataset.category;
        loadNews(currentCategory);
    });
});

// ---------------- Clock ----------------

function startClock() {
    updateClock();
    setInterval(updateClock, 1000);
}

function updateClock() {
    const now = new Date();
    liveClock.textContent = now.toLocaleTimeString('en-US', { hour12: false });
    liveDate.textContent = now.toLocaleDateString('en-US', {
        weekday: 'short', month: 'short', day: 'numeric', year: 'numeric'
    });
}

// ---------------- Fetch ----------------

async function loadNews(category) {
    hideStatus();
    setLoadingState();

    if (!NEWS_API_KEY || NEWS_API_KEY === 'YOUR_API_KEY_HERE') {
        showStatus('Add your free NewsAPI key to js/config.js to load live headlines. See the README for setup.');
        renderTicker([]);
        renderStories([]);
        return;
    }

    const url = `${BASE_URL}?country=${DEFAULT_COUNTRY}&category=${category}&pageSize=15&apiKey=${NEWS_API_KEY}`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        if (data.status !== 'ok') {
            throw new Error(data.message || 'The News API returned an error.');
        }

        const articles = (data.articles || []).filter(a => a.title && a.title !== '[Removed]');

        renderTicker(articles);
        renderStories(articles);
    } catch (err) {
        showStatus(`Could not load headlines: ${err.message}`);
        renderStories([]);
    }
}

// ---------------- Rendering ----------------

function renderTicker(articles) {
    if (!articles.length) {
        tickerTrack.innerHTML = '<span class="ticker-item">No headlines available right now.</span>';
        return;
    }

    const items = articles.slice(0, 10)
        .map(a => `<span class="ticker-item">${escapeHtml(a.title)}</span>`)
        .join('');

    // Duplicate the sequence so the CSS scroll loop is seamless
    tickerTrack.innerHTML = items + items;
}

function renderStories(articles) {
    featuredStory.innerHTML = '';
    sideList.innerHTML = '';
    storyGrid.innerHTML = '';

    if (!articles.length) {
        featuredWrap.hidden = true;
        emptyState.hidden = false;
        return;
    }

    emptyState.hidden = true;
    featuredWrap.hidden = false;

    const [lead, ...rest] = articles;
    const sideItems = rest.slice(0, 3);
    const gridItems = rest.slice(3, 9);

    featuredStory.appendChild(buildFeatured(lead));
    sideItems.forEach(a => sideList.appendChild(buildSideItem(a)));
    gridItems.forEach(a => storyGrid.appendChild(buildCard(a)));
}

function buildFeatured(article) {
    const el = document.createElement('div');
    el.tabIndex = 0;
    el.innerHTML = `
        <img class="story-img" src="${imgOrFallback(article.urlToImage)}" alt="" loading="lazy">
        <div class="story-body">
            <span class="category-tag">${currentCategory}</span>
            <h2>${escapeHtml(article.title)}</h2>
            <p class="story-desc">${escapeHtml(article.description || '')}</p>
            <p class="story-meta">${formatSource(article)}</p>
        </div>
    `;
    el.addEventListener('click', () => openArticle(article.url));
    return el;
}

function buildSideItem(article) {
    const el = document.createElement('div');
    el.className = 'side-item';
    el.tabIndex = 0;
    el.innerHTML = `
        <img src="${imgOrFallback(article.urlToImage)}" alt="" loading="lazy">
        <div>
            <h3>${escapeHtml(article.title)}</h3>
            <p class="story-meta">${formatSource(article)}</p>
        </div>
    `;
    el.addEventListener('click', () => openArticle(article.url));
    return el;
}

function buildCard(article) {
    const el = document.createElement('article');
    el.className = 'story-card';
    el.tabIndex = 0;
    el.innerHTML = `
        <img class="story-img" src="${imgOrFallback(article.urlToImage)}" alt="" loading="lazy">
        <span class="category-tag">${currentCategory}</span>
        <h3>${escapeHtml(article.title)}</h3>
        <p class="story-desc">${escapeHtml(truncate(article.description, 110))}</p>
        <p class="story-meta">${formatSource(article)}</p>
    `;
    el.addEventListener('click', () => openArticle(article.url));
    return el;
}

function setLoadingState() {
    tickerTrack.innerHTML = '<span class="ticker-item">Fetching the latest headlines…</span>';
}

// ---------------- Helpers ----------------

function openArticle(url) {
    if (url) window.open(url, '_blank', 'noopener');
}

function imgOrFallback(url) {
    return url || 'https://placehold.co/600x400/16181d/efeee9?text=No+Image';
}

function formatSource(article) {
    const source = article.source && article.source.name ? article.source.name : 'Unknown source';
    const date = article.publishedAt ? new Date(article.publishedAt).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric'
    }) : '';
    return `${source}${date ? ' · ' + date : ''}`;
}

function truncate(text, max) {
    if (!text) return '';
    return text.length > max ? text.slice(0, max).trim() + '…' : text;
}

function showStatus(message) {
    statusBanner.textContent = message;
    statusBanner.hidden = false;
}

function hideStatus() {
    statusBanner.hidden = true;
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
}

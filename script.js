(() => {
// YouTube Data API configuration
const API_KEY = window.CONFIG ? window.CONFIG.API_KEY : '';
const CHANNEL_ID = window.CONFIG ? window.CONFIG.CHANNEL_ID : 'UCnfSjNZZwVl4gs_ZVn9i1ug';

// Fallback data in case API Key is missing or quota exceeded
const fallbackVideos = [
    {
        id: 's5hO-cGsaAY',
        title: 'Keherwa Taal | Single, Double & Prakar | Tabla Practice',
        views: '34 views',
        viewCount: 34,
        likes: '5',
        timeAgo: '7 days ago',
        publishedAt: '2026-04-08T12:00:00Z'
    },
    {
        id: 'hDzKBE9dWsA',
        title: 'Basic Tabla Taals for Students | Keherwa, Dadra & Teentaal',
        views: '33 views',
        viewCount: 33,
        likes: '3',
        timeAgo: '7 days ago',
        publishedAt: '2026-04-07T12:00:00Z'
    },
    {
        id: 'YgO2LwVsn60',
        title: 'Taal Dadra on Tabla | Single, Double & Prakar Explained',
        views: '741 views',
        viewCount: 741,
        likes: '45',
        timeAgo: '2 weeks ago',
        publishedAt: '2026-03-30T12:00:00Z'
    },
    {
        id: '_Rlmz5v9bTc',
        title: 'The Tabla Loop | Classical Rhythm Session',
        views: '922 views',
        viewCount: 922,
        likes: '62',
        timeAgo: '3 weeks ago',
        publishedAt: '2026-03-22T12:00:00Z'
    },
    {
        id: '25FE1dSMxms',
        title: 'Taal Dadra (Single & Double) | Tabla Tutorial',
        views: '566 views',
        viewCount: 566,
        likes: '38',
        timeAgo: '1 month ago',
        publishedAt: '2026-03-10T12:00:00Z'
    }
];

const fallbackShorts = [
    {
        id: 'Pa3OabV5b6Q',
        title: 'Taal Dadra Single, Double & Prakar | Tabla Shorts',
        views: '73 views',
        viewCount: 73,
        likes: '8',
        timeAgo: '2 weeks ago'
    },
    {
        id: 's5hO-cGsaAY',
        title: 'Keherwa Taal Groove | Quick Tabla Rhythm',
        views: '120 views',
        viewCount: 120,
        likes: '14',
        timeAgo: '1 week ago'
    },
    {
        id: '_Rlmz5v9bTc',
        title: 'The Tabla Loop | Fast Bols Practice',
        views: '922 views',
        viewCount: 922,
        likes: '62',
        timeAgo: '3 weeks ago'
    },
    {
        id: 'YgO2LwVsn60',
        title: 'Dadra Rhythm Showcase on Dayan & Bayan',
        views: '741 views',
        viewCount: 741,
        likes: '45',
        timeAgo: '2 weeks ago'
    }
];

const videoGrid = document.getElementById('video-grid');
const topVideosGrid = document.getElementById('top-videos-grid');
const homeShortsGrid = document.getElementById('home-shorts-grid');
const uniqueShortsGrid = document.getElementById('unique-shorts-grid');

let allFetchedVideos = [];
let currentFilter = 'all';
let currentSearch = '';
let currentSort = 'latest';

// Utility to format numbers (e.g., 1200 -> 1.2K)
function formatNumber(num) {
    const n = Number(num) || 0;
    if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
    return n.toString();
}

// Utility to format relative time
function timeSince(dateString) {
    const date = new Date(dateString);
    const seconds = Math.floor((new Date() - date) / 1000);
    if (isNaN(seconds) || seconds < 0) return 'Recently';

    let interval = seconds / 31536000;
    if (interval >= 1) return Math.floor(interval) + (Math.floor(interval) === 1 ? ' year ago' : ' years ago');
    interval = seconds / 2592000;
    if (interval >= 1) return Math.floor(interval) + (Math.floor(interval) === 1 ? ' month ago' : ' months ago');
    interval = seconds / 86400;
    if (interval >= 1) return Math.floor(interval) + (Math.floor(interval) === 1 ? ' day ago' : ' days ago');
    return 'Recently';
}

// Helper to check if video is a short (<= 60 seconds)
function isShorts(durationIso) {
    if (!durationIso) return false;
    const match = durationIso.match(/PT(\d+H)?(\d+M)?(\d+S)?/);
    if (!match) return false;

    const hours = parseInt(match[1]) || 0;
    const minutes = parseInt(match[2]) || 0;
    const seconds = parseInt(match[3]) || 0;
    const totalSeconds = (hours * 3600) + (minutes * 60) + seconds;
    return totalSeconds > 0 && totalSeconds <= 60;
}

// Escape HTML to keep dynamic titles safe
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
}

async function fetchChannelStats() {
    if (!API_KEY || API_KEY.startsWith('YOUR_API_')) return;

    try {
        const response = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${CHANNEL_ID}&key=${API_KEY}`);
        const data = await response.json();

        if (data.error || !data.items || data.items.length === 0) return;

        const stats = data.items[0].statistics;
        const updates = [
            ['stat-subscribers', stats.subscriberCount],
            ['stat-videos', stats.videoCount],
            ['stat-views', stats.viewCount],
            ['ticker-subscribers', stats.subscriberCount],
            ['ticker-videos', stats.videoCount],
            ['ticker-views', stats.viewCount]
        ];

        updates.forEach(([id, val]) => {
            const el = document.getElementById(id);
            if (el) el.innerText = formatNumber(val);
        });
    } catch (error) {
        console.error('Error fetching channel stats:', error);
    }
}

function populateWithData(videos, shorts) {
    allFetchedVideos = videos;

    if (videoGrid) {
        applyVideoFilters();
    }

    if (topVideosGrid) {
        const topVideos = [...videos].sort((a, b) => b.viewCount - a.viewCount).slice(0, 6);
        renderVideos(topVideos, topVideosGrid);
    }

    if (homeShortsGrid) {
        renderUniqueShorts(shorts.slice(0, 4), homeShortsGrid);
    }

    if (uniqueShortsGrid) {
        renderUniqueShorts(shorts, uniqueShortsGrid);
    }
}

async function fetchVideos() {
    // Only fetch if page actually has a video/shorts container or stats
    const needsVideos = videoGrid || topVideosGrid || homeShortsGrid || uniqueShortsGrid;
    fetchChannelStats();

    if (!needsVideos) return;

    if (!API_KEY || API_KEY.startsWith('YOUR_API_')) {
        populateWithData(fallbackVideos, fallbackShorts);
        return;
    }

    try {
        const channelResponse = await fetch(`https://www.googleapis.com/youtube/v3/channels?part=contentDetails&id=${CHANNEL_ID}&key=${API_KEY}`);
        const channelData = await channelResponse.json();
        if (channelData.error || !channelData.items || channelData.items.length === 0) {
            throw new Error(channelData.error ? channelData.error.message : 'Channel not found');
        }

        const uploadsPlaylistId = channelData.items[0].contentDetails.relatedPlaylists.uploads;
        const playlistResponse = await fetch(`https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=50&key=${API_KEY}`);
        const playlistData = await playlistResponse.json();
        if (!playlistData.items) throw new Error('No videos found');

        const videoIds = playlistData.items.map(item => item.snippet.resourceId.videoId).join(',');
        const videosResponse = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=statistics,snippet,contentDetails&id=${videoIds}&key=${API_KEY}`);
        const videosData = await videosResponse.json();

        const allVideos = (videosData.items || []).map(video => ({
            id: video.id,
            title: video.snippet.title,
            views: formatNumber(video.statistics.viewCount || 0) + ' views',
            viewCount: parseInt(video.statistics.viewCount || 0, 10),
            likes: formatNumber(video.statistics.likeCount || 0),
            timeAgo: timeSince(video.snippet.publishedAt),
            publishedAt: video.snippet.publishedAt,
            duration: video.contentDetails.duration
        }));

        const videos = allVideos.filter(v => !isShorts(v.duration));
        const shorts = allVideos.filter(v => isShorts(v.duration));

        populateWithData(
            videos.length > 0 ? videos : fallbackVideos,
            shorts.length > 0 ? shorts : fallbackShorts
        );
    } catch (error) {
        console.error('Error fetching videos:', error);
        populateWithData(fallbackVideos, fallbackShorts);
    }
}

function renderVideos(videosToRender, container) {
    if (!container) return;
    container.innerHTML = '';

    if (!videosToRender || videosToRender.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>No Tabla videos matched your filter. Try selecting "All" or clearing your search.</p>
            </div>
        `;
        return;
    }

    videosToRender.forEach(video => {
        const card = document.createElement('article');
        card.className = 'video-card';
        const videoUrl = `https://www.youtube.com/watch?v=${video.id}`;
        const safeTitle = escapeHtml(video.title);
        const shareText = `Check out this Tabla performance by Master Neev: ${video.title}`;

        card.innerHTML = `
            <a href="${videoUrl}" target="_blank" rel="noopener noreferrer" class="video-thumbnail" aria-label="Watch ${safeTitle}">
                <img src="https://img.youtube.com/vi/${video.id}/hqdefault.jpg" alt="${safeTitle}" loading="lazy">
                <span class="video-views-pill">${escapeHtml(video.views)}</span>
                <div class="play-button">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                </div>
            </a>
            <div class="video-info">
                <div>
                    <h4><a href="${videoUrl}" target="_blank" rel="noopener noreferrer">${safeTitle}</a></h4>
                    <div class="video-meta" style="margin-top: 0.55rem;">
                        <span>${escapeHtml(video.timeAgo)}</span>
                        <span class="meta-dot">•</span>
                        <span class="video-likes-inline">
                            <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-1.91l-.01-.01L23 10z"/></svg>
                            ${escapeHtml(String(video.likes).replace(/\s*likes$/i, ''))}
                        </span>
                    </div>
                </div>
                <div class="video-card-footer">
                    <a href="${videoUrl}" target="_blank" rel="noopener noreferrer" class="btn-watch-youtube">
                        <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
                        Watch
                    </a>
                    <div class="share-buttons">
                        <button class="share-btn whatsapp" data-url="${videoUrl}" data-text="${escapeHtml(shareText)}" title="Share on WhatsApp" aria-label="Share on WhatsApp">
                            <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                        </button>
                        <button class="share-btn twitter" data-url="${videoUrl}" data-text="${escapeHtml(shareText)}" title="Share on X" aria-label="Share on X">
                            <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                        </button>
                        <button class="share-btn copy-link" data-url="${videoUrl}" title="Copy Video Link" aria-label="Copy Video Link">
                            <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>
                            <span class="copy-feedback">Copied!</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    attachShareListeners(container);
}

function renderUniqueShorts(shortsToRender, container) {
    if (!container) return;
    container.innerHTML = '';

    if (!shortsToRender || shortsToRender.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>New Tabla Shorts coming soon! Subscribe on YouTube to get notified.</p>
            </div>
        `;
        return;
    }

    shortsToRender.forEach((short) => {
        const item = document.createElement('a');
        item.href = `https://www.youtube.com/shorts/${short.id}`;
        item.target = '_blank';
        item.rel = 'noopener noreferrer';
        item.className = 'unique-short-card';

        const titleText = short.title.length > 56 ? short.title.substring(0, 53) + '...' : short.title;
        const safeTitle = escapeHtml(titleText);

        item.innerHTML = `
            <div class="usc-inner">
                <img src="https://img.youtube.com/vi/${short.id}/hqdefault.jpg" alt="${safeTitle}" class="usc-thumbnail" loading="lazy">
                <span class="usc-badge">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12"><path d="M17.77 10.32l-1.2-.5L18 9.06c1.84-.96 2.53-3.23 1.56-5.06s-3.24-2.53-5.07-1.56L6 6.94c-1.29.68-2.07 2.04-2 3.49.07 1.42.93 2.67 2.22 3.25.03.01 1.2.5 1.2.5L6 14.93c-1.83.97-2.53 3.24-1.56 5.07.97 1.83 3.24 2.53 5.07 1.56l8.5-4.5c1.29-.68 2.06-2.04 1.99-3.49-.07-1.42-.94-2.68-2.23-3.25zM10 14.65v-5.3L15 12l-5 2.65z"/></svg>
                    Short
                </span>
                <div class="usc-overlay">
                    <h4 class="usc-title">${safeTitle}</h4>
                    <div class="usc-stats">
                        <span>${escapeHtml(short.views)}</span>
                    </div>
                </div>
                <div class="usc-play-btn" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22"><path d="M8 5v14l11-7z"/></svg>
                </div>
            </div>
        `;
        container.appendChild(item);
    });
}

function attachShareListeners(scope = document) {
    scope.querySelectorAll('.share-btn.whatsapp').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const url = btn.dataset.url;
            const text = btn.dataset.text;
            window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
        });
    });

    scope.querySelectorAll('.share-btn.twitter').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const url = btn.dataset.url;
            const text = btn.dataset.text;
            window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank', 'width=600,height=400');
        });
    });

    scope.querySelectorAll('.share-btn.copy-link').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.preventDefault();
            const url = btn.dataset.url;
            const feedback = btn.querySelector('.copy-feedback');
            try {
                await navigator.clipboard.writeText(url);
                if (feedback) {
                    feedback.classList.add('show');
                    setTimeout(() => feedback.classList.remove('show'), 2000);
                }
            } catch (err) {
                console.error('Failed to copy:', err);
            }
        });
    });
}

function applyVideoFilters() {
    if (!videoGrid) return;

    let filtered = [...allFetchedVideos];

    if (currentFilter !== 'all') {
        filtered = filtered.filter(video => video.title.toLowerCase().includes(currentFilter));
    }

    if (currentSearch.trim() !== '') {
        const q = currentSearch.trim().toLowerCase();
        filtered = filtered.filter(video => video.title.toLowerCase().includes(q));
    }

    if (currentSort === 'popular') {
        filtered.sort((a, b) => b.viewCount - a.viewCount);
    }

    renderVideos(filtered, videoGrid);
}

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-filter') || 'all';
        applyVideoFilters();
    });
});

// Search input
const searchInput = document.getElementById('video-search');
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        applyVideoFilters();
    });
}

// Sort select
const sortSelect = document.getElementById('video-sort');
if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        applyVideoFilters();
    });
}

// Mobile Menu Toggle & Sticky Header
const mobileToggle = document.querySelector('.mobile-menu-toggle');
const mainNav = document.querySelector('.main-nav');
if (mobileToggle && mainNav) {
    mobileToggle.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('open');
            mobileToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

const header = document.querySelector('.glass-header');
if (header) {
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 24);
    }, { passive: true });
}

// Smooth scrolling for hash links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Scroll Reveal Observer
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealEls.forEach(el => observer.observe(el));
} else {
    revealEls.forEach(el => el.classList.add('visible'));
}

// Initialize data fetch
fetchVideos();
})();

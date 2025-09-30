  // Application Data
const appData = {
  "users": [
    {
      "id": 1,
      "username": "otaku_master",
      "email": "otaku@example.com",
      "role": "user",
      "avatar": "https://i.pravatar.cc/150?img=1",
      "bio": "Anime binge-watcher and manga fan."
    },
    {
      "id": 2,
      "username": "series_buff",
      "email": "buff@example.com",
      "role": "user",
      "avatar": "https://i.pravatar.cc/150?img=2",
      "bio": "TV series addict, sci-fi lover."
    },
    {
      "id": 3,
      "username": "admin_kai",
      "email": "admin@example.com",
      "role": "admin",
      "avatar": "https://i.pravatar.cc/150?img=3",
      "bio": "Managing the community."
    },
    {
      "id": 4,
      "username": "casual_fan",
      "email": "casual@example.com",
      "role": "user",
      "avatar": "https://i.pravatar.cc/150?img=4",
      "bio": "Just watching casually."
    }
  ],
  "tags": [
    { "id": 1, "name": "Action" },
    { "id": 2, "name": "Drama" },
    { "id": 3, "name": "Comedy" },
    { "id": 4, "name": "Fantasy" },
    { "id": 5, "name": "Sci-Fi" },
    { "id": 6, "name": "Romance" }
  ],
  "shows": [
    {
      "id": 1,
      "title": "Attack on Titan",
      "description": "Humans vs Titans in a post-apocalyptic world.",
      "poster": "https://image.tmdb.org/t/p/w500/hTP1DtLGFamjfu8WqjnuQdP1n4i.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/33wUlCg8DZl7wYLbO9KX1N6qKBH.jpg",
      "type": "anime",
      "release_year": 2013,
      "language": "Japanese",
      "status": "finished",
      "rating": 9.0,
      "tags": [1, 2, 4]
    },
    {
      "id": 2,
      "title": "Stranger Things",
      "description": "A group of kids uncover supernatural mysteries in Hawkins.",
      "poster": "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/56v2KjBlU4XaOv9rVYEQypROD7P.jpg",
      "type": "tv",
      "release_year": 2016,
      "language": "English",
      "status": "finished",
      "rating": 8.7,
      "tags": [2, 4, 5]
    },
    {
      "id": 3,
      "title": "Naruto",
      "description": "A ninja's journey to become Hokage.",
      "poster": "https://m.media-amazon.com/images/M/MV5BZTNjOWI0ZTAtOGY1OS00ZGU0LWEyOWYtMjhkYjdlYmVjMDk2XkEyXkFqcGc@._V1_.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/yXsWNiAKJ7tsZsLBJUdZ87yK2aG.jpg",
      "type": "anime",
      "release_year": 2002,
      "language": "Japanese",
      "status": "finished",
      "rating": 8.4,
      "tags": [1, 3, 4]
    },
    {
      "id": 4,
      "title": "The Witcher",
      "description": "Monster hunter Geralt navigates a dark fantasy world.",
      "poster": "https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/phfqiTNvPmJjzrARkL5hKI0kKS.jpg",
      "type": "tv",
      "release_year": 2019,
      "language": "English",
      "status": "ongoing",
      "rating": 8.2,
      "tags": [1, 2, 4]
    },
    {
      "id": 5,
      "title": "Your Name",
      "description": "A romantic anime movie about two teens connected by fate.",
      "poster": "https://m.media-amazon.com/images/M/MV5BMjI1ODZkYTgtYTY3Yy00ZTJkLWFkOTgtZDUyYWM4MzQwNjk0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
      "backdrop": "https://image.tmdb.org/t/p/w1280/7CNuBMRNVqbEgVFbwTyXVHSK6eU.jpg",
      "type": "movie",
      "release_year": 2016,
      "language": "Japanese",
      "status": "finished",
      "rating": 8.4,
      "tags": [2, 4, 6]
    }
  ],
  "clubs": [
    {
      "id": 1,
      "name": "AoT Fans",
      "description": "Discuss every Titan theory!",
      "owner_id": 1,
      "members": [1, 2],
      "member_count": 2
    },
    {
      "id": 2,
      "name": "Stranger Squad",
      "description": "Everything Hawkins & the Upside Down.",
      "owner_id": 2,
      "members": [2, 3, 4],
      "member_count": 3
    }
  ],
  "polls": [
    {
      "id": 1,
      "club_id": 1,
      "question": "Best Titan shifter?",
      "options": [
        { "id": "a", "text": "Eren", "votes": 5 },
        { "id": "b", "text": "Reiner", "votes": 2 },
        { "id": "c", "text": "Annie", "votes": 3 }
      ],
      "total_votes": 10,
      "user_voted": false
    },
    {
      "id": 2,
      "club_id": 2,
      "question": "Best Stranger Things character?",
      "options": [
        { "id": "a", "text": "Eleven", "votes": 7 },
        { "id": "b", "text": "Dustin", "votes": 4 },
        { "id": "c", "text": "Steve", "votes": 2 }
      ],
      "total_votes": 13,
      "user_voted": true
    }
  ],
  "reviews": [
    {
      "id": 1,
      "user_id": 1,
      "user": { "username": "otaku_master", "avatar": "https://i.pravatar.cc/150?img=1" },
      "show_id": 1,
      "rating": 9,
      "content": "Absolutely mind-blowing anime. The plot twists and character development are incredible!",
      "is_spoiler": false,
      "likes": 12,
      "created_at": "2025-09-15"
    },
    {
      "id": 2,
      "user_id": 2,
      "user": { "username": "series_buff", "avatar": "https://i.pravatar.cc/150?img=2" },
      "show_id": 2,
      "rating": 8,
      "content": "Great nostalgic vibes. The 80s setting is perfect and the kids are amazing actors.",
      "is_spoiler": false,
      "likes": 8,
      "created_at": "2025-09-20"
    }
  ],
  "watchlist": [
    { "id": 1, "user_id": 1, "show_id": 1, "status": "Completed", "progress": 25, "score": 9 },
    { "id": 2, "user_id": 1, "show_id": 3, "status": "Watching", "progress": 150, "score": null },
    { "id": 3, "user_id": 2, "show_id": 2, "status": "Completed", "progress": 34, "score": 8 },
    { "id": 4, "user_id": 2, "show_id": 4, "status": "Watching", "progress": 8, "score": null }
  ],
  "streaming": [
    { "show_id": 1, "platform": "Crunchyroll", "url": "https://crunchyroll.com/aot", "logo": "🔴" },
    { "show_id": 1, "platform": "Funimation", "url": "https://funimation.com/aot", "logo": "🟣" },
    { "show_id": 2, "platform": "Netflix", "url": "https://netflix.com/strangerthings", "logo": "🔴" },
    { "show_id": 4, "platform": "Netflix", "url": "https://netflix.com/witcher", "logo": "🔴" },
    { "show_id": 5, "platform": "Amazon Prime", "url": "https://primevideo.com/yourname", "logo": "🟦" }
  ],
  "currentUser": {
    "id": 1,
    "username": "otaku_master",
    "email": "otaku@example.com",
    "role": "user",
    "avatar": "https://i.pravatar.cc/150?img=1",
    "bio": "Anime binge-watcher and manga fan.",
    "theme": "auto",
    "watchlist": [
      { "id": 1, "show_id": 1, "status": "Completed", "progress": 25, "score": 9 },
      { "id": 2, "show_id": 3, "status": "Watching", "progress": 150, "score": null }
    ]
  }
};

// State management
let currentFilter = 'all';
let currentSearch = '';
let selectedShow = null;
let selectedClub = null;
let currentRating = 0;

// DOM elements
const elements = {
  themeToggle: null,
  userAvatar: null,
  username: null,
  adminNav: null,
  searchInput: null,
  watchlistGrid: null,
  showsGrid: null,
  clubsGrid: null,
  showModal: null,
  clubModal: null,
  reviewModal: null,
  toastContainer: null
};

// Initialize the application
function init() {
  initializeElements();
  setupEventListeners();
  updateUserProfile();
  renderWatchlist();
  renderShows();
  renderClubs();
  initTheme();
}

// Initialize DOM elements
function initializeElements() {
  elements.themeToggle = document.getElementById('theme-toggle');
  elements.userAvatar = document.getElementById('user-avatar');
  elements.username = document.getElementById('username');
  elements.adminNav = document.getElementById('admin-nav');
  elements.searchInput = document.getElementById('search-input');
  elements.watchlistGrid = document.getElementById('watchlist-grid');
  elements.showsGrid = document.getElementById('shows-grid');
  elements.clubsGrid = document.getElementById('clubs-grid');
  elements.showModal = document.getElementById('show-modal');
  elements.clubModal = document.getElementById('club-modal');
  elements.reviewModal = document.getElementById('review-modal');
  elements.toastContainer = document.getElementById('toast-container');
}

// Setup event listeners
function setupEventListeners() {
  // Tab navigation
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      switchTab(e.target.dataset.tab);
    });
  });

  // Theme toggle
  if (elements.themeToggle) {
    elements.themeToggle.addEventListener('click', toggleTheme);
  }

  // Search functionality
function handleSearch(event) {
  currentSearch = event.target.value.toLowerCase().trim();
  console.log('Searching for:', currentSearch);
  renderShows();
  renderClubs();
  }

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      handleFilter(e.target.dataset.filter);
    });
  });

  // Modal close buttons
  const modalClose = document.getElementById('modal-close');
  if (modalClose) {
    modalClose.addEventListener('click', () => {
      hideModal('show-modal');
    });
  }

  const clubModalClose = document.getElementById('club-modal-close');
  if (clubModalClose) {
    clubModalClose.addEventListener('click', () => {
      hideModal('club-modal');
    });
  }

  const reviewModalClose = document.getElementById('review-modal-close');
  if (reviewModalClose) {
    reviewModalClose.addEventListener('click', () => {
      hideModal('review-modal');
    });
  }

  // Modal backdrop clicks
  document.querySelectorAll('.modal__backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        hideModal(backdrop.closest('.modal').id);
      }
    });
  });

  // Watchlist status change
  const saveWatchlistBtn = document.getElementById('save-watchlist');
  if (saveWatchlistBtn) {
    saveWatchlistBtn.addEventListener('click', saveWatchlistStatus);
  }

  // Star rating
  document.querySelectorAll('.star').forEach(star => {
    star.addEventListener('click', (e) => {
      setRating(parseInt(e.target.dataset.rating));
    });
    star.addEventListener('mouseover', (e) => {
      highlightStars(parseInt(e.target.dataset.rating));
    });
  });

  const starRating = document.getElementById('star-rating');
  if (starRating) {
    starRating.addEventListener('mouseleave', () => {
      highlightStars(currentRating);
    });
  }

  // Review form
  const reviewForm = document.getElementById('review-form');
  if (reviewForm) {
    reviewForm.addEventListener('submit', submitReview);
  }
  
  const cancelReview = document.getElementById('cancel-review');
  if (cancelReview) {
    cancelReview.addEventListener('click', () => {
      hideModal('review-modal');
    });
  }
}

// Update user profile in header
function updateUserProfile() {
  const user = appData.currentUser;
  if (elements.userAvatar) {
    elements.userAvatar.src = user.avatar;
    elements.userAvatar.alt = user.username;
  }
  if (elements.username) {
    elements.username.textContent = user.username;
  }

  // Show admin nav if user is admin
  if (user.role === 'admin' && elements.adminNav) {
    elements.adminNav.style.display = 'block';
  }
}

// Tab switching
function switchTab(tabId) {
  // Update nav buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });

  // Update tab content
  document.querySelectorAll('.tab-content').forEach(content => {
    content.classList.toggle('active', content.id === tabId);
  });
}

// Theme management
function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'auto';
  applyTheme(savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-color-scheme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(newTheme);
  localStorage.setItem('theme', newTheme);
}

function applyTheme(theme) {
  if (theme === 'auto') {
    document.documentElement.removeAttribute('data-color-scheme');
  } else {
    document.documentElement.setAttribute('data-color-scheme', theme);
  }

  const themeIcon = document.querySelector('.theme-icon');
  if (themeIcon) {
    themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }
}

// Search functionality
function handleSearch(event) {
  currentSearch = event.target.value.toLowerCase().trim();
  console.log('Searching for:', currentSearch);
  renderShows();
}

// Filter functionality
function handleFilter(filter) {
  currentFilter = filter;
  console.log('Filtering by:', filter);
  
  // Update filter button states
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });

  renderShows();
}

// Render watchlist
function renderWatchlist() {
  if (!elements.watchlistGrid) return;

  const userWatchlist = appData.currentUser.watchlist;
  const watchlistShows = userWatchlist.map(item => {
    const show = appData.shows.find(s => s.id === item.show_id);
    return { ...show, watchlistItem: item };
  });

  elements.watchlistGrid.innerHTML = watchlistShows.map(show => 
    createShowCard(show, true)
  ).join('');

  // Add click listeners to watchlist cards
  elements.watchlistGrid.querySelectorAll('.show-card').forEach((card, index) => {
    card.addEventListener('click', () => {
      showShowModal(watchlistShows[index]);
    });
  });
}

/// Render shows
function renderShows() {
  if (!elements.showsGrid) return;

  console.log('Rendering shows with filter:', currentFilter, 'and search:', currentSearch);
  
  let filteredShows = [...appData.shows];

  // Apply search filter - search through title, description, language, and tags
  if (currentSearch) {
    filteredShows = filteredShows.filter(show => {
      const searchTerms = currentSearch.toLowerCase();
      
      // Search in title
      const matchesTitle = show.title.toLowerCase().includes(searchTerms);
      
      // Search in description
      const matchesDescription = show.description.toLowerCase().includes(searchTerms);
      
      // Search in language
      const matchesLanguage = show.language.toLowerCase().includes(searchTerms);
      
      // Search in type
      const matchesType = show.type.toLowerCase().includes(searchTerms);
      
      // Search in tags
      const matchesTags = show.tags.some(tagId => {
        const tag = appData.tags.find(t => t.id === tagId);
        return tag && tag.name.toLowerCase().includes(searchTerms);
      });
      
      return matchesTitle || matchesDescription || matchesLanguage || matchesType || matchesTags;
    });
  }

  // Apply type filter
  if (currentFilter !== 'all') {
    filteredShows = filteredShows.filter(show => show.type === currentFilter);
  }

  console.log('Filtered shows:', filteredShows.length);

  const showCardsHTML = filteredShows.map(show => createShowCard(show, false)).join('');
  elements.showsGrid.innerHTML = showCardsHTML;

  // Add click listeners to show cards
  elements.showsGrid.querySelectorAll('.show-card').forEach((card, index) => {
    card.addEventListener('click', () => {
      showShowModal(filteredShows[index]);
    });
  });
}

// Create show card HTML
function createShowCard(show, isWatchlist) {
  const watchlistItem = show.watchlistItem;
  const streaming = appData.streaming.filter(s => s.show_id === show.id);
  
  let statusBadge = '';
  let progressBar = '';
  
  if (isWatchlist && watchlistItem) {
    const statusClass = `status-${watchlistItem.status.toLowerCase().replace(' ', '-')}`;
    statusBadge = `<div class="show-card__status ${statusClass}">${watchlistItem.status}</div>`;
    
    const progressPercent = watchlistItem.progress > 0 ? Math.min((watchlistItem.progress / 200) * 100, 100) : 0;
    progressBar = `
      <div class="show-card__progress">
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${progressPercent}%"></div>
        </div>
        <div class="progress-text">${watchlistItem.progress} episodes watched</div>
      </div>
    `;
  }

  const streamingBadges = streaming.map(s => 
    `<a href="${s.url}" target="_blank" class="streaming-badge" onclick="event.stopPropagation()">
      <span>${s.logo}</span> ${s.platform}
    </a>`
  ).join('');

  return `
    <div class="show-card">
      ${statusBadge}
      <div class="show-card__poster">
        <img src="${show.poster}" alt="${show.title}" loading="lazy">
      </div>
      <div class="show-card__content">
        <h3 class="show-card__title">${show.title}</h3>
        <div class="show-card__meta">
          <span class="show-card__year">${show.release_year}</span>
          <span class="show-card__rating">⭐ ${show.rating}</span>
        </div>
        ${progressBar}
        <div class="streaming-badges">${streamingBadges}</div>
      </div>
    </div>
  `;
}

// Render clubs
function renderClubs() {
  if (!elements.clubsGrid) return;

  let userClubs = appData.clubs.filter(club => 
    club.members.includes(appData.currentUser.id)
  );

  // Apply search filter to clubs
  if (currentSearch) {
    userClubs = userClubs.filter(club => {
      const searchTerms = currentSearch.toLowerCase();
      
      // Search in club name
      const matchesName = club.name.toLowerCase().includes(searchTerms);
      
      // Search in club description
      const matchesDescription = club.description.toLowerCase().includes(searchTerms);
      
      return matchesName || matchesDescription;
    });
  }

  elements.clubsGrid.innerHTML = userClubs.map(club => `
    <div class="club-card" data-club-id="${club.id}">
      <div class="club-card__header">
        <h3 class="club-card__name">${club.name}</h3>
        <p class="club-card__description">${club.description}</p>
        <div class="club-card__members">${club.member_count} members</div>
      </div>
    </div>
  `).join('');

  // Add click listeners to club cards
  elements.clubsGrid.querySelectorAll('.club-card').forEach(card => {
    card.addEventListener('click', () => {
      const clubId = parseInt(card.dataset.clubId);
      const club = appData.clubs.find(c => c.id === clubId);
      showClubModal(club);
    });
  });
}

// Show modal functions
function showModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  
  modal.classList.remove('hidden');
  setTimeout(() => {
    modal.classList.add('visible');
  }, 10);
}

function hideModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  
  modal.classList.remove('visible');
  setTimeout(() => {
    modal.classList.add('hidden');
  }, 250);
}

// Show detail modal
function showShowModal(show) {
  selectedShow = show;
  
  const modalTitle = document.getElementById('modal-show-title');
  const modalPoster = document.getElementById('modal-show-poster');
  const modalDescription = document.getElementById('modal-show-description');
  const modalYear = document.getElementById('modal-show-year');
  const modalRating = document.getElementById('modal-show-rating');
  const modalStatus = document.getElementById('modal-show-status');
  const modalStreamingBadges = document.getElementById('modal-streaming-badges');
  
  if (modalTitle) modalTitle.textContent = show.title;
  if (modalPoster) {
    modalPoster.src = show.poster;
    modalPoster.alt = show.title;
  }
  if (modalDescription) modalDescription.textContent = show.description;
  if (modalYear) modalYear.textContent = show.release_year;
  if (modalRating) modalRating.textContent = `⭐ ${show.rating}`;
  if (modalStatus) modalStatus.textContent = show.status;

  // Streaming badges
  const streaming = appData.streaming.filter(s => s.show_id === show.id);
  if (modalStreamingBadges) {
    modalStreamingBadges.innerHTML = streaming.map(s => 
      `<a href="${s.url}" target="_blank" class="streaming-badge">
        <span>${s.logo}</span> ${s.platform}
      </a>`
    ).join('');
  }

  // Watchlist status
  const watchlistItem = appData.currentUser.watchlist.find(w => w.show_id === show.id);
  const statusSelect = document.getElementById('watchlist-status');
  if (statusSelect) {
    statusSelect.value = watchlistItem ? watchlistItem.status : '';
  }

  // Reviews
  renderShowReviews(show.id);

  showModal('show-modal');
}

// Club modal
function showClubModal(club) {
  selectedClub = club;
  
  const modalClubName = document.getElementById('modal-club-name');
  const modalClubDescription = document.getElementById('modal-club-description');
  const modalClubMemberCount = document.getElementById('modal-club-member-count');
  
  if (modalClubName) modalClubName.textContent = club.name;
  if (modalClubDescription) modalClubDescription.textContent = club.description;
  if (modalClubMemberCount) modalClubMemberCount.textContent = club.member_count;

  // Render polls
  const clubPolls = appData.polls.filter(p => p.club_id === club.id);
  renderPolls(clubPolls);

  showModal('club-modal');
}

// Render show reviews
function renderShowReviews(showId) {
  const showReviews = appData.reviews.filter(r => r.show_id === showId);
  const reviewsContainer = document.getElementById('reviews-list');
  
  if (!reviewsContainer) return;

  reviewsContainer.innerHTML = `
    <button class="btn btn--primary add-review-btn" onclick="showReviewModal()">Write Review</button>
    ${showReviews.map(review => `
      <div class="review-card">
        <div class="review-header">
          <div class="review-user">
            <img src="${review.user.avatar}" alt="${review.user.username}">
            <span class="review-username">${review.user.username}</span>
          </div>
          <div class="review-rating">⭐ ${review.rating}/10</div>
        </div>
        <div class="review-content ${review.is_spoiler ? 'spoiler-content' : ''}" ${review.is_spoiler ? 'onclick="toggleSpoiler(this)"' : ''}>
          ${review.content}
        </div>
        <div class="review-actions">
          <span class="review-likes">👍 ${review.likes}</span>
          <span class="review-date">${review.created_at}</span>
        </div>
      </div>
    `).join('')}
  `;
}

// Render polls
function renderPolls(polls) {
  const pollsContainer = document.getElementById('polls-list');
  if (!pollsContainer) return;
  
  pollsContainer.innerHTML = polls.map(poll => `
    <div class="poll-card">
      <h4 class="poll-question">${poll.question}</h4>
      <div class="poll-options">
        ${poll.options.map(option => {
          const percentage = poll.total_votes > 0 ? (option.votes / poll.total_votes * 100).toFixed(1) : 0;
          const isVoted = poll.user_voted;
          return `
            <div class="poll-option ${isVoted ? 'voted' : ''}" data-poll-id="${poll.id}" data-option-id="${option.id}">
              <div class="poll-option__background" style="width: ${percentage}%"></div>
              <div class="poll-option__content">
                <span class="poll-option__text">${option.text}</span>
                <span class="poll-option__votes">${option.votes} (${percentage}%)</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
      <div class="poll-stats">
        <span class="poll-total-votes">${poll.total_votes} total votes</span>
        ${poll.user_voted ? '<span class="poll-voted-indicator">✓ You voted</span>' : ''}
      </div>
    </div>
  `).join('');

  // Add vote listeners
  pollsContainer.querySelectorAll('.poll-option').forEach(option => {
    const pollId = parseInt(option.dataset.pollId);
    const poll = polls.find(p => p.id === pollId);
    
    if (poll && !poll.user_voted) {
      option.addEventListener('click', () => {
        votePoll(pollId, option.dataset.optionId);
      });
      option.style.cursor = 'pointer';
    }
  });
}

// Poll voting
function votePoll(pollId, optionId) {
  const poll = appData.polls.find(p => p.id === pollId);
  if (!poll || poll.user_voted) return;

  // Update poll data
  const option = poll.options.find(o => o.id === optionId);
  if (option) {
    option.votes++;
    poll.total_votes++;
    poll.user_voted = true;

    // Add animation
    const optionElement = document.querySelector(`[data-poll-id="${pollId}"][data-option-id="${optionId}"]`);
    if (optionElement) {
      optionElement.classList.add('vote-animation');
    }

    // Re-render polls with updated data
    setTimeout(() => {
      if (selectedClub) {
        const clubPolls = appData.polls.filter(p => p.club_id === selectedClub.id);
        renderPolls(clubPolls);
        showToast('Vote submitted successfully!', 'success');
      }
    }, 300);
  }
}

// Review modal
function showReviewModal() {
  currentRating = 0;
  highlightStars(0);
  
  const reviewContent = document.getElementById('review-content');
  const reviewSpoiler = document.getElementById('review-spoiler');
  
  if (reviewContent) reviewContent.value = '';
  if (reviewSpoiler) reviewSpoiler.checked = false;
  
  showModal('review-modal');
}

// Make showReviewModal available globally
window.showReviewModal = showReviewModal;

// Star rating functions
function setRating(rating) {
  currentRating = rating;
  highlightStars(rating);
}

function highlightStars(rating) {
  document.querySelectorAll('.star').forEach((star, index) => {
    star.classList.toggle('active', index < rating);
  });
}

// Submit review
function submitReview(event) {
  event.preventDefault();
  
  const reviewContent = document.getElementById('review-content');
  const reviewSpoiler = document.getElementById('review-spoiler');
  
  const content = reviewContent ? reviewContent.value.trim() : '';
  const isSpoiler = reviewSpoiler ? reviewSpoiler.checked : false;
  
  if (!content || currentRating === 0) {
    showToast('Please provide a rating and review content', 'error');
    return;
  }

  // Create new review
  const newReview = {
    id: appData.reviews.length + 1,
    user_id: appData.currentUser.id,
    user: {
      username: appData.currentUser.username,
      avatar: appData.currentUser.avatar
    },
    show_id: selectedShow.id,
    rating: currentRating,
    content: content,
    is_spoiler: isSpoiler,
    likes: 0,
    created_at: new Date().toISOString().split('T')[0]
  };

  appData.reviews.push(newReview);
  
  hideModal('review-modal');
  renderShowReviews(selectedShow.id);
  showToast('Review submitted successfully!', 'success');
}

// Watchlist management
function saveWatchlistStatus() {
  const statusSelect = document.getElementById('watchlist-status');
  const status = statusSelect ? statusSelect.value : '';
  
  if (!status) return;

  const existingItem = appData.currentUser.watchlist.find(w => w.show_id === selectedShow.id);
  
  if (existingItem) {
    existingItem.status = status;
  } else {
    appData.currentUser.watchlist.push({
      id: appData.currentUser.watchlist.length + 1,
      show_id: selectedShow.id,
      status: status,
      progress: 0,
      score: null
    });
  }

  renderWatchlist();
  showToast('Watchlist updated!', 'success');
}

// Spoiler toggle
function toggleSpoiler(element) {
  element.classList.toggle('revealed');
}

// Make toggleSpoiler available globally
window.toggleSpoiler = toggleSpoiler;

// Toast notifications
function showToast(message, type = 'info') {
  if (!elements.toastContainer) return;
  
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.textContent = message;
  
  elements.toastContainer.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add('show');
  }, 100);
  
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      if (toast.parentNode) {
        toast.remove();
      }
    }, 300);
  }, 3000);
}

// Utility functions
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
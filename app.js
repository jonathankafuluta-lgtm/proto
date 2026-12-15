(() => {
  const CMS = window.KRAFTLAND_CMS;
  if (!CMS) return;

  /* ========================================================================
     1. SMOOTH SCROLL ANIMATION ENGINE (PRESERVED VIDEO FRAMES — UNMODIFIED)
     ======================================================================== */
  const canvas = document.getElementById('scroll-canvas');
  const ctx = canvas.getContext('2d', { alpha: false });

  const frameUrls = [];
  for (let n = 1; n <= 300; n++) {
    if ((n - 1) % 5 === 2) continue;
    frameUrls.push(`ezgif-frame-${String(n).padStart(3, '0')}.jpg`);
  }

  const totalFrames = frameUrls.length;
  const frames = new Array(totalFrames);
  const loading = new Set();

  let targetProgress = 0;
  let currentProgress = 0;
  let lastDrawnFrame = -1;
  let lastDrawnExact = false;
  let lastTime = 0;
  let rafId = 0;

  function getScrollProgress() {
    // Map the 240-frame journey across the Home scroll stage so the plane exits
    // the window, flies through clouds, and reveals the Rwanda island by #home-cta.
    const homeStage = document.getElementById('home-scroll-stage');
    const stageHeight = homeStage
      ? Math.max(window.innerHeight, homeStage.offsetHeight - window.innerHeight * 0.85)
      : document.documentElement.scrollHeight - window.innerHeight;
    if (stageHeight <= 0) return 0;
    return Math.min(1, Math.max(0, window.scrollY / stageHeight));
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.floor(window.innerWidth * dpr));
    const height = Math.max(1, Math.floor(window.innerHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      lastDrawnFrame = -1;
      drawFrame(Math.round(currentProgress * (totalFrames - 1)));
    }
  }

  function getNearestLoadedIndex(targetIndex) {
    if (frames[targetIndex]) return targetIndex;
    for (let offset = 1; offset < totalFrames; offset++) {
      const prev = targetIndex - offset;
      if (prev >= 0 && frames[prev]) return prev;
      const next = targetIndex + offset;
      if (next < totalFrames && frames[next]) return next;
    }
    return -1;
  }

  function drawImageCover(img) {
    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth || 1280;
    const ih = img.naturalHeight || 720;
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) * 0.5;
    const dy = (ch - dh) * 0.5;
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function drawFrame(targetIndex) {
    const clamped = Math.min(totalFrames - 1, Math.max(0, targetIndex));
    const availableIndex = getNearestLoadedIndex(clamped);
    if (availableIndex === -1) return;

    const isExact = availableIndex === clamped;
    if (availableIndex === lastDrawnFrame && (isExact || !lastDrawnExact)) return;

    drawImageCover(frames[availableIndex]);
    lastDrawnFrame = availableIndex;
    lastDrawnExact = isExact;
  }

  function loadFrame(index) {
    if (index < 0 || index >= totalFrames || frames[index] || loading.has(index)) {
      return Promise.resolve(frames[index] || null);
    }
    loading.add(index);
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = frameUrls[index];

      const finish = () => {
        frames[index] = img;
        loading.delete(index);
        const activeIndex = Math.round(currentProgress * (totalFrames - 1));
        if (index === activeIndex || lastDrawnFrame === -1) {
          lastDrawnFrame = -1;
          drawFrame(activeIndex);
        }
        resolve(img);
      };

      img.onload = () => {
        if (typeof img.decode === 'function') {
          img.decode().then(finish, finish);
        } else {
          finish();
        }
      };
      img.onerror = () => {
        loading.delete(index);
        resolve(null);
      };
    });
  }

  function preloadAllFrames() {
    const queue = [];
    const queued = new Set();
    for (const step of [16, 8, 4, 2, 1]) {
      for (let i = 0; i < totalFrames; i += step) {
        if (!queued.has(i)) {
          queued.add(i);
          queue.push(i);
        }
      }
    }
    let cursor = 0;
    function worker() {
      if (cursor >= queue.length) return;
      loadFrame(queue[cursor++]).then(worker);
    }
    for (let w = 0; w < 8; w++) worker();
  }

  function tick(now) {
    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
    lastTime = now;

    const diff = targetProgress - currentProgress;
    if (Math.abs(diff) < 0.00008) {
      currentProgress = targetProgress;
    } else {
      const ease = 1 - Math.exp(-12 * dt);
      currentProgress += diff * ease;
    }

    drawFrame(Math.round(currentProgress * (totalFrames - 1)));

    if (currentProgress !== targetProgress) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
      lastTime = 0;
    }
  }

  function scheduleTick() {
    if (!rafId) {
      lastTime = 0;
      rafId = requestAnimationFrame(tick);
    }
  }

  const siteHeader = document.getElementById('site-header');
  window.addEventListener(
    'scroll',
    () => {
      targetProgress = getScrollProgress();
      scheduleTick();
      if (siteHeader) {
        siteHeader.classList.toggle('is-scrolled', window.scrollY > 40);
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'resize',
    () => {
      resizeCanvas();
      targetProgress = getScrollProgress();
      scheduleTick();
    },
    { passive: true }
  );

  targetProgress = getScrollProgress();
  currentProgress = targetProgress;
  resizeCanvas();
  loadFrame(0).then(preloadAllFrames);

  /* ========================================================================
     2. STATE & HELPERS
     ======================================================================== */
  const STORAGE_KEYS = {
    cart: 'kraftland_cart_v1',
    campaign: 'kraftland_campaign_v1',
    events: 'kraftland_events_v1',
    email: 'kraftland_official_email_v1',
  };

  function safeParse(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatPrice(product) {
    if (typeof product.price === 'number' && !Number.isNaN(product.price)) {
      return `${product.currency || 'RWF'} ${product.price.toLocaleString()}`;
    }
    return 'Price on request';
  }

  function buildWhatsAppUrl(text) {
    const primaryWa = CMS.brand.phones[0].wa;
    return `https://wa.me/${primaryWa}?text=${encodeURIComponent(text)}`;
  }

  const state = {
    cart: safeParse(STORAGE_KEYS.cart, []),
    shopCategory: 'All',
    shopQuery: '',
    storyCategory: 'All',
    eventCategory: 'All',
    campaign: Object.assign({}, CMS.featuredCampaign, safeParse(STORAGE_KEYS.campaign, {})),
    customEvents: safeParse(STORAGE_KEYS.events, []),
    officialEmail: localStorage.getItem(STORAGE_KEYS.email) || CMS.brand.emailPlaceholder,
  };

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(state.cart));
    } catch {}
    updateCartBadge();
  }

  function getAllEvents() {
    return [...state.customEvents, ...CMS.events];
  }

  /* ========================================================================
     3. RENDER DYNAMIC SECTIONS (Home A–E, Shop, Stories, Events, Services, Gallery)
     ======================================================================== */
  function createProductCardHtml(product, variant = 'ivory') {
    const cardClass = variant === 'dark' ? 'product-card product-card--dark' : 'product-card product-card--ivory';
    const detailBtnClass = variant === 'dark' ? 'btn-ivory-outline' : 'btn-dark-outline';
    const addBtnClass = variant === 'dark' ? 'btn-gold' : 'btn-dark-pill';

    return `
      <article class="${cardClass}" data-product-id="${escapeHtml(product.id)}">
        <div class="product-media">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" />
          <span class="product-cat-tag">${escapeHtml(product.category)}</span>
        </div>
        <div class="product-body">
          <div>
            <h3 class="product-title">${escapeHtml(product.name)}</h3>
            <p class="product-price">${escapeHtml(formatPrice(product))}</p>
            <p class="product-desc">${escapeHtml(product.shortDescription)}</p>
          </div>
          <div class="product-actions">
            <button type="button" class="${detailBtnClass} js-view-product" data-product-id="${escapeHtml(product.id)}">
              View Details
            </button>
            <button type="button" class="${addBtnClass} js-add-cart" data-product-id="${escapeHtml(product.id)}">
              Add to Cart
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderHomeDynamic() {
    const exploreGrid = document.getElementById('home-explore-grid');
    if (exploreGrid) {
      exploreGrid.innerHTML = CMS.home.exploreCards
        .map(
          (card) => `
          <article class="explore-card">
            <div class="explore-thumb">
              <img src="${escapeHtml(card.image)}" alt="${escapeHtml(card.title)}" loading="lazy" />
            </div>
            <div class="explore-body">
              <div>
                <span class="explore-num">${escapeHtml(card.index)}</span>
                <h3 class="explore-title">${escapeHtml(card.title)}</h3>
                <p class="explore-desc">${escapeHtml(card.description)}</p>
              </div>
              <a href="${escapeHtml(card.href)}" class="text-link-gold js-scroll-link">
                <span>${escapeHtml(card.linkLabel)}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        `
        )
        .join('');
    }

    const featuredProductsGrid = document.getElementById('home-featured-products');
    if (featuredProductsGrid) {
      const featured = CMS.products.filter((p) => p.featuredOnHome);
      featuredProductsGrid.innerHTML = featured.map((p) => createProductCardHtml(p, 'dark')).join('');
    }

    const homeEventsGrid = document.getElementById('home-events-preview');
    if (homeEventsGrid) {
      const previewItems = [
        {
          id: state.campaign.id,
          title: state.campaign.title,
          date: state.campaign.datesLabel,
          description: state.campaign.description,
          image: state.campaign.bannerImage,
          isCampaign: true,
        },
        ...getAllEvents().slice(0, 2),
      ];
      homeEventsGrid.innerHTML = previewItems
        .map(
          (item) => `
          <article class="product-card product-card--dark">
            <div class="product-media">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
              <span class="product-cat-tag">${item.isCampaign ? 'Featured Campaign' : escapeHtml(item.category || 'Event')}</span>
            </div>
            <div class="product-body">
              <div>
                <h3 class="product-title">${escapeHtml(item.title)}</h3>
                <p class="product-price">${escapeHtml(item.date)}</p>
                <p class="product-desc">${escapeHtml(item.description)}</p>
              </div>
              <div class="product-actions">
                <a href="#events" class="btn-ivory-outline js-scroll-link" style="width:100%">Learn More</a>
              </div>
            </div>
          </article>
        `
        )
        .join('');
    }
  }

  function renderShopFilters() {
    const container = document.getElementById('shop-category-filters');
    if (!container) return;
    container.innerHTML = CMS.shopCategories
      .map(
        (cat) => `
        <button type="button" class="filter-pill ${state.shopCategory === cat ? 'is-active' : ''}" data-shop-cat="${escapeHtml(cat)}">
          ${escapeHtml(cat)}
        </button>
      `
      )
      .join('');
  }

  function renderShopProducts() {
    const grid = document.getElementById('shop-products-grid');
    const empty = document.getElementById('shop-empty-state');
    if (!grid || !empty) return;

    const q = state.shopQuery.trim().toLowerCase();
    const filtered = CMS.products.filter((p) => {
      const matchCat = state.shopCategory === 'All' || p.category === state.shopCategory;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    if (filtered.length === 0) {
      grid.innerHTML = '';
      empty.hidden = false;
    } else {
      empty.hidden = true;
      grid.innerHTML = filtered.map((p) => createProductCardHtml(p, 'ivory')).join('');
    }
  }

  function renderStoryCategories() {
    const wrap = document.getElementById('story-categories-grid');
    if (!wrap) return;
    wrap.innerHTML = CMS.storyCategories
      .map(
        (cat) => `
        <button type="button" class="story-cat-card ${state.storyCategory === cat.id ? 'is-active' : ''}" data-story-cat="${escapeHtml(cat.id)}">
          <div class="story-cat-title">${escapeHtml(cat.label)}</div>
          <p class="story-cat-desc">${escapeHtml(cat.description)}</p>
        </button>
      `
      )
      .join('');
  }

  function renderStoriesGrid() {
    const grid = document.getElementById('stories-grid');
    if (!grid) return;
    const filtered = CMS.stories.filter(
      (s) => state.storyCategory === 'All' || s.category === state.storyCategory
    );
    grid.innerHTML = filtered
      .map(
        (story) => `
        <article class="story-card">
          <div class="story-cover">
            <img src="${escapeHtml(story.image)}" alt="${escapeHtml(story.title)}" loading="lazy" />
            <span class="story-sample-badge">${escapeHtml(story.publicationStatus)}</span>
          </div>
          <div class="story-body">
            <div>
              <div class="story-meta">
                <span>${escapeHtml(story.number)}</span>
                <span>·</span>
                <span>${escapeHtml(story.category)}</span>
              </div>
              <h3 class="story-title">${escapeHtml(story.title)}</h3>
              <p class="story-excerpt">${escapeHtml(story.excerpt)}</p>
            </div>
            <div>
              <button type="button" class="text-link-gold js-read-story" data-story-id="${escapeHtml(story.id)}">
                <span>Read the Story</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join('');
  }

  function renderCampaignBanner() {
    const box = document.getElementById('featured-campaign-box');
    if (!box) return;
    const featuredProducts = CMS.products.filter((p) =>
      state.campaign.featuredProductIds.includes(p.id)
    );

    box.innerHTML = `
      <div class="campaign-media">
        <img src="${escapeHtml(state.campaign.bannerImage)}" alt="${escapeHtml(state.campaign.title)}" loading="lazy" />
      </div>
      <div>
        <span class="eyebrow">${escapeHtml(state.campaign.status)}</span>
        <h3 class="display-heading" style="font-size: clamp(24px, 3vw, 36px); margin-top: 12px;">
          ${escapeHtml(state.campaign.title)}
        </h3>
        <p class="lead-copy" style="font-size: 15px;">
          ${escapeHtml(state.campaign.description)}
        </p>

        <div class="campaign-dates-box">
          <span><strong>Campaign Schedule:</strong> ${escapeHtml(state.campaign.datesLabel)}</span>
          <button type="button" id="toggle-campaign-editor-btn" class="btn-ivory-outline" style="padding: 6px 14px; font-size: 12.5px;">
            Edit Campaign Dates
          </button>
        </div>

        <div id="campaign-editor-panel" class="campaign-editor" hidden>
          <div class="form-grid-2">
            <div class="field-group">
              <label for="campaign-dates-input" class="field-label">Campaign Dates</label>
              <input id="campaign-dates-input" type="text" class="field-control" value="${escapeHtml(state.campaign.datesLabel)}" />
            </div>
            <div class="field-group">
              <label for="campaign-status-select" class="field-label">Campaign Status</label>
              <select id="campaign-status-select" class="field-control">
                <option value="Editable Campaign Template" ${state.campaign.status === 'Editable Campaign Template' ? 'selected' : ''}>Editable Campaign Template</option>
                <option value="Upcoming Seasonal Campaign" ${state.campaign.status === 'Upcoming Seasonal Campaign' ? 'selected' : ''}>Upcoming Seasonal Campaign</option>
                <option value="Active Seasonal Campaign" ${state.campaign.status === 'Active Seasonal Campaign' ? 'selected' : ''}>Active Seasonal Campaign</option>
                <option value="Archived Campaign" ${state.campaign.status === 'Archived Campaign' ? 'selected' : ''}>Archived Campaign</option>
              </select>
            </div>
          </div>
          <div style="display:flex; justify-content:flex-end; gap:8px;">
            <button type="button" id="save-campaign-btn" class="btn-gold" style="padding:8px 16px; font-size:12.5px;">Save Template</button>
          </div>
        </div>

        <div style="margin-top: 18px;">
          <p style="font-size:12.5px; color:var(--text-soft-grey); margin-bottom:8px;">Featured Campaign Pieces:</p>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            ${featuredProducts
              .map(
                (p) =>
                  `<button type="button" class="filter-pill js-view-product" data-product-id="${escapeHtml(p.id)}" style="border-color:rgba(245,242,236,0.24); color:#F5F2EC; padding:6px 14px; font-size:12.5px;">${escapeHtml(p.name)}</button>`
              )
              .join('')}
          </div>
        </div>

        <div class="cta-group" style="margin-top: 22px;">
          <a href="#shop" class="btn-gold js-scroll-link">Explore Collection</a>
          <button type="button" class="btn-ivory-outline js-open-cart-or-wa" data-wa-msg="Hello KraftLand and Beyond Ltd., I would like to inquire about the '${escapeHtml(state.campaign.title)}' campaign gifts.">
            Contact or Order
          </button>
        </div>
      </div>
    `;
  }

  function renderEventFilters() {
    const container = document.getElementById('event-category-filters');
    if (!container) return;
    container.innerHTML = CMS.eventCategories
      .map(
        (cat) => `
        <button type="button" class="filter-pill ${state.eventCategory === cat ? 'is-active' : ''}" data-event-cat="${escapeHtml(cat)}">
          ${escapeHtml(cat)}
        </button>
      `
      )
      .join('');
  }

  function renderEventsLists() {
    const upcomingGrid = document.getElementById('upcoming-events-grid');
    const pastGrid = document.getElementById('past-events-grid');
    if (!upcomingGrid || !pastGrid) return;

    const all = getAllEvents().filter(
      (evt) => state.eventCategory === 'All' || evt.category === state.eventCategory
    );

    const upcoming = all.filter((e) => e.status === 'upcoming');
    const past = all.filter((e) => e.status === 'past');

    upcomingGrid.innerHTML = upcoming.length
      ? upcoming
          .map(
            (evt) => `
          <article class="event-card">
            <div class="event-thumb">
              <img src="${escapeHtml(evt.image)}" alt="${escapeHtml(evt.title)}" loading="lazy" />
            </div>
            <div class="event-body">
              <div>
                <span style="font-size:12px; font-weight:600; color:#8E6E36;">${escapeHtml(evt.category)}</span>
                <h3 class="product-title" style="margin-top:6px;">${escapeHtml(evt.title)}</h3>
                <div class="event-meta-list">
                  <span><strong>Date:</strong> ${escapeHtml(evt.date)}</span>
                  <span><strong>Time:</strong> ${escapeHtml(evt.time || 'Configurable')}</span>
                  <span><strong>Venue:</strong> ${escapeHtml(evt.venue)}</span>
                </div>
                <p class="product-desc" style="margin-top:10px;">${escapeHtml(evt.description)}</p>
              </div>
              <div style="display:flex; gap:10px; flex-wrap:wrap; padding-top:12px; border-top:1px solid rgba(21,21,21,0.1);">
                <button type="button" class="btn-dark-pill js-register-event" data-event-title="${escapeHtml(evt.title)}" style="flex:1; padding:9px 14px; font-size:13px;">
                  Register Interest
                </button>
                <button type="button" class="btn-dark-outline js-archive-event" data-event-id="${escapeHtml(evt.id)}" style="padding:9px 14px; font-size:13px;" title="Move to Past Highlights">
                  Archive
                </button>
              </div>
            </div>
          </article>
        `
          )
          .join('')
      : `<div class="empty-state" style="grid-column:1/-1;">No upcoming events match this category filter yet.</div>`;

    pastGrid.innerHTML = past.length
      ? past
          .map(
            (evt) => `
          <article class="event-card">
            <div class="event-thumb">
              <img src="${escapeHtml(evt.image)}" alt="${escapeHtml(evt.title)}" loading="lazy" />
            </div>
            <div class="event-body">
              <div>
                <span style="font-size:12px; font-weight:600; color:#8E6E36;">${escapeHtml(evt.category)} · Highlight</span>
                <h3 class="product-title" style="margin-top:6px;">${escapeHtml(evt.title)}</h3>
                <p class="product-desc" style="margin-top:8px;">${escapeHtml(evt.description)}</p>
              </div>
              <div class="event-meta-list">
                <span>${escapeHtml(evt.date)} · ${escapeHtml(evt.venue)}</span>
              </div>
            </div>
          </article>
        `
          )
          .join('')
      : `<div class="empty-state" style="grid-column:1/-1;">No past highlights match this category filter.</div>`;
  }

  function renderServicesGrid() {
    const grid = document.getElementById('services-grid');
    if (!grid) return;
    grid.innerHTML = CMS.services
      .map(
        (srv) => `
        <article class="service-card">
          <div>
            <span class="service-num">${escapeHtml(srv.number)}</span>
            <h3 class="service-title">${escapeHtml(srv.title)}</h3>
            <p class="service-desc">${escapeHtml(srv.description)}</p>
          </div>
          <div>
            <button type="button" class="text-link-gold js-select-service" data-service="${escapeHtml(srv.dropdownValue)}">
              <span>Inquire About Service</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>
      `
      )
      .join('');
  }

  function renderSocialGallery() {
    const grid = document.getElementById('instagram-gallery-grid');
    if (!grid) return;
    grid.innerHTML = CMS.socialGallery
      .map(
        (tile) => `
        <a href="${escapeHtml(CMS.brand.instagramUrl)}" target="_blank" rel="noopener noreferrer" class="insta-tile" aria-label="${escapeHtml(tile.caption)}">
          <img src="${escapeHtml(tile.image)}" alt="${escapeHtml(tile.caption)}" loading="lazy" />
          <span class="insta-caption">${escapeHtml(tile.caption)}</span>
        </a>
      `
      )
      .join('');
  }

  /* ========================================================================
     4. CART & CHECKOUT WORKFLOW (No Fake Payment Confirmations)
     ======================================================================== */
  const cartDrawer = document.getElementById('cart-drawer');
  const cartBadge = document.getElementById('cart-badge');

  function updateCartBadge() {
    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartBadge) {
      cartBadge.textContent = String(totalQty);
      cartBadge.hidden = totalQty === 0;
    }
  }

  function addToCart(productId, qty = 1) {
    const product = CMS.products.find((p) => p.id === productId);
    if (!product) return;
    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ id: productId, qty });
    }
    saveCart();
    renderCartDrawer();
    openOverlay(cartDrawer);
  }

  function renderCartDrawer() {
    const listEl = document.getElementById('cart-items-list');
    const emptyEl = document.getElementById('cart-empty-state');
    const summaryEl = document.getElementById('cart-checkout-section');
    const countEl = document.getElementById('cart-summary-count');
    const totalEl = document.getElementById('cart-summary-total');
    const waOrderBtn = document.getElementById('cart-wa-order-btn');

    if (!listEl || !emptyEl || !summaryEl) return;

    if (state.cart.length === 0) {
      listEl.innerHTML = '';
      emptyEl.hidden = false;
      summaryEl.hidden = true;
      return;
    }

    emptyEl.hidden = true;
    summaryEl.hidden = false;

    let totalItems = 0;
    let hasPricedTotal = true;
    let numericTotal = 0;
    const summaryLines = [];

    listEl.innerHTML = state.cart
      .map((entry) => {
        const product = CMS.products.find((p) => p.id === entry.id);
        if (!product) return '';
        totalItems += entry.qty;
        if (typeof product.price === 'number') {
          numericTotal += product.price * entry.qty;
        } else {
          hasPricedTotal = false;
        }
        summaryLines.push(`- ${product.name} (Qty: ${entry.qty}) [${formatPrice(product)}]`);

        return `
          <div class="cart-item-row">
            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" class="cart-item-thumb" />
            <div style="flex:1; min-width:0;">
              <div style="font-size:14px; font-weight:500; color:#F5F2EC;">${escapeHtml(product.name)}</div>
              <div style="font-size:12px; color:#C6A46A; margin-top:2px;">${escapeHtml(formatPrice(product))}</div>
              <div style="display:flex; align-items:center; justify-content:space-between; margin-top:8px;">
                <div class="qty-stepper">
                  <button type="button" class="js-cart-dec" data-product-id="${escapeHtml(product.id)}" aria-label="Decrease quantity">−</button>
                  <span>${entry.qty}</span>
                  <button type="button" class="js-cart-inc" data-product-id="${escapeHtml(product.id)}" aria-label="Increase quantity">+</button>
                </div>
                <button type="button" class="js-cart-remove" data-product-id="${escapeHtml(product.id)}" style="background:none; border:none; color:#B8B8B8; font-size:12px; cursor:pointer;">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    if (countEl) countEl.textContent = `${totalItems} item${totalItems === 1 ? '' : 's'}`;
    if (totalEl) {
      totalEl.textContent = hasPricedTotal
        ? `RWF ${numericTotal.toLocaleString()}`
        : 'Quote / Price on request';
    }
    if (waOrderBtn) {
      const msg = `Hello KraftLand and Beyond Ltd., I would like to request an order for:\n${summaryLines.join('\n')}`;
      waOrderBtn.href = buildWhatsAppUrl(msg);
    }
  }

  /* ========================================================================
     5. MODALS & OVERLAYS (Product Detail, Story Reader, Search, Event Reg, Menu)
     ======================================================================== */
  function openOverlay(el) {
    if (!el) return;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
  }

  function closeOverlay(el) {
    if (!el) return;
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
  }

  const productModal = document.getElementById('product-detail-modal');
  function openProductDetail(productId) {
    const product = CMS.products.find((p) => p.id === productId);
    const body = document.getElementById('product-detail-content');
    if (!product || !body || !productModal) return;

    const relatedStory = CMS.stories.find((s) => s.id === product.relatedStoryId);

    body.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px;">
        <div>
          <span class="eyebrow">${escapeHtml(product.category)}</span>
          <h2 class="modal-title" style="margin-top:8px; font-size:26px;">${escapeHtml(product.name)}</h2>
          <p style="margin-top:6px; font-size:15px; font-weight:600; color:var(--gold);">${escapeHtml(formatPrice(product))}</p>
        </div>
        <button type="button" class="icon-close-btn js-close-modal" aria-label="Close product details">✕</button>
      </div>

      <div class="product-detail-grid">
        <div>
          <div style="border-radius:16px; overflow:hidden; aspect-ratio:4/3; border:1px solid var(--border-dark);">
            <img id="detail-main-img" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" style="width:100%; height:100%; object-fit:cover;" />
          </div>
          <div style="display:flex; gap:10px; margin-top:10px;">
            ${(product.gallery || [product.image])
              .map(
                (src, idx) => `
              <button type="button" class="js-switch-gallery" data-src="${escapeHtml(src)}" style="width:72px; height:54px; border-radius:8px; overflow:hidden; border:1px solid ${idx === 0 ? 'var(--gold)' : 'var(--border-dark)'}; cursor:pointer; padding:0; background:none;">
                <img src="${escapeHtml(src)}" alt="" style="width:100%; height:100%; object-fit:cover;" />
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div>
          <p style="font-size:14.5px; line-height:1.65; color:var(--text-warm-white);">${escapeHtml(product.fullDescription)}</p>

          <div class="detail-meta-table">
            <div><strong style="color:var(--gold);">Material:</strong> <span style="color:var(--text-soft-grey);">${escapeHtml(product.material)}</span></div>
            <div><strong style="color:var(--gold);">Dimensions:</strong> <span style="color:var(--text-soft-grey);">${escapeHtml(product.dimensions)}</span></div>
            <div><strong style="color:var(--gold);">Cultural Significance:</strong> <span style="color:var(--text-soft-grey);">${escapeHtml(product.culturalHistory)}</span></div>
          </div>

          <div class="story-behind-box">
            <h3 style="font-family:var(--font-heading); font-size:16px; font-weight:600; color:var(--gold);">The Story Behind This Piece.</h3>
            <p style="margin-top:8px; font-size:13.5px; line-height:1.6; color:var(--text-warm-white);">${escapeHtml(product.storyBehindPiece)}</p>
            ${
              relatedStory
                ? `<button type="button" class="text-link-gold js-read-story" data-story-id="${escapeHtml(relatedStory.id)}" style="margin-top:10px;">Explore Related Story: ${escapeHtml(relatedStory.title)} →</button>`
                : ''
            }
          </div>

          <div style="margin-top:20px; display:flex; flex-wrap:wrap; align-items:center; gap:12px;">
            <div class="qty-stepper">
              <button type="button" id="detail-qty-dec" aria-label="Decrease quantity">−</button>
              <span id="detail-qty-val">1</span>
              <button type="button" id="detail-qty-inc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" id="detail-add-cart-btn" class="btn-gold" style="flex:1;">Add to Cart</button>
            <a href="${escapeHtml(buildWhatsAppUrl(`Hello KraftLand and Beyond Ltd., I would like to order / inquire about: ${product.name} (${product.category}).`))}" target="_blank" rel="noopener noreferrer" class="btn-ivory-outline" style="flex:1;">
              Order via WhatsApp
            </a>
          </div>
        </div>
      </div>
    `;

    let detailQty = 1;
    const qtyValEl = document.getElementById('detail-qty-val');
    document.getElementById('detail-qty-dec').addEventListener('click', () => {
      if (detailQty > 1) {
        detailQty--;
        qtyValEl.textContent = String(detailQty);
      }
    });
    document.getElementById('detail-qty-inc').addEventListener('click', () => {
      detailQty++;
      qtyValEl.textContent = String(detailQty);
    });
    document.getElementById('detail-add-cart-btn').addEventListener('click', () => {
      closeOverlay(productModal);
      addToCart(product.id, detailQty);
    });

    body.querySelectorAll('.js-switch-gallery').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('detail-main-img').src = btn.dataset.src;
      });
    });

    openOverlay(productModal);
  }

  const storyModal = document.getElementById('story-reader-modal');
  function openStoryReader(storyId) {
    const story = CMS.stories.find((s) => s.id === storyId);
    const body = document.getElementById('story-reader-content');
    if (!story || !body || !storyModal) return;

    const relatedProducts = CMS.products.filter((p) => story.relatedProductIds.includes(p.id));
    const relatedStories = CMS.stories.filter((s) => s.id !== story.id).slice(0, 2);

    body.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px;">
        <div>
          <span class="eyebrow">${escapeHtml(story.number)} · ${escapeHtml(story.category)}</span>
          <h2 class="modal-title" style="margin-top:8px; font-size:28px;">${escapeHtml(story.title)}</h2>
          <p style="margin-top:6px; font-size:12.5px; color:var(--gold);">${escapeHtml(story.publicationStatus)} · ${escapeHtml(story.date)} · ${escapeHtml(story.author)}</p>
        </div>
        <button type="button" class="icon-close-btn js-close-modal" aria-label="Close story">✕</button>
      </div>

      <div style="margin-top:18px; border-radius:16px; overflow:hidden; aspect-ratio:16/9; border:1px solid var(--border-dark);">
        <img src="${escapeHtml(story.image)}" alt="${escapeHtml(story.title)}" style="width:100%; height:100%; object-fit:cover;" />
      </div>

      <div style="margin-top:22px; display:grid; gap:14px; font-size:15.5px; line-height:1.75; color:var(--text-warm-white);">
        ${story.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
      </div>

      <div style="margin-top:22px; display:flex; flex-wrap:wrap; gap:10px; align-items:center; padding-top:16px; border-top:1px solid var(--border-dark);">
        <span style="font-size:13px; color:var(--text-soft-grey);">Share Story:</span>
        <button type="button" class="btn-ivory-outline js-copy-story-link" style="padding:7px 14px; font-size:12.5px;">Copy Link</button>
        <a href="${escapeHtml(buildWhatsAppUrl(`Discover this cultural story from KraftLand and Beyond Ltd.: "${story.title}"`))}" target="_blank" rel="noopener noreferrer" class="btn-ivory-outline" style="padding:7px 14px; font-size:12.5px;">Share on WhatsApp</a>
        <span id="story-copy-feedback" style="font-size:12.5px; color:var(--gold);" hidden>Link copied</span>
      </div>

      ${
        relatedProducts.length
          ? `<div style="margin-top:26px;">
              <h3 style="font-family:var(--font-heading); font-size:16px; color:var(--gold); margin-bottom:12px;">Explore Related Pieces in Our Shop</h3>
              <div class="form-grid-2">
                ${relatedProducts
                  .map(
                    (p) => `
                  <div style="display:flex; gap:12px; align-items:center; padding:12px; border-radius:14px; border:1px solid var(--border-dark); background:var(--bg-charcoal);">
                    <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" style="width:60px; height:60px; border-radius:10px; object-fit:cover;" />
                    <div style="flex:1;">
                      <div style="font-size:14px; font-weight:500;">${escapeHtml(p.name)}</div>
                      <button type="button" class="text-link-gold js-view-product" data-product-id="${escapeHtml(p.id)}" style="margin-top:4px; font-size:12.5px;">View Product →</button>
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }

      <div style="margin-top:26px;">
        <h3 style="font-family:var(--font-heading); font-size:16px; color:var(--gold); margin-bottom:12px;">Related Editorial Stories</h3>
        <div class="form-grid-2">
          ${relatedStories
            .map(
              (rs) => `
            <button type="button" class="story-cat-card js-read-story" data-story-id="${escapeHtml(rs.id)}">
              <div class="story-cat-title">${escapeHtml(rs.number)} · ${escapeHtml(rs.category)}</div>
              <div style="margin-top:6px; font-size:14.5px; font-weight:500;">${escapeHtml(rs.title)}</div>
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    const copyBtn = body.querySelector('.js-copy-story-link');
    const copyFeedback = document.getElementById('story-copy-feedback');
    if (copyBtn && copyFeedback) {
      copyBtn.addEventListener('click', () => {
        const url = `${window.location.origin}${window.location.pathname}#stories`;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(url).catch(() => {});
        }
        copyFeedback.hidden = false;
      });
    }

    openOverlay(storyModal);
  }

  /* ========================================================================
     6. EVENT DELEGATION & INTERACTIVE HANDLERS
     ======================================================================== */
  const menuDrawer = document.getElementById('menu-drawer');
  const searchModal = document.getElementById('search-modal');
  const eventRegModal = document.getElementById('event-register-modal');

  function scrollToTarget(selectorOrId) {
    const id = selectorOrId.replace(/^#/, '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  document.addEventListener('click', (e) => {
    const closeBtn = e.target.closest('.js-close-modal');
    if (closeBtn) {
      const backdrop = closeBtn.closest('.overlay-backdrop');
      if (backdrop) closeOverlay(backdrop);
      return;
    }

    if (e.target.classList.contains('overlay-backdrop')) {
      closeOverlay(e.target);
      return;
    }

    const scrollLink = e.target.closest('.js-scroll-link');
    if (scrollLink && scrollLink.getAttribute('href')?.startsWith('#')) {
      e.preventDefault();
      closeOverlay(menuDrawer);
      scrollToTarget(scrollLink.getAttribute('href'));
      return;
    }

    const navTarget = e.target.closest('[data-nav-target]');
    if (navTarget) {
      e.preventDefault();
      const map = {
        Home: 'home',
        Shop: 'shop',
        'Our Stories': 'stories',
        Events: 'events',
        Services: 'services',
      };
      const key = navTarget.dataset.navTarget;
      closeOverlay(menuDrawer);
      if (map[key]) scrollToTarget(map[key]);
      setActiveNav(key);
      return;
    }

    const viewProd = e.target.closest('.js-view-product');
    if (viewProd) {
      closeOverlay(storyModal);
      closeOverlay(searchModal);
      openProductDetail(viewProd.dataset.productId);
      return;
    }

    const addCart = e.target.closest('.js-add-cart');
    if (addCart) {
      addToCart(addCart.dataset.productId, 1);
      return;
    }

    const cartInc = e.target.closest('.js-cart-inc');
    if (cartInc) {
      const item = state.cart.find((i) => i.id === cartInc.dataset.productId);
      if (item) {
        item.qty++;
        saveCart();
        renderCartDrawer();
      }
      return;
    }

    const cartDec = e.target.closest('.js-cart-dec');
    if (cartDec) {
      const idx = state.cart.findIndex((i) => i.id === cartDec.dataset.productId);
      if (idx > -1) {
        if (state.cart[idx].qty > 1) state.cart[idx].qty--;
        else state.cart.splice(idx, 1);
        saveCart();
        renderCartDrawer();
      }
      return;
    }

    const cartRemove = e.target.closest('.js-cart-remove');
    if (cartRemove) {
      state.cart = state.cart.filter((i) => i.id !== cartRemove.dataset.productId);
      saveCart();
      renderCartDrawer();
      return;
    }

    const shopCatBtn = e.target.closest('[data-shop-cat]');
    if (shopCatBtn) {
      state.shopCategory = shopCatBtn.dataset.shopCat;
      renderShopFilters();
      renderShopProducts();
      return;
    }

    const storyCatBtn = e.target.closest('[data-story-cat]');
    if (storyCatBtn) {
      state.storyCategory = storyCatBtn.dataset.storyCat;
      renderStoryCategories();
      renderStoriesGrid();
      return;
    }

    const readStoryBtn = e.target.closest('.js-read-story');
    if (readStoryBtn) {
      closeOverlay(productModal);
      closeOverlay(searchModal);
      openStoryReader(readStoryBtn.dataset.storyId);
      return;
    }

    const eventCatBtn = e.target.closest('[data-event-cat]');
    if (eventCatBtn) {
      state.eventCategory = eventCatBtn.dataset.eventCat;
      renderEventFilters();
      renderEventsLists();
      return;
    }

    if (e.target.id === 'toggle-campaign-editor-btn') {
      const panel = document.getElementById('campaign-editor-panel');
      if (panel) panel.hidden = !panel.hidden;
      return;
    }

    if (e.target.id === 'save-campaign-btn') {
      const datesVal = document.getElementById('campaign-dates-input')?.value.trim();
      const statusVal = document.getElementById('campaign-status-select')?.value;
      if (datesVal) state.campaign.datesLabel = datesVal;
      if (statusVal) state.campaign.status = statusVal;
      try {
        localStorage.setItem(
          STORAGE_KEYS.campaign,
          JSON.stringify({ datesLabel: state.campaign.datesLabel, status: state.campaign.status })
        );
      } catch {}
      renderCampaignBanner();
      renderHomeDynamic();
      return;
    }

    const regEventBtn = e.target.closest('.js-register-event');
    if (regEventBtn) {
      const titleInput = document.getElementById('event-reg-title');
      const heading = document.getElementById('event-reg-heading');
      if (titleInput) titleInput.value = regEventBtn.dataset.eventTitle;
      if (heading) heading.textContent = `Register Interest — ${regEventBtn.dataset.eventTitle}`;
      document.getElementById('event-reg-success').hidden = true;
      document.getElementById('event-reg-form').hidden = false;
      openOverlay(eventRegModal);
      return;
    }

    const archiveBtn = e.target.closest('.js-archive-event');
    if (archiveBtn) {
      const id = archiveBtn.dataset.eventId;
      const customMatch = state.customEvents.find((ev) => ev.id === id);
      if (customMatch) {
        customMatch.status = 'past';
        try {
          localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(state.customEvents));
        } catch {}
      } else {
        const cmsMatch = CMS.events.find((ev) => ev.id === id);
        if (cmsMatch) cmsMatch.status = 'past';
      }
      renderEventsLists();
      return;
    }

    const selectServiceBtn = e.target.closest('.js-select-service');
    if (selectServiceBtn) {
      closeOverlay(searchModal);
      const select = document.getElementById('srv-interest');
      if (select) select.value = selectServiceBtn.dataset.service;
      scrollToTarget('service-inquiry-section');
      return;
    }

    const openWaBtn = e.target.closest('.js-open-cart-or-wa');
    if (openWaBtn) {
      window.open(buildWhatsAppUrl(openWaBtn.dataset.waMsg), '_blank', 'noopener,noreferrer');
    }
  });

  // Top Header Controls
  document.getElementById('open-menu-btn')?.addEventListener('click', () => openOverlay(menuDrawer));
  document.getElementById('open-cart-btn')?.addEventListener('click', () => {
    renderCartDrawer();
    openOverlay(cartDrawer);
  });
  document.getElementById('shop-open-bag-btn')?.addEventListener('click', () => {
    renderCartDrawer();
    openOverlay(cartDrawer);
  });
  document.getElementById('open-search-btn')?.addEventListener('click', () => {
    openOverlay(searchModal);
    setTimeout(() => document.getElementById('global-search-input')?.focus(), 50);
  });

  // Hero "SHOP NOW" preserves shopping/inquiry entry seamlessly
  document.querySelectorAll('.js-hero-shop').forEach((btn) => {
    btn.addEventListener('click', () => scrollToTarget('shop'));
  });

  // Shop live search input
  document.getElementById('shop-search-input')?.addEventListener('input', (e) => {
    state.shopQuery = e.target.value;
    renderShopProducts();
  });

  // Global Search Modal logic
  const globalSearchInput = document.getElementById('global-search-input');
  const globalSearchResults = document.getElementById('global-search-results');
  globalSearchInput?.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (!q) {
      globalSearchResults.innerHTML =
        '<p style="color:var(--text-soft-grey); font-size:13.5px;">Type a keyword to search products, stories, events, or services.</p>';
      return;
    }
    const prodHits = CMS.products
      .filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
      .map(
        (p) =>
          `<button type="button" class="drawer-link-btn js-view-product" data-product-id="${escapeHtml(p.id)}"><span>Shop · ${escapeHtml(p.name)}</span><span>→</span></button>`
      );
    const storyHits = CMS.stories
      .filter((s) => s.title.toLowerCase().includes(q) || s.category.toLowerCase().includes(q))
      .map(
        (s) =>
          `<button type="button" class="drawer-link-btn js-read-story" data-story-id="${escapeHtml(s.id)}"><span>Story · ${escapeHtml(s.title)}</span><span>→</span></button>`
      );
    const serviceHits = CMS.services
      .filter((sv) => sv.title.toLowerCase().includes(q) || sv.description.toLowerCase().includes(q))
      .map(
        (sv) =>
          `<button type="button" class="drawer-link-btn js-select-service" data-service="${escapeHtml(sv.dropdownValue)}"><span>Service · ${escapeHtml(sv.title)}</span><span>→</span></button>`
      );

    const allHits = [...prodHits, ...storyHits, ...serviceHits];
    globalSearchResults.innerHTML = allHits.length
      ? allHits.join('')
      : '<p style="color:var(--text-soft-grey); font-size:13.5px;">No matching items found.</p>';
  });

  /* ========================================================================
     7. FORM VALIDATIONS (Cart Order Request, Event CMS, Event Reg, Service Inquiry, Newsletter)
     ======================================================================== */
  // Cart Order Request Form
  document.getElementById('cart-checkout-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const cname = document.getElementById('checkout-name').value.trim();
    const cemail = document.getElementById('checkout-email').value.trim();
    const cphone = document.getElementById('checkout-phone').value.trim();
    const caddr = document.getElementById('checkout-address').value.trim();
    const errEl = document.getElementById('checkout-error');
    const okEl = document.getElementById('checkout-success');

    if (!cname || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cemail) || !cphone || !caddr) {
      errEl.textContent = 'Please complete your name, valid email, phone/WhatsApp, and delivery details.';
      errEl.hidden = false;
      return;
    }
    errEl.hidden = true;
    okEl.innerHTML = `
      <strong>Order Request Prepared (Pending Payment Integration)</strong><br/>
      Thank you, ${escapeHtml(cname)}. Payment gateway integration is not yet connected on this static build—please use the <strong>Order via WhatsApp</strong> button below to transmit your cart directly to our Kigali team (${escapeHtml(CMS.brand.phones[0].display)}).
    `;
    okEl.hidden = false;
  });

  // Event Management: Publish New Event Template
  document.getElementById('toggle-event-cms-btn')?.addEventListener('click', () => {
    const form = document.getElementById('event-cms-form');
    if (form) form.hidden = !form.hidden;
  });

  document.getElementById('event-cms-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('cms-evt-title').value.trim();
    const category = document.getElementById('cms-evt-cat').value;
    const date = document.getElementById('cms-evt-date').value.trim();
    const venue = document.getElementById('cms-evt-venue').value.trim();
    const desc = document.getElementById('cms-evt-desc').value.trim();
    const err = document.getElementById('cms-evt-error');

    if (!title || !date || !venue || !desc) {
      err.textContent = 'Please fill in title, date, venue, and description to publish an event.';
      err.hidden = false;
      return;
    }
    err.hidden = true;
    state.customEvents.unshift({
      id: `evt-custom-${Date.now()}`,
      title,
      category,
      date,
      time: 'Schedule Confirmed',
      venue,
      description: desc,
      image: 'assets/cultural-events.jpg',
      status: 'upcoming',
      isTemplate: false,
    });
    try {
      localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(state.customEvents));
    } catch {}
    e.target.reset();
    e.target.hidden = true;
    renderEventsLists();
    renderHomeDynamic();
  });

  // Event Interest Registration Form
  document.getElementById('event-reg-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('event-reg-name').value.trim();
    const email = document.getElementById('event-reg-email').value.trim();
    const err = document.getElementById('event-reg-error');
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      err.textContent = 'Please enter your name and a valid email address.';
      err.hidden = false;
      return;
    }
    err.hidden = true;
    document.getElementById('event-reg-form').hidden = true;
    document.getElementById('event-reg-success').hidden = false;
  });

  // Service Inquiry Form
  document.getElementById('service-inquiry-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fullName = document.getElementById('srv-name').value.trim();
    const email = document.getElementById('srv-email').value.trim();
    const phone = document.getElementById('srv-phone').value.trim();
    const service = document.getElementById('srv-interest').value;
    const details = document.getElementById('srv-details').value.trim();
    const err = document.getElementById('srv-error');
    const ok = document.getElementById('srv-success');

    if (!fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !phone || !details) {
      err.textContent = 'Please complete your full name, valid email address, phone number, and requirements.';
      err.hidden = false;
      return;
    }
    err.hidden = true;
    const company = document.getElementById('srv-company').value.trim();
    const waText = `Service Inquiry (${service}) from ${fullName}${company ? ` (${company})` : ''}: ${details} | Contact: ${email}, ${phone}`;
    ok.innerHTML = `
      <strong>Inquiry Ready for Submission</strong><br/>
      Thank you, ${escapeHtml(fullName)}. Your request for <strong>${escapeHtml(service)}</strong> has been validated. To connect immediately with our team before a backend email endpoint is wired, you may <a href="${escapeHtml(buildWhatsAppUrl(waText))}" target="_blank" rel="noopener noreferrer" style="color:var(--gold); text-decoration:underline;">send this inquiry directly via WhatsApp</a>.
    `;
    ok.hidden = false;
    e.target.reset();
  });

  // Newsletter Form
  document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('newsletter-email');
    const msg = document.getElementById('newsletter-feedback');
    const email = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      msg.textContent = 'Please enter a valid email address.';
      msg.style.color = '#f87171';
      msg.hidden = false;
      return;
    }
    msg.textContent = `Subscription preference recorded for ${email}. Connect your ESP (Mailchimp/Resend) webhook in app.js to activate live dispatch.`;
    msg.style.color = 'var(--gold)';
    msg.hidden = false;
    input.value = '';
  });

  // Editable Footer Email Field
  const footerEmailDisplay = document.getElementById('footer-email-display');
  const footerEmailEditBtn = document.getElementById('footer-email-edit-btn');
  const footerEmailEditor = document.getElementById('footer-email-editor');
  const footerEmailInput = document.getElementById('footer-email-input');

  function syncOfficialEmailUI() {
    if (footerEmailDisplay) footerEmailDisplay.textContent = state.officialEmail;
    if (footerEmailInput) footerEmailInput.value = state.officialEmail;
  }

  footerEmailEditBtn?.addEventListener('click', () => {
    if (footerEmailEditor) footerEmailEditor.hidden = !footerEmailEditor.hidden;
  });

  document.getElementById('footer-email-save-btn')?.addEventListener('click', () => {
    const val = footerEmailInput.value.trim();
    if (val) {
      state.officialEmail = val;
      try {
        localStorage.setItem(STORAGE_KEYS.email, val);
      } catch {}
      syncOfficialEmailUI();
    }
    if (footerEmailEditor) footerEmailEditor.hidden = true;
  });

  // Escape Key closes active overlays
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.overlay-backdrop.is-open').forEach((el) => closeOverlay(el));
    }
  });

  /* ========================================================================
     8. ACTIVE NAV TRACKING & REVEAL-ON-SCROLL OBSERVERS
     ======================================================================== */
  const navButtons = document.querySelectorAll('[data-nav-target]');
  function setActiveNav(navKey) {
    navButtons.forEach((btn) => {
      if (btn.classList.contains('brand-link')) return;
      btn.classList.toggle('is-active', btn.dataset.navTarget === navKey);
    });
  }

  function initObservers() {
    const reveals = document.querySelectorAll('.reveal');
    const trackedSections = document.querySelectorAll('[data-nav-section]');

    if ('IntersectionObserver' in window) {
      const revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.classList.add('is-visible');
          });
        },
        { threshold: 0.1 }
      );
      reveals.forEach((el) => revealObs.observe(el));

      const navObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && entry.target.dataset.navSection) {
              setActiveNav(entry.target.dataset.navSection);
            }
          });
        },
        { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
      );
      trackedSections.forEach((sec) => navObs.observe(sec));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }
  }

  /* ========================================================================
     9. INITIALIZE ALL VIEWS
     ======================================================================== */
  renderHomeDynamic();
  renderShopFilters();
  renderShopProducts();
  renderStoryCategories();
  renderStoriesGrid();
  renderCampaignBanner();
  renderEventFilters();
  renderEventsLists();
  renderServicesGrid();
  renderSocialGallery();
  updateCartBadge();
  syncOfficialEmailUI();
  initObservers();
})();

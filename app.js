(function () {
  const view = document.createElement('div');
  view.id = 'standalone-view';
  document.body.appendChild(view);

  const modalBackdrop = document.createElement('div');
  modalBackdrop.className = 'sv-modal-backdrop';
  modalBackdrop.innerHTML = '<div class="sv-modal" role="dialog" aria-modal="true"></div>';
  document.body.appendChild(modalBackdrop);
  const modal = modalBackdrop.querySelector('.sv-modal');

  const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function parseListings() {
    const seen = new Set();
    const result = [];
    document.querySelectorAll('a[href^="#!/rooms/"]').forEach((a) => {
      const route = a.getAttribute('href').slice(2);
      const id = (route.match(/^\/rooms\/([^?]+)/) || [])[1];
      if (!id || seen.has(id)) return;
      seen.add(id);
      const card = a.parentElement;
      const img = card.querySelector('img');
      const text = card.innerText.replace(/\u00a0/g, ' ').trim().split('\n').map((s) => s.trim()).filter(Boolean);
      const title = text[0] || 'Stay';
      const priceLine = (text.find((t) => /KSh/.test(t)) || '').trim();
      const nightsLine = (text.find((t) => /night/i.test(t) && !/KSh/.test(t)) || '').trim();
      const ratingLine = (text.find((t) => /out of 5|average rating/i.test(t)) || '').trim();
      const rating = (ratingLine.match(/[\d.]+/) || [])[0] || '';
      const badge = text.find((t) => /Guest favorite|Superhost/i.test(t)) || '';
      const where = title.replace(/^(Room|Apartment|Villa|Home|Bungalow|Cabin|Cottage|House|Tiny home|Loft|Hotel room|Farm stay) in\s*/i, '') || 'Kenya';
      const type = (title.match(/^([A-Za-z ]+?) in\s/) || [])[1] || 'Home';
      result.push({
        id, route, href: a.getAttribute('href'),
        image: img ? img.getAttribute('src') : '',
        title, where, type, priceLine, nightsLine, rating, badge,
        checkIn: (route.match(/check_in=([\d-]+)/) || [])[1] || '2027-01-01',
        checkOut: (route.match(/check_out=([\d-]+)/) || [])[1] || '2027-01-03',
        photoId: (route.match(/photo_id=(\d+)/) || [])[1] || ''
      });
    });
    return result;
  }

  let listings = [];
  function ensureListings() {
    if (!listings.length) listings = parseListings();
    return listings;
  }

  function topbar(title) {
    return `<div class="sv-topbar">
      <button class="sv-icon-btn sv-back" data-sv-back aria-label="Back"></button>
      <div class="sv-topbar-title">${esc(title)}</div>
      <button class="sv-icon-btn sv-close" data-sv-close aria-label="Close"></button>
    </div>`;
  }

  function openView(html, title) {
    view.innerHTML = topbar(title || 'Airbnb') + html;
    view.classList.add('open');
    view.scrollTop = 0;
    window.scrollTo(0, 0);
  }

  function closeView() {
    view.classList.remove('open');
    view.innerHTML = '';
    modalBackdrop.classList.remove('open');
    if (location.hash.startsWith('#!')) history.replaceState(null, '', location.pathname + location.search);
  }

  function showModal(html) {
    modal.innerHTML = html;
    modalBackdrop.classList.add('open');
  }
  function closeModal() { modalBackdrop.classList.remove('open'); }

  function cardHtml(item) {
    return `<a class="sv-card" href="${esc(item.href)}">
      <img class="sv-card-img" src="${esc(item.image)}" alt="${esc(item.title)}">
      <div class="sv-card-title">${esc(item.title)}</div>
      <div class="sv-card-sub">${esc(item.where)}</div>
      <div class="sv-card-price">${esc(item.priceLine)} <span>${esc(item.nightsLine)}</span></div>
      <div class="sv-card-rating">${item.rating ? '&#9733; <b>' + esc(item.rating) + '</b>' : ''} ${esc(item.badge)}</div>
    </a>`;
  }

  function renderListingDetail(id) {
    const all = ensureListings();
    const item = all.find((x) => x.id === id) || all[0];
    if (!item) return openView(infoContent('/rooms'), 'Rooms');
    const extras = all.filter((x) => x.id !== item.id).slice(0, 4);
    const galleryImages = [item.image, ...extras.map((x) => x.image), ...all.slice(0, 3).map((x) => x.image)].filter(Boolean).slice(0, 5);
    const mainImg = galleryImages[0];
    const sideImgs = galleryImages.slice(1, 5);
    const nightly = (() => {
      const m = item.priceLine.match(/([\d,]+)/);
      const nights = (item.nightsLine.match(/(\d+)/) || [])[1];
      if (!m) return item.priceLine;
      const total = Number(m[1].replace(/,/g, ''));
      const n = Number(nights || 2);
      return 'KSh ' + Math.round(total / n).toLocaleString('en-US');
    })();
    const html = `<div class="sv-container">
      <div class="sv-gallery">
        <img class="sv-gallery-main" src="${esc(mainImg)}" alt="${esc(item.title)}">
        <div class="sv-gallery-side">${sideImgs.map((s) => `<img src="${esc(s)}" alt="">`).join('')}</div>
      </div>
      <div class="sv-detail-grid">
        <div>
          <h1 class="sv-h1">${esc(item.title)}</h1>
          <p class="sv-sub">${esc(item.where)} &middot; ${item.rating ? '&#9733; ' + esc(item.rating) + ' out of 5' : 'New listing'} ${esc(item.badge)}</p>
          <div class="sv-host-row">
            <img class="sv-avatar" src="images/asset-041.png" alt="Host">
            <div><div class="sv-host-name">Hosted by Airbnb community</div><div class="sv-host-sub">Superhost &middot; 4.9 rating &middot; Responds within an hour</div></div>
          </div>
          <div class="sv-features">
            <div class="sv-feature">&#127968; Entire ${esc(item.type.toLowerCase())}</div>
            <div class="sv-feature">&#128101; Up to 4 guests</div>
            <div class="sv-feature">&#128736; Self check-in</div>
            <div class="sv-feature">&#10024; ${esc(item.badge || 'Guest favorite')}</div>
          </div>
          <p class="sv-desc">Enjoy a comfortable stay at this ${esc(item.title.toLowerCase())} in ${esc(item.where)}, featuring thoughtful touches, bright living spaces, and everything you need for a relaxing getaway. Guests consistently praise the location, cleanliness, and warm hospitality.</p>
          <h2 class="sv-section-title">What this place offers</h2>
          <div class="sv-amenities">
            <div class="sv-amenity">Wifi</div><div class="sv-amenity">Kitchen</div>
            <div class="sv-amenity">Free parking</div><div class="sv-amenity">Air conditioning</div>
            <div class="sv-amenity">Washer</div><div class="sv-amenity">Dedicated workspace</div>
            <div class="sv-amenity">TV</div><div class="sv-amenity">Patio or balcony</div>
          </div>
          <p class="sv-desc" style="color:#717171">Listing ID: ${esc(item.id)} &middot; Photos and details are shown locally in this standalone site.</p>
        </div>
        <aside class="sv-booking">
          <div class="sv-price">${esc(nightly)} <span>night</span></div>
          <div class="sv-rating">${item.rating ? '&#9733; <b>' + esc(item.rating) + '</b> &middot; ' : ''}${esc(item.badge || 'Guest favorite')}</div>
          <div class="sv-field"><label>Check-in</label><input type="date" value="${esc(item.checkIn)}"></div>
          <div class="sv-field"><label>Check-out</label><input type="date" value="${esc(item.checkOut)}"></div>
          <div class="sv-field"><label>Guests</label><select><option>1 guest</option><option selected>2 guests</option><option>3 guests</option><option>4 guests</option></select></div>
          <button class="sv-reserve" data-sv-reserve>Reserve</button>
          <p class="sv-note">You won't be charged yet</p>
        </aside>
      </div>
      <h2 class="sv-section-title" style="margin-top:56px">More places to stay</h2>
      <div class="sv-grid">${extras.map(cardHtml).join('')}</div>
    </div>`;
    openView(html, item.title);
  }

  function routeLabel(route) {
    const clean = decodeURIComponent(route.replace(/^#!\/?/, '').split('?')[0]);
    return clean.split('/').filter(Boolean).map((s) => s.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())).join(' / ') || 'Airbnb';
  }

  function renderResults(route) {
    const all = ensureListings();
    const q = decodeURIComponent((route.match(/[?&]q=([^&]*)/) || [])[1] || '').toLowerCase().trim();
    const isExperiences = /experiences/i.test(route);
    const isServices = /services/i.test(route);
    const path = route.replace(/^#!\/?/, '').split('?')[0];
    const place = (path.match(/^\/?s\/([^/]+)/) || path.match(/^([^/]+)\/stays/) || [])[1] || '';
    const placeName = decodeURIComponent(place).replace(/-/g, ' ');

    let filtered = all;
    if (q) filtered = all.filter((x) => (x.title + ' ' + x.where + ' ' + x.type).toLowerCase().includes(q));
    else if (placeName) {
      const match = all.filter((x) => x.where.toLowerCase().includes(placeName.toLowerCase()));
      if (match.length) filtered = match;
    }
    if (isExperiences) filtered = all.slice(0, 8);
    if (isServices) filtered = all.slice(4, 12);

    const label = q ? 'Search results for "' + q + '"' : isExperiences ? 'Experiences' : isServices ? 'Services' : placeName ? 'Stays in ' + routeLabel(placeName) : 'Homes and stays';
    const pills = ['All', 'Homes', 'Apartments', 'Villas', 'Cabins', 'Guest favorite'];
    const html = `<div class="sv-container">
      <div class="sv-kicker">Standalone explore</div>
      <h1 class="sv-h1" style="margin-bottom:8px">${esc(label)}</h1>
      <p class="sv-lead">${filtered.length} ${filtered.length === 1 ? 'place' : 'places'} available to browse right here — no external site needed.</p>
      <div class="sv-pills">${pills.map((p, i) => `<button class="sv-pill ${i === 0 ? 'active' : ''}" data-sv-filter="${esc(p)}">${esc(p)}</button>`).join('')}</div>
      <div class="sv-grid" id="sv-results">${filtered.map(cardHtml).join('') || '<p style="grid-column:1/-1;color:#717171">No exact match on this page. Try another search from the header.</p>'}</div>
    </div>`;
    openView(html, label);
    view._results = filtered;
  }

  function infoContent(route) {
    const clean = decodeURIComponent(route.replace(/^#!\/?/, '').split('?')[0]);
    const label = routeLabel(route);
    const map = {
      'signup_login': { kicker: 'Account', lead: 'Sign in or create an account — handled entirely within this standalone site.' },
      'giftcards': { kicker: 'Gift cards', lead: 'Give the gift of travel with a digital gift card redeemable on eligible stays and experiences.' },
      'refer': { kicker: 'Referral', lead: 'Invite friends to join and earn travel credit when they complete their first booking.' },
      'terms': { kicker: 'Terms', lead: 'These standalone demo terms describe using this locally hosted Airbnb-style site.' },
      'privacy_policy': { kicker: 'Privacy', lead: 'This site runs offline in your browser. No data is sent to any external server.' },
    };
    const info = map[clean.split('/').pop()] || {};
    const kicker = info.kicker || (clean.startsWith('help') ? 'Help Center' : clean.startsWith('host') || clean.startsWith('e/') ? 'Hosting' : clean.startsWith('press') || clean === 'release' || clean === 'careers' ? 'About' : 'Airbnb');
    const lead = info.lead || `Everything for "${label}" is presented here inside this standalone website. Browse homes, explore stays, and manage your selections without leaving the page.`;
    return `<div class="sv-container sv-narrow">
      <div class="sv-kicker">${esc(kicker)}</div>
      <h1 class="sv-h1">${esc(label)}</h1>
      <p class="sv-lead">${esc(lead)}</p>
      <div class="sv-info-card"><h3>All local, all in one place</h3><p>Every listing photo, style rule, font, icon, and link on this site is stored locally. Clicking any card opens a full in-site listing page rather than an external website.</p></div>
      <div class="sv-info-card"><h3>Explore from the homepage</h3><p>Use the category bar, carousels, wishlist hearts, and search bar to move around. The back button in the top bar always returns you to where you were.</p></div>
      <h2 class="sv-section-title" style="margin-top:32px">Quick links</h2>
      <div class="sv-link-grid">
        <a href="#!/homes">Homes</a><a href="#!/experiences">Experiences</a>
        <a href="#!/services">Services</a><a href="#!/help">Help Center</a>
        <a href="#!/host/homes">Airbnb your home</a><a href="#!/terms">Terms</a>
        <a href="#!/terms/privacy_policy">Privacy</a><a href="#!/signup_login">Log in or sign up</a>
      </div>
    </div>`;
  }

  function renderAuth() {
    showModal(`<button class="sv-icon-btn sv-close" data-sv-close-modal style="float:right;width:32px;height:32px" aria-label="Close"></button>
      <h2>Welcome to Airbnb</h2>
      <p>Log in or sign up to save your favorite places — completely local to this standalone site.</p>
      <input type="email" placeholder="Email address" aria-label="Email address">
      <button class="sv-primary-btn" data-sv-auth>Continue</button>
      <button class="sv-cancel" data-sv-close-modal>Cancel</button>`);
    view.classList.remove('open');
  }

  function renderWishlists() {
    const saved = new Set();
    document.querySelectorAll('button[data-testid="listing-card-save-button"][aria-pressed="true"]').forEach((b) => {
      const label = b.getAttribute('aria-label') || '';
      saved.add(label.replace(/^Add to wishlist:\s*/, ''));
    });
    const items = ensureListings().filter((x) => saved.has(x.title));
    const html = `<div class="sv-container">
      <div class="sv-kicker">Your collection</div>
      <h1 class="sv-h1">Wishlists</h1>
      <p class="sv-lead">${items.length ? items.length + ' saved ' + (items.length === 1 ? 'place' : 'places') + ' on this standalone site.' : 'Tap the heart on any listing to save it to your wishlist here.'}</p>
      <div class="sv-grid">${items.map(cardHtml).join('') || '<p style="grid-column:1/-1;color:#717171">No saved places yet. <a href="#!/homes" style="color:#ff385c">Explore homes</a></p>'}</div>
    </div>`;
    openView(html, 'Wishlists');
  }

  function navigate(route) {
    if (!route || route === '#!' || route === '/') { closeView(); return; }
    const clean = '/' + route.replace(/^#!\/?/, '');
    if (clean === '/wishlists') return renderWishlists();
    if (/^\/rooms\//.test(clean)) return renderListingDetail((clean.match(/^\/rooms\/([^?]+)/) || [])[1]);
    if (['/signup_login', '/login'].includes(clean.split('?')[0])) return renderAuth();
    if (/^\/search/.test(clean) || /^\/s\//.test(clean) || /\/stays/.test(clean) || ['/homes', '/experiences', '/services', '/hotels'].includes(clean.split('?')[0])) {
      return renderResults(route);
    }
    openView(infoContent(route), routeLabel(route));
  }

  function currentRoute() {
    return location.hash.startsWith('#!') ? location.hash : '';
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-sv-close-modal]') || e.target === modalBackdrop) { closeModal(); return; }
    if (e.target.closest('[data-sv-auth]')) {
      showModal('<button class="sv-icon-btn sv-close" data-sv-close-modal style="float:right;width:32px;height:32px"></button><h2>You are all set</h2><p>This is a standalone local demonstration — no account was created and nothing was sent online.</p><button class="sv-primary-btn" data-sv-close-modal>Back to browsing</button>');
      return;
    }
    if (e.target.closest('[data-sv-back]')) {
      if (view._history && view._history.length > 1) { view._history.pop(); navigate(view._history[view._history.length - 1]); }
      else closeView();
      return;
    }
    if (e.target.closest('[data-sv-close]')) { closeView(); return; }
    if (e.target.closest('[data-sv-reserve]')) {
      showModal('<button class="sv-icon-btn sv-close" data-sv-close-modal style="float:right;width:32px;height:32px"></button><h2>Reservation preview</h2><p>Your dates and guests are ready. This standalone site keeps everything local — no payment or external booking is made.</p><button class="sv-primary-btn" data-sv-close-modal>Continue browsing</button>');
      return;
    }
    const filter = e.target.closest('[data-sv-filter]');
    if (filter && view._results) {
      view.querySelectorAll('[data-sv-filter]').forEach((b) => b.classList.toggle('active', b === filter));
      const name = filter.getAttribute('data-sv-filter').toLowerCase();
      let subset = view._results;
      if (name === 'guest favorite') subset = subset.filter((x) => /guest favorite|superhost/i.test(x.badge));
      else if (name !== 'all') subset = subset.filter((x) => x.type.toLowerCase() === name || (name === 'homes' && /home|house|cabin|cottage|bungalow/i.test(x.type)));
      const grid = view.querySelector('#sv-results');
      if (grid) grid.innerHTML = subset.map(cardHtml).join('') || '<p style="color:#717171">No matches in this category.</p>';
      return;
    }
    const mobileSearch = e.target.closest('button[aria-label="Start your search"]');
    if (mobileSearch) {
      e.preventDefault();
      view._history = view._history || [''];
      view._history.push('#!search');
      navigate('#!search');
      return;
    }
    const mobileCat = e.target.closest('#mobile-nav-root .mnav-cat');
    if (mobileCat) {
      document.querySelectorAll('#mobile-nav-root .mnav-cat').forEach((c) => {
        c.classList.toggle('active', c === mobileCat);
        if (c === mobileCat) c.setAttribute('aria-current', 'page');
        else c.removeAttribute('aria-current');
      });
    }
    const link = e.target.closest('a[href^="#!"]');
    if (link) {
      e.preventDefault();
      const route = link.getAttribute('href');
      view._history = view._history || [''];
      view._history.push(route);
      navigate(route);
    }
  });

  document.addEventListener('submit', (e) => {
    const form = e.target.closest('form');
    if (!form) return;
    if (form.getAttribute('action') === '#!search') {
      e.preventDefault();
      const input = form.querySelector('input[type="text"], input[type="search"], input[name="query"], input');
      const q = input ? input.value.trim() : '';
      const route = '#!search' + (q ? '?q=' + encodeURIComponent(q) : '');
      view._history = view._history || [''];
      view._history.push(route);
      navigate(route);
    }
  });

  window.addEventListener('hashchange', () => {
    if (!currentRoute()) closeView();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modalBackdrop.classList.contains('open')) closeModal();
      else if (view.classList.contains('open')) closeView();
    }
  });
})();

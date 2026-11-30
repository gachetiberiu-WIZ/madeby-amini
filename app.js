(() => {
  const C = window.AMINI_CONTENT.ro;
  const P = window.AMINI_PRESENTATION || {};

  const state = {
    filter: 'all',
    activeProject: null,
    activePhotoIndex: 0,
    selectedCategory: C.contact.form.categories[0],
    selectedQuantity: C.contact.form.quantities[1]
  };

  const HERO_IDS = ['tower', 'trophy', 'octopus', 'wedding', 'flowers', 'green-set'];

  function getProjectPhotos(item) {
    const pres = P[item.id];
    const photos = [];
    const seen = new Set();

    if (pres && pres.image) {
      photos.push({ src: pres.image, isStudio: Boolean(item.studioHero) });
      seen.add(pres.image);
    }
    if (pres && Array.isArray(pres.gallery)) {
      for (const entry of pres.gallery) {
        if (entry && entry.image && !seen.has(entry.image)) {
          photos.push({ src: entry.image, isStudio: false });
          seen.add(entry.image);
        }
      }
    }
    return photos;
  }

  function getValue(path) {
    return path.split('.').reduce((acc, key) => (acc ? acc[key] : ''), C);
  }

  function hydrateStaticText() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = getValue(el.dataset.i18n);
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });
    const heroTitle = document.getElementById('hero-title');
    if (heroTitle) heroTitle.innerHTML = C.hero.title;

    const msgInput = document.getElementById('brief-message');
    if (msgInput) msgInput.placeholder = C.contact.form.messagePlaceholder;

    const emailLink = document.getElementById('direct-email-link');
    if (emailLink) {
      emailLink.href = `mailto:${C.contact.email}`;
      emailLink.textContent = C.contact.email;
    }
  }

  function renderHero() {
    const statsEl = document.getElementById('hero-stats');
    statsEl.innerHTML = C.hero.stats
      .map(
        (s) => `
      <div>
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${s.label}</div>
      </div>`
      )
      .join('');

    const mosaicEl = document.getElementById('hero-mosaic');
    const heroItems = HERO_IDS.map((id) => C.projects.items.find((i) => i.id === id)).filter(Boolean);

    mosaicEl.innerHTML = '';
    heroItems.forEach((item) => {
      const photos = getProjectPhotos(item);
      const cover = photos[0];
      if (!cover) return;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mosaic-tile${cover.isStudio ? ' is-studio' : ''}`;
      btn.setAttribute('aria-label', `${item.client} — ${item.title}`);
      btn.innerHTML = `
        <img src="${cover.src}" alt="${item.alt}" loading="eager">
        <span class="mosaic-caption">${item.client}</span>
      `;
      btn.addEventListener('click', () => openModal(item.id, 0));
      mosaicEl.appendChild(btn);
    });
  }

  function renderClients() {
    const list = document.getElementById('clients-list');
    list.innerHTML = C.clients.names.map((name) => `<li>${name}</li>`).join('');
  }

  function renderFilters() {
    const bar = document.getElementById('project-filters');
    bar.innerHTML = '';

    C.projects.filters.forEach((f) => {
      const count =
        f.id === 'all'
          ? C.projects.items.length
          : C.projects.items.filter((item) => item.category === f.id).length;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-pill';
      btn.setAttribute('aria-pressed', String(state.filter === f.id));
      btn.innerHTML = `${f.label}<span class="filter-count">${count}</span>`;
      btn.addEventListener('click', () => {
        state.filter = f.id;
        renderFilters();
        renderProjects();
      });
      bar.appendChild(btn);
    });
  }

  function renderProjects() {
    const grid = document.getElementById('project-grid');

    if (!grid.children.length) {
      C.projects.items.forEach((item) => {
        const photos = getProjectPhotos(item);
        const cover = photos[0];
        if (!cover) return;

        const card = document.createElement('article');
        card.className = 'project-card';
        card.dataset.category = item.category;
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `${item.client} — ${item.title}`);

        card.innerHTML = `
          <div class="card-media${cover.isStudio ? ' is-studio' : ''}">
            <img src="${cover.src}" alt="${item.alt}" loading="eager">
            <div class="card-badge-row">
              <span class="card-pill">${item.categoryLabel}</span>
              <span class="card-pill card-pill-dark">${photos.length} ${C.projects.photoCountLabel}</span>
            </div>
          </div>
          <div class="card-client">${item.client}</div>
          <h3 class="card-title">${item.title}</h3>
          <p class="card-desc">${item.description}</p>
          <div class="card-footer">
            <span class="card-cta">${C.projects.viewGallery} <span aria-hidden="true">→</span></span>
          </div>
        `;

        const open = () => openModal(item.id, 0);
        card.addEventListener('click', open);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open();
          }
        });
        grid.appendChild(card);
      });
    }

    let visibleCount = 0;
    grid.querySelectorAll('.project-card').forEach((card) => {
      const match = state.filter === 'all' || card.dataset.category === state.filter;
      card.classList.toggle('is-hidden', !match);
      if (match) visibleCount += 1;
    });

    const status = document.getElementById('gallery-status');
    if (status) {
      status.textContent = `${visibleCount} proiecte afișate.`;
    }
  }

  function renderApproach() {
    const stepsEl = document.getElementById('process-steps');
    stepsEl.innerHTML = C.approach.steps
      .map(
        (step) => `
      <div class="process-card">
        <div class="process-num">${step.number}</div>
        <h3>${step.title}</h3>
        <p>${step.body}</p>
      </div>`
      )
      .join('');
  }

  function renderAbout() {
    const img = document.getElementById('about-image');
    if (img && C.about.imageAlt) img.alt = C.about.imageAlt;

    const highlightsEl = document.getElementById('about-highlights');
    if (!highlightsEl) return;
    highlightsEl.innerHTML = C.about.highlights
      .map(
        (h) => `
      <div>
        <div class="stat-value">${h.value}</div>
        <div class="stat-label">${h.label}</div>
      </div>`
      )
      .join('');
  }

  function renderReviews() {
    const grid = document.getElementById('reviews-grid');
    grid.innerHTML = C.reviews.items
      .map(
        (r) => `
      <blockquote class="review-card">
        <p class="review-quote">${r.quote}</p>
        <footer>
          <div class="review-author">${r.author}</div>
          <div class="review-role">${r.role}</div>
        </footer>
      </blockquote>`
      )
      .join('');
  }

  function renderBriefForm() {
    const catWrap = document.getElementById('brief-categories');
    const qtyWrap = document.getElementById('brief-quantities');

    function drawChips(container, options, current, onSelect) {
      container.innerHTML = '';
      options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip';
        btn.textContent = opt;
        btn.setAttribute('aria-pressed', String(current === opt));
        btn.addEventListener('click', () => {
          onSelect(opt);
          renderBriefForm();
        });
        container.appendChild(btn);
      });
    }

    drawChips(catWrap, C.contact.form.categories, state.selectedCategory, (val) => {
      state.selectedCategory = val;
    });
    drawChips(qtyWrap, C.contact.form.quantities, state.selectedQuantity, (val) => {
      state.selectedQuantity = val;
    });
  }

  function buildBriefText() {
    const name = (document.getElementById('brief-name')?.value || '').trim();
    const email = (document.getElementById('brief-email')?.value || '').trim();
    const phone = (document.getElementById('brief-phone')?.value || '').trim();
    const msg = (document.getElementById('brief-message')?.value || '').trim();
    const lines = ['Bună, Amini!', ''];
    if (name) lines.push(`Nume / Brand: ${name}`);
    if (email) lines.push(`Email: ${email}`);
    if (phone) lines.push(`Telefon: ${phone}`);
    lines.push(`Tip proiect: ${state.selectedCategory}`);
    lines.push(`Cantitate estimată: ${state.selectedQuantity}`);
    if (msg) {
      lines.push('', 'Detalii proiect:', msg);
    }
    return lines.join('\n');
  }

  function showBriefStatus(type, text) {
    const el = document.getElementById('brief-status');
    if (!el) return;
    el.hidden = false;
    el.className = `brief-status is-${type}`;
    el.textContent = text;
  }

  function wireBriefForm() {
    const form = document.getElementById('brief-form');
    const successBox = document.getElementById('brief-success');
    const resetBtn = document.getElementById('brief-reset-btn');
    const sendBtn = document.getElementById('brief-send-btn');
    const sendLabel = sendBtn?.querySelector('.btn-label');
    const copyBtn = document.getElementById('brief-copy-btn');

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        successBox.hidden = true;
        form.classList.remove('is-closing');
        form.hidden = false;
        const statusEl = document.getElementById('brief-status');
        if (statusEl) statusEl.hidden = true;
      });
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = (document.getElementById('brief-name')?.value || '').trim();
      const email = (document.getElementById('brief-email')?.value || '').trim();
      const phone = (document.getElementById('brief-phone')?.value || '').trim();
      const message = (document.getElementById('brief-message')?.value || '').trim();

      if (!name || !email || !email.includes('@')) {
        showBriefStatus('error', 'Te rugăm să completezi numele și o adresă de email validă ca să îți putem răspunde.');
        return;
      }

      const statusEl = document.getElementById('brief-status');
      if (statusEl) statusEl.hidden = true;

      sendBtn.disabled = true;
      sendBtn.classList.add('is-loading');
      if (sendLabel) sendLabel.textContent = C.contact.form.sending || 'Se trimite cererea...';

      const payload = JSON.stringify({
        _subject: `Cerere B2B Made by Amini — ${name} (${state.selectedCategory})`,
        _replyto: email,
        _template: 'table',
        _captcha: 'false',
        'Nume / Brand': name,
        'Email': email,
        'Telefon': phone || '—',
        'Tip proiect': state.selectedCategory,
        'Cantitate estimată': state.selectedQuantity,
        'Detalii proiect': message || '—'
      });

      // Fire request in background with keepalive so it completes even if the tab closes
      let immediateNetworkError = false;
      const sendPromise = fetch(`https://formsubmit.co/ajax/${C.contact.email}`, {
        method: 'POST',
        keepalive: true,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: payload
      }).catch(() => {
        immediateNetworkError = true;
      });

      // Show smooth confirmation after ~1.1s (or sooner if FormSubmit responds fast)
      await Promise.race([
        sendPromise,
        new Promise((resolve) => setTimeout(resolve, 1100))
      ]);

      sendBtn.disabled = false;
      sendBtn.classList.remove('is-loading');
      if (sendLabel) sendLabel.textContent = C.contact.form.sendEmail;

      if (immediateNetworkError) {
        showBriefStatus('error', `Nu am putut trimite (verifică conexiunea la internet). Poți copia mesajul sau scrie direct la ${C.contact.email}.`);
        return;
      }

      form.classList.add('is-closing');
      setTimeout(() => {
        form.hidden = true;
        form.reset();
        successBox.hidden = false;
      }, 320);
    });

    copyBtn.addEventListener('click', async () => {
      const text = buildBriefText();
      try {
        await navigator.clipboard.writeText(text);
        const orig = C.contact.form.copyBrief;
        copyBtn.textContent = C.contact.form.copied;
        setTimeout(() => {
          copyBtn.textContent = orig;
        }, 2000);
      } catch {
        const ta = document.getElementById('brief-message');
        if (ta) {
          ta.focus();
          ta.select();
        }
      }
    });
  }

  // LIGHTBOX MODAL
  const dialog = document.getElementById('project-dialog');
  const dialogImage = document.getElementById('dialog-image');
  const dialogCounter = document.getElementById('dialog-counter');
  const dialogThumbs = document.getElementById('dialog-thumbs');
  const dialogMeta = document.getElementById('dialog-meta');
  const dialogTitle = document.getElementById('dialog-title');
  const dialogDesc = document.getElementById('dialog-description');
  const dialogDetails = document.getElementById('dialog-details');
  const dialogSource = document.getElementById('dialog-source');
  const dialogRequestBtn = document.getElementById('dialog-request-btn');

  let activePhotos = [];
  let touchStartX = null;

  function updateModalPhoto(index) {
    if (!activePhotos.length) return;
    state.activePhotoIndex = (index + activePhotos.length) % activePhotos.length;
    const current = activePhotos[state.activePhotoIndex];

    dialogImage.src = current.src;
    dialogImage.alt = `${state.activeProject.title} — ${state.activePhotoIndex + 1}`;
    dialogCounter.textContent = `${state.activePhotoIndex + 1} / ${activePhotos.length}`;
    dialogSource.href = current.src;
    dialogSource.textContent = C.modal.originalPhoto;

    dialogThumbs.querySelectorAll('.dialog-thumb').forEach((btn, idx) => {
      btn.setAttribute('aria-pressed', String(idx === state.activePhotoIndex));
    });
  }

  function openModal(projectId, photoIndex = 0) {
    const item = C.projects.items.find((i) => i.id === projectId);
    if (!item) return;

    state.activeProject = item;
    activePhotos = getProjectPhotos(item);

    dialogMeta.textContent = `${item.client} · ${item.categoryLabel}`;
    dialogTitle.textContent = item.title;
    dialogDesc.textContent = item.description;
    dialogDetails.innerHTML = item.details.map((d) => `<li>${d}</li>`).join('');
    dialogRequestBtn.textContent = C.modal.requestSimilar;

    dialogThumbs.innerHTML = '';
    activePhotos.forEach((photo, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dialog-thumb';
      btn.setAttribute('aria-label', `Foto ${idx + 1}`);
      btn.innerHTML = `<img src="${photo.src}" alt="" loading="lazy">`;
      btn.addEventListener('click', () => updateModalPhoto(idx));
      dialogThumbs.appendChild(btn);
    });

    updateModalPhoto(photoIndex);
    document.body.classList.add('dialog-open');
    dialog.showModal();
  }

  function closeModal() {
    if (dialog.open) dialog.close();
    document.body.classList.remove('dialog-open');
  }

  function mapCategoryToBrief(catId) {
    const cats = C.contact.form.categories;
    if (catId === 'hospitality') return cats[0];
    if (catId === 'awards') return cats[1];
    if (catId === 'display') return cats[2];
    if (catId === 'gifts') return cats[3];
    return cats[4];
  }

  function wireModal() {
    document.getElementById('dialog-close').addEventListener('click', closeModal);
    document.getElementById('dialog-prev').addEventListener('click', () => updateModalPhoto(state.activePhotoIndex - 1));
    document.getElementById('dialog-next').addEventListener('click', () => updateModalPhoto(state.activePhotoIndex + 1));

    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) closeModal();
    });

    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
    });

    window.addEventListener('keydown', (e) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowLeft') updateModalPhoto(state.activePhotoIndex - 1);
      if (e.key === 'ArrowRight') updateModalPhoto(state.activePhotoIndex + 1);
    });

    const stage = document.getElementById('dialog-stage');
    stage.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      if (touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        updateModalPhoto(state.activePhotoIndex + (dx < 0 ? 1 : -1));
      }
      touchStartX = null;
    });

    dialogRequestBtn.addEventListener('click', () => {
      if (state.activeProject) {
        state.selectedCategory = mapCategoryToBrief(state.activeProject.category);
        renderBriefForm();
        const ta = document.getElementById('brief-message');
        if (ta && !ta.value.trim()) {
          ta.value = `Ne interesează un proiect similar cu "${state.activeProject.title}" (${state.activeProject.client}).`;
        }
      }
      closeModal();
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // INIT
  hydrateStaticText();
  renderHero();
  renderClients();
  renderFilters();
  renderProjects();
  renderApproach();
  renderAbout();
  renderReviews();
  renderBriefForm();
  wireBriefForm();
  wireModal();
})();

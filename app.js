(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const el = (tag, className, text) => { const node = document.createElement(tag); if (className) node.className = className; if (text != null) node.textContent = text; return node; };
  let language = 'ro', filter = 'all', activeDialog = null, dialogOpener = null;
  const photoPositions = new Map();
  const dialog = $('#project-dialog');
  const c = () => window.AMINI_CONTENT?.[language] || window.AMINI_CONTENT?.ro || {};
  const t = (ro, en) => language === 'ro' ? ro : en;
  const items = () => c().projects?.items || [];
  const visibleItems = () => items().filter(item => filter === 'all' || item.category === filter);
  function mediaFor(item) {
    const override = window.AMINI_PRESENTATION?.[item.id] || {};
    const data = typeof override === 'string' ? {image:override} : override;
    const original = data.originalImage || item.originalImage || item.image;
    const photos = [{image:data.image || item.image,alt:data.alt || item.alt || item.title}, ...(data.gallery || item.gallery || []), {image:original,alt:item.originalAlt || item.alt || item.title}];
    const seen = new Set();
    return {original, photos:photos.map(photo => typeof photo === 'string' ? {image:photo} : photo).filter(photo => photo.image && !seen.has(photo.image) && seen.add(photo.image)).map(photo => ({...photo,alt:photo.alt || item.alt || item.title}))};
  }
  function squareImage(src, alt, lazy = true) {
    const frame = el('div','square-frame'), image = el('img');
    image.src = src; image.alt = alt; image.decoding = 'async'; if (lazy) image.loading = 'lazy'; frame.append(image); return frame;
  }
  function sourceLink(item) {
    const link = el('a','source-link',t('Fotografie din proiect','Project photograph')); link.href = mediaFor(item).original;
    link.target = '_blank'; link.rel = 'noopener'; link.setAttribute('aria-label',t('Deschide fotografia originală într-o filă nouă','Open the original photograph in a new tab')); return link;
  }
  function makeGallery(item, inDialog = false) {
    const media = mediaFor(item), photos = media.photos, gallery = el('div','case-gallery');
    const galleryId = `${inDialog ? 'dialog' : 'case'}-photo-${item.id}`;
    let position = Math.min(photoPositions.get(item.id) || 0, Math.max(photos.length - 1,0)), pointerStart = null, suppressClick = false;
    const main = el('button','gallery-main square-frame'); main.type = 'button'; main.id = galleryId; main.style.touchAction = 'pan-y';
    const image = el('img'); image.loading = 'lazy'; image.decoding = 'async'; main.append(image);
    const caption = el('div','photo-label'), photoLabel = el('span'), controls = el('div','gallery-controls');
    const previous = el('button','',t('Înapoi','Previous')), next = el('button','',t('Înainte','Next')), counter = el('span','gallery-count');
    counter.setAttribute('aria-live','polite'); counter.setAttribute('aria-atomic','true');
    for (const button of [previous,next]) { button.type = 'button'; button.setAttribute('aria-controls',galleryId); }
    previous.setAttribute('aria-label',t('Fotografia precedentă','Previous photograph') + ': ' + item.title);
    next.setAttribute('aria-label',t('Fotografia următoare','Next photograph') + ': ' + item.title);
    controls.append(previous,counter,next); caption.append(photoLabel,controls);
    const thumbs = el('div','gallery-thumbs'); thumbs.setAttribute('role','group'); thumbs.setAttribute('aria-label',t('Alege fotografia','Choose a photograph') + ': ' + item.title);
    const thumbButtons = photos.map((photo,index) => {
      const button = el('button'); button.type = 'button'; button.setAttribute('aria-label',`${t('Fotografia','Photograph')} ${index+1} ${t('din','of')} ${photos.length}: ${item.title}`);
      button.setAttribute('aria-controls',galleryId); button.append(squareImage(photo.image,'')); button.addEventListener('click',() => update(index)); thumbs.append(button); return button;
    });
    function update(index) {
      position = (index + photos.length) % photos.length; photoPositions.set(item.id,position);
      const photo = photos[position]; if (!photo) return;
      image.src = photo.image; image.alt = photo.alt;
      counter.textContent = `${position+1} / ${photos.length}`;
      const isPresentation = /studio-/i.test(photo.image) && photo.image !== media.original;
      photoLabel.textContent = isPresentation ? t('Imagine de prezentare','Presentation image') : t('Fotografie din proiect','Project photograph');
      main.setAttribute('aria-label',`${t('Vezi fotografia','View photograph')} ${position+1}: ${item.title}`);
      thumbButtons.forEach((button,i) => button.setAttribute('aria-pressed',String(i === position)));
    }
    previous.addEventListener('click',() => update(position-1)); next.addEventListener('click',() => update(position+1));
    main.addEventListener('keydown',event => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); update(position + (event.key === 'ArrowLeft' ? -1 : 1)); } });
    main.addEventListener('pointerdown',event => { pointerStart = {x:event.clientX,y:event.clientY}; suppressClick = false; });
    main.addEventListener('pointerup',event => { if (!pointerStart) return; const dx = event.clientX-pointerStart.x, dy=event.clientY-pointerStart.y; if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)) { suppressClick = true; update(position+(dx<0 ? 1 : -1)); } pointerStart = null; });
    main.addEventListener('pointercancel',() => {pointerStart=null;});
    main.addEventListener('click',() => { if (!suppressClick && !inDialog) openProject(item); suppressClick = false; });
    gallery.append(main,caption,thumbs); if (!inDialog) gallery.append(sourceLink(item));
    if (photos.length < 2) { controls.hidden = true; thumbs.hidden = true; }
    update(position); return gallery;
  }
  function renderOverview() {
    const available = visibleItems();
    const priority = ['tower','trophy','octopus','gymstars','flowers','seagull-signs'];
    const chosen = [...available].sort((a,b) => { const ai=priority.indexOf(a.id),bi=priority.indexOf(b.id); return (ai<0?99:ai)-(bi<0?99:bi); }).slice(0,6);
    $('#overview-tiles').replaceChildren(...chosen.map(item => {
      const link = el('a','overview-tile'); link.href = `#project-${item.id}`; link.setAttribute('aria-label',item.title);
      link.append(squareImage(mediaFor(item).photos[0].image,item.alt || item.title,false),el('span','overview-tile-label',item.title)); return link;
    }));
    $('#overview-tiles').setAttribute('aria-label',t('Unele dintre proiectele noastre','A selection of our projects'));
  }
  function renderFilters() {
    $('#project-filters').replaceChildren(...(c().projects?.filters || []).map(option => {
      const button = el('button','',option.label); button.type='button'; button.setAttribute('aria-pressed',String(filter === option.id));
      button.addEventListener('click',() => { filter=option.id; renderFilters(); renderOverview(); renderCases(); }); return button;
    }));
    $('#project-filters').setAttribute('aria-label',t('Filtrează proiectele','Filter projects'));
  }
  function renderCases() {
    const visible = visibleItems();
    $('#project-index').replaceChildren(...visible.map(item => { const link=el('a','',item.title); link.href=`#project-${item.id}`; return link; }));
    $('#project-cases').replaceChildren(...visible.map(item => {
      const article = el('article','case-study'); article.id=`project-${item.id}`; article.setAttribute('aria-labelledby',`title-${item.id}`);
      const copy=el('div','case-copy'), title=el('h2','',item.title); title.id=`title-${item.id}`;
      copy.append(el('p','eyebrow',item.categoryLabel || item.category),title,el('p','case-description',item.description));
      const list=el('ul'); (item.details || []).forEach(detail => list.append(el('li','',detail))); if (list.children.length) copy.append(list);
      const links=el('div','case-links'), contact=el('a','primary-link',t('Discutăm un proiect similar','Discuss a similar project')); contact.href='#contact';
      const detail=el('button','case-detail-link',t('Vezi mai mult','View details')); detail.type='button'; detail.addEventListener('click',() => openProject(item));
      links.append(contact,detail); copy.append(links); article.append(copy,makeGallery(item)); return article;
    }));
    $('#gallery-status').textContent=`${visible.length} ${t(visible.length === 1 ? 'proiect afișat' : 'proiecte afișate', visible.length === 1 ? 'project shown' : 'projects shown')}`;
    $('#project-index').setAttribute('aria-label',t('Mergi la un proiect','Jump to a project'));
  }
  function renderProcess() {
    $('#process-steps').replaceChildren(...(c().process?.steps || []).map((step,index) => {
      const row=el('article','process-step'), copy=el('div'); copy.append(el('h3','',step.title),el('p','',step.body)); row.append(el('span','step-number',step.number || String(index+1).padStart(2,'0')),copy); return row;
    }));
  }
  function openProject(item) {
    if (!dialog.open) dialogOpener = document.activeElement;
    activeDialog=item.id; $('#dialog-title').textContent=item.title; $('#dialog-category').textContent=item.categoryLabel || item.category;
    $('#dialog-description').textContent=item.description || ''; $('#dialog-details').replaceChildren(...(item.details || []).map(text => el('li','',text)));
    $('#dialog-gallery').replaceChildren(makeGallery(item,true)); $('#dialog-source').href=mediaFor(item).original; $('#dialog-source').textContent=t('O fotografie originală din proiect','An original project photograph');
    $('#dialog-contact').textContent=t('Discutăm un proiect similar','Discuss a similar project');
    if (!dialog.open) dialog.showModal(); document.body.classList.add('dialog-open');
  }
  function closeDialog() {dialog.close();}
  function render() {
    document.documentElement.lang=language; document.title=t('Made by Amini — proiecte personalizate pentru afaceri','Made by Amini — custom projects for businesses');
    document.querySelectorAll('[data-i18n]').forEach(node => {const value=node.dataset.i18n.split('.').reduce((value,key) => value?.[key],c()); if (value != null) node.textContent=String(value).replace(/<br\s*\/?\s*>/gi,' ');});
    document.querySelectorAll('[data-language]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.language===language)));
    $('.skip-link').textContent=t('Mergi la conținut','Skip to content'); $('#back-top').textContent=t('Sus','Top'); $('#dialog-close').textContent=t('Închide','Close');
    $('#hero-offer').textContent=t('HoReCa · Trofee · Display-uri · Cadouri personalizate','Hospitality · Trophies · Displays · Custom gifts');
    const subject=t('Proiect personalizat Amini','Custom project inquiry'),body=t('Bună! Aș vrea să discutăm un proiect personalizat.\n\nIdeea mea:\nCantitate orientativă:\nTermen dorit:', 'Hello! I would like to discuss a custom project.\n\nMy idea:\nApproximate quantity:\nDesired timeline:');
    $('#contact-link').href=`mailto:${c().contact?.email || 'irina.paun1998@gmail.com'}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    renderFilters(); renderOverview(); renderCases(); renderProcess();
    if (activeDialog) {const item=items().find(item => item.id===activeDialog); if (item) openProject(item);}
  }
  document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click',() => {language=button.dataset.language;render();}));
  $('#dialog-close').addEventListener('click',closeDialog);
  dialog.addEventListener('close',() => {document.body.classList.remove('dialog-open');activeDialog=null;if(dialogOpener?.isConnected)dialogOpener.focus();});
  dialog.addEventListener('click',event => {if (event.target===dialog) {const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeDialog();}});
  $('#dialog-contact').addEventListener('click',() => {closeDialog();setTimeout(() => $('#contact').scrollIntoView(),0);});
  render();
})();

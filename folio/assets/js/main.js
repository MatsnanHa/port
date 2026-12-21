const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

const safeUrl = (value = '') => {
  const url = String(value).trim();
  if (!url) return '';
  if (/^(https?:\/\/|mailto:|api.whatsapp.com/send?phone=:|\/|assets\/)/i.test(url)) return url;
  return '';
};

function renderProject(project, index) {
  const category = escapeHTML(project.category || 'Other');
  const image = safeUrl(project.image || '');
  const highlights = Array.isArray(project.highlights) ? project.highlights : [];
  const link = safeUrl(project.externalUrl || '');
  const year = escapeHTML(project.year || 'Year to be added');
  const imageMarkup = image
    ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(project.imageAlt || project.title || 'Project image')}" loading="lazy">`
    : `<div class="image-empty"><span>PROJECT VISUAL</span></div>`;
  const highlightsMarkup = highlights.length
    ? `<ul class="project-highlights">${highlights.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>`
    : '';
  const linkMarkup = link
    ? `<a class="project-link" href="${escapeHTML(link)}" target="_blank" rel="noopener noreferrer">${escapeHTML(project.externalLabel || 'View related work')} <span>↗</span></a>`
    : (project.linkPlaceholder ? `<span class="project-link pending">${escapeHTML(project.linkPlaceholder)}</span>` : '');

  return `<article class="project-card" data-category="${category}">
    <div class="project-visual">
      <span class="visual-index">${String(index + 1).padStart(2, '0')}</span>
      ${imageMarkup}
    </div>
    <div class="project-meta"><span class="project-category">${category}</span><span class="project-year">${year}</span></div>
    <h3>${escapeHTML(project.title || 'Untitled project')}</h3>
    ${project.subtitle ? `<p class="project-subtitle">${escapeHTML(project.subtitle)}</p>` : ''}
    <p class="project-description">${escapeHTML(project.description || '')}</p>
    ${highlightsMarkup}
    ${linkMarkup}
  </article>`;
}

function setText(selector, value) {
  const element = document.querySelector(selector);
  if (element && value !== undefined && value !== null && String(value).trim()) element.textContent = value;
}

function renderProfile(profile) {
  setText('#heroName', profile.name || 'Matsnan Haqqi');
  const nameEl = document.querySelector('#heroName');
  if (nameEl) {
    const name = profile.name || 'Matsnan Haqqi';
    const parts = name.trim().split(/\s+/);
    const firstLine = parts.shift() || 'Matsnan';
    const rest = parts.join(' ') || 'Haqqi';
    nameEl.innerHTML = `${escapeHTML(firstLine)}<br>${escapeHTML(rest)}<span class="hero-period">.</span>`;
  }
  setText('#heroRole', profile.role || 'ERP & Business Process Analyst');
  setText('#heroLocation', profile.location || 'Indonesia');
  setText('#heroIntro', profile.intro || 'I work at the intersection of enterprise systems, business processes, and data-driven problem solving.');
  setText('#heroAbout', profile.about || 'Explore selected work across ERP implementation, machine learning, research, and creative collaboration.');
  setText('#availabilityText', profile.availability || 'Open to meaningful opportunities');

  const focusList = document.querySelector('#focusList');
  if (focusList && Array.isArray(profile.focusAreas)) {
    focusList.innerHTML = profile.focusAreas.map(item => `<span>${escapeHTML(item)}</span>`).join('');
  }

  const email = String(profile.email || 'your.email@example.com').trim();
  const emailEl = document.querySelector('#contactEmail');
  if (emailEl) {
    emailEl.href = `mailto:${encodeURIComponent(email)}`;
    emailEl.innerHTML = `${escapeHTML(email)} <b>↗</b>`;
  }

  const phone = String(profile.phone || '+6285326606615').trim();
  const phoneEl = document.querySelector('#contactPhone');
  if (phoneEl) {
    const digits = phone.replace(/[^\d+]/g, '');
    phoneEl.href = digits && !/[xX]/.test(phone) ? `tel:${digits}` : '#contact';
    phoneEl.innerHTML = `${escapeHTML(phone)} <b>↗</b>`;
  }

  if (profile.linkedin) {
    const linkedin = safeUrl(profile.linkedin);
    if (linkedin) {
      const wrap = document.querySelector('#socialContact');
      const link = document.querySelector('#contactLinkedin');
      wrap.hidden = false;
      link.href = linkedin;
    }
  }
  if (profile.name) document.title = `${profile.name} — Portfolio`;
}

function setupFilters() {
  const filters = document.querySelector('#projectFilters');
  if (!filters) return;
  filters.addEventListener('click', (event) => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;
    const active = button.dataset.filter;
    filters.querySelectorAll('.filter-button').forEach(item => {
      const isActive = item === button;
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });
    document.querySelectorAll('.project-card').forEach(card => {
      card.hidden = !(active === 'all' || card.dataset.category === active);
    });
  });
}

function setupMenu() {
  const toggle = document.querySelector('#menuToggle');
  const nav = document.querySelector('#mainNav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

async function init() {
  setText('#currentYear', new Date().getFullYear());
  setupFilters();
  setupMenu();
  try {
    const [profileResponse, projectsResponse] = await Promise.all([
      fetch('content/profile.json', { cache: 'no-store' }),
      fetch('content/projects.json', { cache: 'no-store' })
    ]);
    if (!profileResponse.ok || !projectsResponse.ok) throw new Error('Content files could not be loaded.');
    const [profile, projectData] = await Promise.all([profileResponse.json(), projectsResponse.json()]);
    renderProfile(profile);
    const projects = Array.isArray(projectData.projects) ? projectData.projects : [];
    const grid = document.querySelector('#projectGrid');
    if (grid) grid.innerHTML = projects.map(renderProject).join('') || '<p class="error-state">Projects will be added soon.</p>';
    // The CMS may grow beyond the starter count, so the filter label is calculated dynamically.
    const allFilter = document.querySelector('[data-filter="all"] span');
    if (allFilter) allFilter.textContent = String(projects.length).padStart(2, '0');
  } catch (error) {
    const grid = document.querySelector('#projectGrid');
    if (grid) grid.innerHTML = '<p class="error-state">Portfolio content could not be loaded. Please preview this site through a local web server or its published URL.</p>';
    console.error(error);
  }
}

init();

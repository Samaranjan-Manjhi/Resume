'use strict';

/*
 * Builds the Qualification page (Education, Professional Experience, Key Projects)
 * from PORTFOLIO (assets/js/portfolio-data.js) as click-to-expand sections.
 */
(function () {
  if (typeof PORTFOLIO === 'undefined') return;

  const esc = (s) => String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // Inline SVG icons (Ionicons, MIT) — no external icon loader needed, so they always show.
  const svg = (inner, cls) => '<svg xmlns="http://www.w3.org/2000/svg" class="' + cls + '" viewBox="0 0 512 512" aria-hidden="true" focusable="false">' + inner + '</svg>';
  const P = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"';
  const ICONS = {
    education: svg('<path ' + P + ' d="M32 192L256 64l224 128-224 128L32 192z"/><path ' + P + ' d="M112 240v128l144 80 144-80V240M480 368V192M256 320v128"/>', 'acc-icon'),
    experience: svg('<rect x="32" y="128" width="448" height="320" rx="48" ry="48" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="32"/><path ' + P + ' d="M144 128V96a32 32 0 0132-32h160a32 32 0 0132 32v32M480 240H32M320 240v24a8 8 0 01-8 8H200a8 8 0 01-8-8v-24"/>', 'acc-icon'),
    projects: svg('<path ' + P + ' d="M160 368L32 256l128-112M352 368l128-112-128-112M304 96l-96 320"/>', 'acc-icon')
  };
  const chevron = svg('<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="48" d="M112 184l144 144 144-144"/>', 'acc-chevron');
  let uid = 0;
  const nextId = (p) => p + '-' + (++uid);

  function timelineItem(title, period, text, tag) {
    return '<li class="timeline-item">' +
      '<h4 class="h4 timeline-item-title">' + esc(title) +
      (tag ? ' <span class="acc-tag">' + esc(tag) + '</span>' : '') + '</h4>' +
      '<span>' + esc(period) + '</span>' +
      '<p class="timeline-text">' + esc(text) + '</p></li>';
  }

  function projectList(projects, emptyText) {
    if (!projects.length) return '<p class="timeline-text acc-empty">' + esc(emptyText) + '</p>';
    return '<ol class="timeline-list nested">' +
      projects.map((p) => timelineItem(p.title, p.period, p.description)).join('') + '</ol>';
  }

  function sectionShell(containerId, title, icon, bodyHtml) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const bodyId = nextId('acc-body');
    el.innerHTML =
      '<button class="acc-head section-head" type="button" aria-expanded="false" aria-controls="' + bodyId + '">' +
        '<div class="icon-box">' + icon + '</div>' +
        '<h3 class="h3">' + esc(title) + '</h3>' + chevron +
      '</button>' +
      '<div class="acc-body" id="' + bodyId + '" hidden>' + bodyHtml + '</div>';
  }

  // ----- Education -----
  sectionShell('education-section', 'Education', ICONS.education,
    '<ol class="timeline-list">' +
    PORTFOLIO.education.map((e) => timelineItem(e.title, e.period, e.description)).join('') +
    '</ol>');

  // ----- Professional Experience: company -> roles + that company's projects -----
  const companyHtml = PORTFOLIO.companies.map((c) => {
    const bodyId = nextId('acc-body');
    const roles = c.roles.map((r) =>
      '<p class="role-line"><strong>' + esc(r.title) + '</strong> · ' + esc(r.period) + '</p>' +
      '<p class="timeline-text role-text">' + esc(r.description) + '</p>').join('');
    return '<li class="timeline-item company-item">' +
      '<button class="acc-head company-head" type="button" aria-expanded="false" aria-controls="' + bodyId + '">' +
        '<div class="company-info">' +
          '<h4 class="h4 timeline-item-title">' + esc(c.name) + '</h4>' +
          '<span>' + esc(c.period) + (c.location ? ' · ' + esc(c.location) : '') + '</span>' +
        '</div>' + chevron +
      '</button>' +
      '<div class="acc-body" id="' + bodyId + '" hidden>' +
        roles +
        '<h5 class="h5 acc-subtitle">Projects at ' + esc(c.name) + '</h5>' +
        projectList(c.projects, 'Projects will be added soon.') +
      '</div></li>';
  }).join('');
  sectionShell('experience-section', 'Professional Experience', ICONS.experience,
    '<ol class="timeline-list">' + companyHtml + '</ol>');

  // ----- Key Projects: all companies' projects together -----
  const all = [];
  PORTFOLIO.companies.forEach((c) => c.projects.forEach((p) => all.push({ p: p, company: c.name })));
  sectionShell('projects-section', 'Key Projects', ICONS.projects,
    all.length
      ? '<ol class="timeline-list">' + all.map((x) => timelineItem(x.p.title, x.p.period, x.p.description, x.company)).join('') + '</ol>'
      : '<p class="timeline-text acc-empty">Projects will be added soon.</p>');


  // ----- Technical Skills: plain text, grouped -----
  const skillsEl = document.getElementById('skills-section');
  if (skillsEl && PORTFOLIO.skills) {
    skillsEl.innerHTML =
      '<h3 class="h3 skills-title">Technical Skills</h3>' +
      '<ul class="skills-text content-card">' +
      PORTFOLIO.skills.map((s) =>
        '<li><span class="skill-label">' + esc(s.category) + '</span>' +
        '<span class="skill-values">' + esc(s.items) + '</span></li>').join('') +
      '</ul>';
  }

  // ----- Click to expand / collapse (works for sections and companies) -----
  document.addEventListener('click', function (e) {
    const head = e.target.closest('.acc-head');
    if (!head) return;
    const body = document.getElementById(head.getAttribute('aria-controls'));
    if (!body) return;
    const open = head.getAttribute('aria-expanded') === 'true';
    head.setAttribute('aria-expanded', String(!open));
    head.classList.toggle('open', !open);
    body.hidden = open;
  });
})();

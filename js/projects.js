/**
 * DYNAMIC PROJECTS & MODAL MANAGER
 * Reads from PROJECTS_DATA (js/projects-data.js) and manages interactive modal displays
 */

(function () {
  'use strict';

  const projectsContainer = document.getElementById('featured-projects-list');
  const modalOverlay = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  const modalTitle = document.getElementById('modal-project-title');
  const modalCategory = document.getElementById('modal-project-category');
  const modalDesc = document.getElementById('modal-project-desc');
  const modalTags = document.getElementById('modal-project-tags');
  const modalDemoBtn = document.getElementById('modal-demo-btn');
  const modalGithubBtn = document.getElementById('modal-github-btn');

  function renderProjects() {
    if (!projectsContainer || typeof PROJECTS_DATA === 'undefined') return;

    projectsContainer.innerHTML = '';

    PROJECTS_DATA.forEach(proj => {
      const card = document.createElement('div');
      card.className = 'glass-card project-card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `View details for ${proj.title}`);

      card.innerHTML = `
        <div class="project-info">
          <div class="project-icon">
            ${proj.icon}
          </div>
          <div>
            <h4 class="project-title">${proj.title}</h4>
            <p class="project-desc">${proj.shortDesc}</p>
          </div>
        </div>
        <div class="project-arrow">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </div>
      `;

      card.addEventListener('click', () => openProjectModal(proj));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProjectModal(proj);
        }
      });

      projectsContainer.appendChild(card);
    });
  }

  // Hide a link button when the project has no URL
  function setLink(btn, url) {
    if (!btn) return;
    btn.style.display = url ? '' : 'none';
    if (url) btn.href = url;
    else btn.removeAttribute('href');
  }

  function openProjectModal(proj) {
    if (!modalOverlay) return;

    if (modalTitle) modalTitle.textContent = proj.title;
    if (modalCategory) modalCategory.textContent = proj.category;
    if (modalDesc) modalDesc.textContent = proj.fullDesc;

    if (modalTags) {
      modalTags.innerHTML = proj.tags
        .map(t => `<span class="badge-neon">${t}</span>`)
        .join('');
    }

    setLink(modalDemoBtn, proj.demoUrl);
    setLink(modalGithubBtn, proj.githubUrl);

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  document.addEventListener('DOMContentLoaded', renderProjects);
})();

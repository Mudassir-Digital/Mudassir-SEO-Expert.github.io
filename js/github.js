/**
 * GITHUB REST API INTEGRATION
 * Fetches real public statistics for Mudassir-SEO-Expert.
 * Displays "Data unavailable" if fetch fails or rate limited.
 */

(function () {
  'use strict';

  const GITHUB_USERNAME = 'Mudassir-SEO-Expert';

  const elRepos = document.getElementById('gh-public-repos');
  const elFollowers = document.getElementById('gh-followers');
  const elFollowing = document.getElementById('gh-following');
  const elCreated = document.getElementById('gh-created-at');
  const elStars = document.getElementById('gh-total-stars');
  const elLangContainer = document.getElementById('gh-language-container');

  async function fetchGitHubData() {
    try {
      // 1. Fetch User Profile Data
      const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
      if (!userRes.ok) throw new Error(`User API error: ${userRes.status}`);
      const userData = await userRes.json();

      // 2. Fetch Repositories Data
      const reposRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`);
      if (!reposRes.ok) throw new Error(`Repos API error: ${reposRes.status}`);
      const reposData = await reposRes.json();

      // Render Real Public Data
      if (elRepos) elRepos.textContent = userData.public_repos !== undefined ? userData.public_repos : "Data unavailable";
      if (elFollowers) elFollowers.textContent = userData.followers !== undefined ? userData.followers : "Data unavailable";
      if (elFollowing) elFollowing.textContent = userData.following !== undefined ? userData.following : "Data unavailable";
      
      if (elCreated && userData.created_at) {
        const joinDate = new Date(userData.created_at);
        elCreated.textContent = joinDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      } else if (elCreated) {
        elCreated.textContent = "Data unavailable";
      }

      // Calculate Total Stars
      let totalStars = 0;
      const langCounts = {};
      let totalLangRepos = 0;

      reposData.forEach(repo => {
        totalStars += repo.stargazers_count || 0;
        if (repo.language) {
          langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
          totalLangRepos++;
        }
      });

      if (elStars) elStars.textContent = totalStars;

      // Render Language Usage Breakdown
      renderLanguages(langCounts, totalLangRepos);

    } catch (err) {
      console.warn("GitHub API fetch error or rate limit hit. Displaying 'Data unavailable':", err);
      showDataUnavailable();
    }
  }

  function showDataUnavailable() {
    const textUnavailable = "Data unavailable";
    if (elRepos) elRepos.textContent = textUnavailable;
    if (elFollowers) elFollowers.textContent = textUnavailable;
    if (elFollowing) elFollowing.textContent = textUnavailable;
    if (elCreated) elCreated.textContent = textUnavailable;
    if (elStars) elStars.textContent = textUnavailable;
    
    if (elLangContainer) {
      elLangContainer.innerHTML = `<div style="color: var(--text-muted); font-size: 0.9rem; text-align: center; padding: 1rem;">Data unavailable</div>`;
    }
  }

  function renderLanguages(langCounts, total) {
    if (!elLangContainer) return;

    if (total === 0 || Object.keys(langCounts).length === 0) {
      elLangContainer.innerHTML = `<div style="color: var(--text-muted); font-size: 0.9rem; text-align: center; padding: 1rem;">No public repository languages detected</div>`;
      return;
    }

    const colors = {
      'HTML': '#e34c26',
      'CSS': '#563d7c',
      'JavaScript': '#f1e05a',
      'PHP': '#4f5d95',
      'TypeScript': '#3178c6',
      'Python': '#3572A5'
    };

    let legendHTML = `<div class="lang-legend-list">`;
    let cumulativePercent = 0;
    const slices = [];

    Object.entries(langCounts).forEach(([lang, count]) => {
      const pct = Math.round((count / total) * 100);
      const color = colors[lang] || '#a855f7';
      legendHTML += `
        <div class="legend-item">
          <span><span class="legend-color-dot" style="background:${color}"></span>${lang}</span>
          <strong style="color:#ffffff">${pct}%</strong>
        </div>
      `;
    });
    legendHTML += `</div>`;

    elLangContainer.innerHTML = legendHTML;
  }

  // Execute on load
  document.addEventListener('DOMContentLoaded', fetchGitHubData);
})();

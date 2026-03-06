// =============================================================================
// WESCO Customer Portal POC — App JavaScript
// Navigation, sidebar, interactions, tab switching, search/filter
// =============================================================================

document.addEventListener('DOMContentLoaded', function() {

  // ─── Mobile Sidebar Toggle ────────────────────────────────────────────
  const mobileToggle = document.querySelector('.mobile-toggle');
  const sidebar = document.querySelector('.sidebar');

  if (mobileToggle && sidebar) {
    mobileToggle.addEventListener('click', function() {
      sidebar.classList.toggle('open');
    });

    // Close sidebar on outside click (mobile)
    document.addEventListener('click', function(e) {
      if (window.innerWidth <= 768 &&
          sidebar.classList.contains('open') &&
          !sidebar.contains(e.target) &&
          !mobileToggle.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    });
  }

  // ─── Tab Switching ────────────────────────────────────────────────────
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const tabGroup = this.closest('.tab-nav').dataset.tabGroup || 'default';
      const target = this.dataset.tab;

      // Deactivate all tabs in this group
      document.querySelectorAll(`.tab-btn[data-group="${tabGroup}"]`).forEach(b => b.classList.remove('active'));
      document.querySelectorAll(`.tab-panel[data-group="${tabGroup}"]`).forEach(p => p.classList.remove('active'));

      // Also handle tabs without explicit group
      if (!tabGroup || tabGroup === 'default') {
        this.closest('.tab-nav').querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        const panels = document.querySelectorAll('.tab-panel');
        panels.forEach(p => p.classList.remove('active'));
      }

      this.classList.add('active');
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });

  // ─── Search Filtering ─────────────────────────────────────────────────
  const searchInputs = document.querySelectorAll('[data-search]');
  searchInputs.forEach(input => {
    input.addEventListener('input', function() {
      const query = this.value.toLowerCase().trim();
      const targetSelector = this.dataset.search;
      const items = document.querySelectorAll(targetSelector);

      items.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? '' : 'none';
      });
    });
  });

  // ─── Filter Dropdowns ─────────────────────────────────────────────────
  const filterSelects = document.querySelectorAll('[data-filter]');
  filterSelects.forEach(select => {
    select.addEventListener('change', function() {
      const filterAttr = this.dataset.filter;
      const filterValue = this.value.toLowerCase();
      const targetSelector = this.dataset.filterTarget;
      const items = document.querySelectorAll(targetSelector);

      items.forEach(item => {
        if (!filterValue || filterValue === 'all') {
          item.style.display = '';
          return;
        }
        const itemValue = (item.dataset[filterAttr] || '').toLowerCase();
        item.style.display = itemValue.includes(filterValue) ? '' : 'none';
      });
    });
  });

  // ─── Notification Dropdown ────────────────────────────────────────────
  const notifBtn = document.querySelector('.notif-toggle');
  const notifDropdown = document.querySelector('.notif-dropdown');

  if (notifBtn && notifDropdown) {
    notifBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      notifDropdown.classList.toggle('hidden');
    });

    document.addEventListener('click', function(e) {
      if (notifDropdown && !notifDropdown.contains(e.target)) {
        notifDropdown.classList.add('hidden');
      }
    });
  }

  // ─── Toast Notifications ──────────────────────────────────────────────
  window.showToast = function(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `fixed bottom-6 right-6 z-[9999] px-6 py-3 rounded-lg shadow-lg text-white font-medium text-sm transition-all transform translate-y-4 opacity-0`;

    const bgColors = {
      info: 'bg-[#004684]',
      success: 'bg-[#00AA13]',
      warning: 'bg-amber-500',
      error: 'bg-red-500'
    };
    toast.classList.add(bgColors[type] || bgColors.info);

    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-4', 'opacity-0');
    });

    setTimeout(() => {
      toast.classList.add('translate-y-4', 'opacity-0');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  };

  // ─── Mock Button Actions ──────────────────────────────────────────────
  document.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      const action = this.dataset.action;

      switch(action) {
        case 'download':
          showToast('Download started...', 'info');
          break;
        case 'export':
          showToast('Exporting report...', 'info');
          break;
        case 'submit':
          showToast('Request submitted successfully!', 'success');
          break;
        case 'upload':
          showToast('File upload area (demo)', 'info');
          break;
        case 'send-message':
          const textarea = document.querySelector('#message-input');
          if (textarea && textarea.value.trim()) {
            showToast('Message sent!', 'success');
            textarea.value = '';
          } else {
            showToast('Please enter a message', 'warning');
          }
          break;
        default:
          showToast(action.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()), 'info');
      }
    });
  });

  // ─── Smooth Page Transitions (for internal links) ─────────────────────
  document.querySelectorAll('a[href$=".html"]').forEach(link => {
    link.addEventListener('click', function(e) {
      // Don't interfere with external links or modifier keys
      if (this.hostname !== window.location.hostname) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;

      e.preventDefault();
      const href = this.getAttribute('href');

      document.body.style.opacity = '0.6';
      document.body.style.transition = 'opacity 0.15s';

      setTimeout(() => {
        window.location.href = href;
      }, 150);
    });
  });

  // ─── Progress Bar Animation ───────────────────────────────────────────
  const progressBars = document.querySelectorAll('.progress-fill');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.dataset.width || bar.style.width;
        bar.style.width = '0%';
        requestAnimationFrame(() => {
          bar.style.width = width;
        });
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.1 });

  progressBars.forEach(bar => {
    bar.dataset.width = bar.style.width;
    observer.observe(bar);
  });

  // ─── Current Page Highlight ───────────────────────────────────────────
  const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
  document.querySelectorAll('.sidebar-link').forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage) {
      link.classList.add('active');
    }
  });

  // ─── Animate Numbers on Load ──────────────────────────────────────────
  document.querySelectorAll('.kpi-value[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = 1000;
    const start = performance.now();

    function animate(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const current = Math.round(target * eased);

      if (prefix === '$') {
        el.textContent = prefix + current.toLocaleString();
      } else {
        el.textContent = prefix + current + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    requestAnimationFrame(animate);
  });

  // ─── Form Submission (Communications) ─────────────────────────────────
  const requestForm = document.querySelector('#request-form');
  if (requestForm) {
    requestForm.addEventListener('submit', function(e) {
      e.preventDefault();
      showToast('Service request submitted successfully!', 'success');
      this.reset();
    });
  }
});

// ─── WESCO Logo SVG ────────────────────────────────────────────────────────
function getWescoLogo(height = 28) {
  return `<svg height="${height}" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
    <text x="0" y="24" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="26" fill="white" letter-spacing="-0.5">WESCO</text>
  </svg>`;
}

function getWescoLogoDark(height = 28) {
  return `<svg height="${height}" viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg">
    <text x="0" y="24" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="26" fill="#004684" letter-spacing="-0.5">WESCO</text>
  </svg>`;
}

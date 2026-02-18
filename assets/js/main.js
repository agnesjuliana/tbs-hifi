// TBS - Main App Logic
const app = {
  _initialized: false, // Flag to prevent double initialization

  init: () => {
    // Prevent double initialization
    if (app._initialized) {
      console.log('App already initialized, skipping...');
      return;
    }
    app._initialized = true;

    // Inject UI components if not on login page
    if (!window.location.pathname.endsWith('index.html') && window.location.pathname !== '/') {
      const pageTitle = document.querySelector('[data-page-title]')?.textContent || 'Dashboard';
      components.injectSidebar();
      components.injectNavbar(pageTitle);
    }

    // Initialize tooltips, modals, etc.
    app.initModals();
  },

  initModals: () => {
    // Close modal when clicking close button or overlay
    document.addEventListener('click', (e) => {
      if (e.target.matches('[data-modal-close]')) {
        const modalId = e.target.getAttribute('data-modal-close');
        components.hideModal(modalId);
      }
      if (e.target.matches('.modal-overlay')) {
        components.hideModal(e.target.querySelector('.modal')?.parentElement?.id);
      }
    });
  },

  confirm: (message, onConfirm) => {
    if (confirm(message)) {
      onConfirm();
    }
  },

  formatDate: (dateString) => {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('id-ID', options);
  }
};

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', app.init);
} else {
  app.init();
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = app;
}

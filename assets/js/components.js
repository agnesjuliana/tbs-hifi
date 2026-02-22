// TBS - Shared Components
const components = {
  // Inject sidebar navigation
  injectSidebar: () => {
    const path = window.location.pathname;
    if (path.includes('/manager/')) {
      components.injectManagerSidebar();
    } else if (path.includes('/dispatcher/')) {
      components.injectDispatcherSidebar();
    } else if (path.includes('/operator/')) {
      components.injectOperatorSidebar();
    } else if (path.includes('/agen/')) {
      components.injectAgentSidebar();
    } else if (path.includes('/kapten/')) {
      components.injectKaptenSidebar();
    } else if (path.includes('/admin/')) {
      components.injectAdminSidebar();
    }
  },

  // Shared logout button HTML
  _logoutButton: `
    <div style="margin-top: auto; padding: 1rem; border-top: 1px solid rgba(255,255,255,0.1);">
      <a href="../index.html" style="display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; background: rgba(239, 68, 68, 0.1); color: #EF4444; border-radius: 0.5rem; text-decoration: none; font-size: 0.875rem; font-weight: 500; transition: all 0.2s;" onmouseover="this.style.background='rgba(239, 68, 68, 0.2)'" onmouseout="this.style.background='rgba(239, 68, 68, 0.1)'">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        Logout
      </a>
    </div>
  `,

  // Inject Manager sidebar
  injectManagerSidebar: () => {
    const sidebar = `
      <aside class="sidebar">
        <div class="sidebar-logo">
          <img src="../assets/img/logo.png" alt="TBS Logo">
          <div>
            <div style="font-weight: 700; font-size: 1.125rem; color: white;">TBS</div>
            <div style="font-size: 0.75rem; color: #94a3b8;">Manager Portal</div>
          </div>
        </div>
        <nav class="sidebar-nav">
          <a href="dashboard.html" data-page="dashboard">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Dashboard
          </a>
          <a href="users.html" data-page="users">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Pengguna & RBAC
          </a>
          <a href="manajemen-kapal.html" data-page="manajemen-kapal">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
            </svg>
            Manajemen Kapal
          </a>
          <a href="sdm-pandu.html" data-page="sdm-pandu">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            SDM Kapten Pandu
          </a>
          <a href="announcement.html" data-page="announcement">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
            </svg>
            Announcement
          </a>
        </nav>
        ${components._logoutButton}
      </aside>
    `;
    document.body.insertAdjacentHTML('afterbegin', sidebar);
    components.setActiveMenu();
  },

  // Inject admin sidebar (cleaned: only admin-specific menus)
  injectAdminSidebar: () => {
    const sidebar = `
      <aside class="sidebar">
        <div class="sidebar-logo">
          <img src="../assets/img/logo.png" alt="TBS Logo">
          <div>
            <div style="font-weight: 700; font-size: 1.125rem; color: white;">TBS</div>
            <div style="font-size: 0.75rem; color: #94a3b8;">Admin Portal</div>
          </div>
        </div>
        <nav class="sidebar-nav">
          <a href="dashboard.html" data-page="dashboard">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Dashboard
          </a>
          <a href="approval-agen.html" data-page="approval">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Approval Agen
          </a>
          <a href="permohonan-list.html" data-page="permohonan">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Permohonan Layanan
          </a>
          <a href="invoicing.html" data-page="invoicing">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
            </svg>
            Invoicing
          </a>
          <a href="pembayaran.html" data-page="pembayaran">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            Pembayaran
          </a>
          <a href="laporan.html" data-page="laporan">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            Laporan
          </a>
        </nav>
        ${components._logoutButton}
      </aside>
    `;
    document.body.insertAdjacentHTML('afterbegin', sidebar);
    components.setActiveMenu();
  },

  // Inject Dispatcher sidebar
  injectDispatcherSidebar: () => {
    const sidebar = `
      <aside class="sidebar">
        <div class="sidebar-logo">
          <img src="../assets/img/logo.png" alt="TBS Logo">
          <div>
            <div style="font-weight: 700; font-size: 1.125rem; color: white;">TBS</div>
            <div style="font-size: 0.75rem; color: #94a3b8;">Dispatcher Portal</div>
          </div>
        </div>
        <nav class="sidebar-nav">
          <a href="dashboard.html" data-page="dashboard">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Dashboard
          </a>
          <a href="penjadwalan.html" data-page="penjadwalan">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Penjadwalan
          </a>
          <a href="sdm-pandu.html" data-page="sdm-pandu">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            Daftar SDM Pandu
          </a>
          <a href="aset-kapal.html" data-page="aset-kapal">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
            </svg>
            Daftar Aset Kapal
          </a>
          <a href="clearance-log.html" data-page="clearance-log">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            Clearance Log
          </a>
        </nav>
        ${components._logoutButton}
      </aside>
    `;
    document.body.insertAdjacentHTML('afterbegin', sidebar);
    components.setActiveMenu();
  },

  // Inject Operator sidebar
  injectOperatorSidebar: () => {
    const sidebar = `
      <aside class="sidebar">
        <div class="sidebar-logo">
          <img src="../assets/img/logo.png" alt="TBS Logo">
          <div>
            <div style="font-weight: 700; font-size: 1.125rem; color: white;">TBS</div>
            <div style="font-size: 0.75rem; color: #94a3b8;">Operator Portal</div>
          </div>
        </div>
        <nav class="sidebar-nav">
          <a href="dashboard.html" data-page="dashboard">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Dashboard Operasi
          </a>
          <a href="history.html" data-page="history">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Riwayat Operasi
          </a>
        </nav>
        ${components._logoutButton}
      </aside>
    `;
    document.body.insertAdjacentHTML('afterbegin', sidebar);
    components.setActiveMenu();
  },

  // Inject agent sidebar
  injectAgentSidebar: () => {
    const sidebar = `
      <aside class="sidebar">
        <div class="sidebar-logo">
          <img src="../assets/img/logo.png" alt="TBS Logo">
          <div>
            <div style="font-weight: 700; font-size: 1.125rem; color: white;">TBS</div>
            <div style="font-size: 0.75rem; color: #94a3b8;">Agen Portal</div>
          </div>
        </div>
        <nav class="sidebar-nav">
          <a href="dashboard.html" data-page="dashboard">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Dashboard
          </a>
          <a href="booking-list.html" data-page="booking">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
            </svg>
            Pemesanan Layanan
          </a>
          <a href="kapal-list.html" data-page="kapal">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            Manajemen Kapal
          </a>
          <a href="tracking.html" data-page="tracking">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            Tracking & Riwayat
          </a>
          <a href="billing.html" data-page="billing">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Billing
          </a>
          <a href="profile.html" data-page="profile">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Profil & Pengaturan
          </a>
        </nav>
        ${components._logoutButton}
      </aside>
    `;
    document.body.insertAdjacentHTML('afterbegin', sidebar);
    components.setActiveMenu();
  },

  // Inject captain sidebar (simplified: dashboard only)
  injectKaptenSidebar: () => {
    const sidebar = `
      <aside class="sidebar">
        <div class="sidebar-logo">
          <img src="../assets/img/logo.png" alt="TBS Logo">
          <div>
            <div style="font-weight: 700; font-size: 1.125rem; color: white;">TBS</div>
            <div style="font-size: 0.75rem; color: #94a3b8;">Kapten Portal</div>
          </div>
        </div>
        <nav class="sidebar-nav">
          <a href="dashboard.html" data-page="dashboard">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Dashboard
          </a>
          <a href="review-log.html" data-page="review-log">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7v4m-4-2h8" />
            </svg>
            Review Log
          </a>
        </nav>
        ${components._logoutButton}
      </aside>
    `;
    document.body.insertAdjacentHTML('afterbegin', sidebar);
    components.setActiveMenu();
  },

  // Inject top navbar
  injectNavbar: (pageTitle) => {
    const path = window.location.pathname;
    let userName = 'Admin TBS';
    let userRole = 'Administrator';

    if (path.includes('/manager/')) {
      userName = 'Ir. Surya Dharma';
      userRole = 'Manager';
    } else if (path.includes('/dispatcher/')) {
      userName = 'Hendra Wijaya';
      userRole = 'Dispatcher';
    } else if (path.includes('/operator/')) {
      userName = 'Siti Rahayu';
      userRole = 'Operator';
    } else if (path.includes('/agen/')) {
      userName = 'PT Samudera Lines';
      userRole = 'Agen Kapal';
    } else if (path.includes('/kapten/')) {
      userName = 'Kapten Budi Santoso';
      userRole = 'Kapten Pandu';
    }

    const navbar = `
      <div class="top-navbar">
        <h1 style="font-size: 1.5rem; font-weight: 700; color: #1e293b;">${pageTitle}</h1>
        <div style="display: flex; align-items: center; gap: 1rem;">
          <button style="background: transparent; border: none; cursor: pointer; color: #64748b; padding: 0.5rem; border-radius: 0.5rem; transition: all 0.2s;" onmouseover="this.style.background='#f1f5f9'" onmouseout="this.style.background='transparent'">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </button>
          <div style="display: flex; align-items: center; gap: 0.75rem;">
            <div style="text-align: right;">
              <div style="font-weight: 600; font-size: 0.875rem; color: #1e293b;">${userName}</div>
              <div style="font-size: 0.75rem; color: #64748b;">${userRole}</div>
            </div>
            <button style="background: #e0f2fe; border: none; cursor: pointer; color: #0284c7; padding: 0.5rem; border-radius: 0.5rem; transition: all 0.2s;" onmouseover="this.style.background='#bae6fd'" onmouseout="this.style.background='#e0f2fe'" onclick="window.location.href='../index.html'">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    `;

    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
      mainContent.insertAdjacentHTML('afterbegin', navbar);
    }
  },

  // Set active menu based on current page
  setActiveMenu: () => {
    const currentPage = window.location.pathname.split('/').pop().replace('.html', '');
    const menuItems = document.querySelectorAll('.sidebar-nav a');

    menuItems.forEach(item => {
      const page = item.getAttribute('data-page');
      if (currentPage.includes(page) || (currentPage === '' && page === 'dashboard')) {
        item.classList.add('active');
      }
    });
  },

  // Initialize dropdown
  initDropdown: () => {
    const userMenuBtn = document.getElementById('userMenuBtn');
    const userMenu = document.getElementById('userMenu');

    if (userMenuBtn && userMenu) {
      userMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        userMenu.classList.toggle('hidden');
      });

      document.addEventListener('click', () => {
        userMenu.classList.add('hidden');
      });
    }
  },

  // Show toast notification
  showToast: (message, type = 'success') => {
    const icons = {
      success: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="color: #10B981;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>',
      error: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="color: #EF4444;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>',
      warning: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="color: #F59E0B;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>'
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      ${icons[type]}
      <span style="font-weight: 500;">${message}</span>
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3000);
  },

  // Show modal
  showModal: (modalId) => {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.remove('hidden');
    }
  },

  // Hide modal
  hideModal: (modalId) => {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.classList.add('hidden');
    }
  },

  // Initialize modal close buttons
  initModals: () => {
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
          overlay.classList.add('hidden');
        }
      });
    });

    document.querySelectorAll('[data-modal-close]').forEach(btn => {
      btn.addEventListener('click', () => {
        const modalId = btn.getAttribute('data-modal-close');
        components.hideModal(modalId);
      });
    });
  }
};

// Note: Initialization is now handled by main.js
// The DOMContentLoaded listener has been removed to prevent double injection

# TBS Admin Showcase Website

Sistem Pemanduan & Penundaan Kapal (Tug Boat Service) - Admin Panel Showcase

## 📋 Overview

Website showcase statis untuk demonstrasi sistem TBS (Tug Boat Service) kepada klien. Dibangun menggunakan **HTML**, **Tailwind CSS**, dan **Vanilla JavaScript** tanpa framework untuk kemudahan deployment dan presentasi.

## 🎯 Fitur Utama

### POV Admin - 10 Modul

1. **Dashboard Operasional**
   - Real-time statistics
   - Chart permohonan 7 hari terakhir
   - Resource availability status
   - Recent activity log

2. **Manajemen Permohonan Layanan**
   - Daftar permohonan dengan filter
   - Detail permohonan
   - Approve/reject permohonan
   - Add new permohonan

3. **Penjadwalan & Penugasan**
   - Calendar view
   - Assign pandu, tugboat, speedboat
   - Conflict checking
   - Upcoming schedules

4. **Manajemen SDM - Kapten Pandu**
   - CRUD kapten pandu
   - Status management (Aktif, Cuti, Tidak Tersedia)
   - Riwayat penugasan

5. **Manajemen Aset (Tugboat & Speedboat)**
   - Grid card view
   - Filter by type
   - Status tracking (Available, In Use, Maintenance)
   - Maintenance scheduling

6. **Monitoring Operasional**
   - Active operations board
   - Real-time progress tracking
   - Operation log history

7. **Manajemen Invoicing**
   - Generate invoice
   - Invoice preview
   - Status tracking (Belum Dibayar, Sudah Dibayar)
   - Export to PDF

8. **Manajemen Pembayaran**
   - Transaction monitoring
   - Payment gateway integration (simulated)
   - Status tracking (Success, Pending, Failed)

9. **Laporan & Arsip**
   - Multiple report types (Operasional, Aset, Pendapatan, Kinerja)
   - Date range selector
   - Export to PDF/Excel (simulated)
   - Summary statistics

10. **Manajemen Pengguna & RBAC**
    - User management (Admin, Agen, Kapten Pandu)
    - Permission matrix visualization
    - Reset password & deactivate users

## 🚀 Cara Menjalankan

### Metode 1: Langsung di Browser
1. Buka folder project
2. Double-click file `index.html`
3. Login dengan credentials:
   - Email: `admin@tbs.com`
   - Password: `admin123`

### Metode 2: Local Server (Recommended)

Menggunakan Python:
```bash
python -m http.server 8000
```

Atau menggunakan Node.js:
```bash
npx http-server -p 8000
```

Kemudian buka: `http://localhost:8000`

## 📁 Struktur Folder

```
tbs/
├── index.html                 # Login page
├── admin/                     # Admin pages
│   ├── dashboard.html
│   ├── permohonan-list.html
│   ├── penjadwalan.html
│   ├── sdm-pandu.html
│   ├── aset-kapal.html
│   ├── monitoring.html
│   ├── invoicing.html
│   ├── pembayaran.html
│   ├── laporan.html
│   └── users.html
├── assets/
│   ├── css/
│   │   └── custom.css        # Custom styles & branding
│   ├── js/
│   │   ├── components.js     # Shared components (sidebar, navbar)
│   │   ├── main.js          # Utilities
│   │   └── mock-data.js     # Mock data untuk demo
│   └── img/
│       └── logo.png         # TBS logo
└── README.md
```

## 🎨 Technology Stack

- **HTML5**: Semantic markup
- **Tailwind CSS v3**: Utility-first CSS framework (via CDN)
- **Vanilla JavaScript**: No framework dependencies
- **Chart.js**: Dashboard visualizations
- **Google Fonts (Inter)**: Modern typography
- **Heroicons**: Consistent iconography

## 🎨 Design System

### Color Palette
- **Primary**: Sky Blue (#0EA5E9) - Maritime theme
- **Secondary**: Teal (#14B8A6) - Water/sea theme
- **Success**: Green (#10B981)
- **Warning**: Amber (#F59E0B)
- **Danger**: Red (#EF4444)
- **Neutral**: Slate (50-900)

### Components
- Modern card-based layout
- Responsive tables
- Interactive modals
- Toast notifications
- Status badges
- Progress bars

## 🔄 Interaktivitas

- ✅ Modal untuk form & detail
- ✅ Filter & search tables
- ✅ Toast notifications
- ✅ Dropdown menus
- ✅ Calendar navigation
- ✅ Progress tracking
- ✅ Simulated data operations

## 📝 Mock Data

Website ini menggunakan mock data yang realistis untuk demonstrasi:
- Permohonan layanan
- Kapten pandu
- Tugboat & speedboat
- Operasi aktif
- Invoices & pembayaran
- Users & roles

Data tersimpan di `assets/js/mock-data.js` dan dapat dengan mudah dimodifikasi.

## 🚀 Next Steps (Implementasi dengan Framework)

Untuk implementasi production, pertimbangkan:
- **Backend**: Node.js + Express / Laravel / Django
- **Frontend Framework**: Next.js / React / Vue.js
- **Database**: PostgreSQL / MySQL
- **Authentication**: JWT / OAuth2
- **Payment Gateway**: Midtrans / Xendit
- **Real-time**: WebSocket / Socket.io
- **Deployment**: Vercel / AWS / VPS

## 📱 Browser Compatibility

- ✅ Chrome (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)

## 🎯 Use Case

Website ini didesain untuk:
1. **Presentasi ke klien** - Showcase alur sistem secara visual
2. **Proof of concept** - Validasi requirements & workflow
3. **UI/UX testing** - Feedback dari stakeholders
4. **Development reference** - Blueprint untuk implementasi framework

## 👥 Target Users

- **Admin TBS**: Pengelola sistem pelabuhan
- **Agen Kapal**: Client yang mengajukan permohonan
- **Kapten Pandu**: Field operator

## 📄 License

Showcase project for demonstration purposes.

## 📧 Contact

For more information about TBS implementation, please contact the development team.

---

**© 2024 TBS - Tug Boat Service**  
*Sistem Pemanduan dan Penundaan Kapal*

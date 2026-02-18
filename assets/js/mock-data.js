// TBS - Mock Data for Showcase
const mockData = {
  // Permohonan data
  permohonan: [
    {
      id: 'PMH-2024-001',
      namaKapal: 'MV Ocean Glory',
      agenKapal: 'PT Samudera Lines',
      jenisLayanan: 'Pemanduan + Penundaan',
      jenisKegiatan: 'Inbound',
      gt: 45000,
      loa: 185,
      draft: 12.5,
      bendera: 'Panama',
      eta: '2024-02-07 14:00',
      etd: null,
      status: 'Menunggu Verifikasi',
      catatan: 'Muatan kontainer, prioritas tinggi'
    },
    {
      id: 'PMH-2024-002',
      namaKapal: 'MV Pacific Star',
      agenKapal: 'PT Pelayaran Nusantara',
      jenisLayanan: 'Pemanduan',
      jenisKegiatan: 'Outbound',
      gt: 32000,
      loa: 165,
      draft: 10.2,
      bendera: 'Indonesia',
      eta: null,
      etd: '2024-02-07 16:30',
      status: 'Terjadwal',
      catatan: ''
    },
    {
      id: 'PMH-2024-003',
      namaKapal: 'MV Eastern Wind',
      agenKapal: 'PT Global Shipping',
      jenisLayanan: 'Pemanduan + Penundaan',
      jenisKegiatan: 'Shifting',
      gt: 28000,
      loa: 155,
      draft: 9.8,
      bendera: 'Singapore',
      eta: '2024-02-08 08:00',
      etd: '2024-02-08 10:00',
      status: 'Menunggu Verifikasi',
      catatan: 'Perpindahan ke dermaga 3'
    }
  ],

  // Agent-specific data
  agenBookings: [
    {
      id: 'PMH-2024-001',
      vesselId: 'VSL-001',
      vesselName: 'MV Ocean Glory',
      serviceType: 'Pemanduan + Penundaan',
      movementType: 'Inbound',
      eta: '2024-02-07 14:00',
      etd: null,
      status: 'Scheduled',
      pilotAssigned: 'Kapten Budi Santoso',
      tugboatAssigned: 'TB Samudra 2',
      createdDate: '2024-02-01',
      approvedDate: '2024-02-02',
      notes: 'Muatan kontainer, prioritas tinggi'
    },
    {
      id: 'PMH-2024-004',
      vesselId: 'VSL-002',
      vesselName: 'MV Harmony Star',
      serviceType: 'Pemanduan',
      movementType: 'Outbound',
      eta: null,
      etd: '2024-02-08 10:00',
      status: 'Submitted',
      pilotAssigned: null,
      tugboatAssigned: null,
      createdDate: '2024-02-07',
      approvedDate: null,
      notes: ''
    },
    {
      id: 'PMH-2024-005',
      vesselId: 'VSL-003',
      vesselName: 'MV Global Trader',
      serviceType: 'Pemanduan + Penundaan',
      movementType: 'Shifting',
      eta: '2024-02-09 08:00',
      etd: '2024-02-09 10:00',
      status: 'Approved',
      pilotAssigned: 'Kapten Agus Wijaya',
      tugboatAssigned: 'TB Samudra 1',
      createdDate: '2024-02-06',
      approvedDate: '2024-02-07',
      notes: 'Perpindahan ke dermaga 5'
    },
    {
      id: 'PMH-2024-006',
      vesselName: 'MV Sea Breeze',
      vesselId: null, // Temporary vessel
      serviceType: 'Pemanduan',
      movementType: 'Inbound',
      eta: '2024-02-10 15:00',
      etd: null,
      status: 'Completed',
      pilotAssigned: 'Kapten Rudi Hartono',
      tugboatAssigned: null,
      createdDate: '2024-01-28',
      approvedDate: '2024-01-29',
      completedDate: '2024-02-01',
      notes: ''
    }
  ],

  agenVessels: [
    {
      id: 'VSL-001',
      name: 'MV Ocean Glory',
      imo: 'IMO1234567',
      gt: 45000,
      loa: 185,
      draft: 12.5,
      flag: 'Panama',
      type: 'Container',
      status: 'Saved',
      lastUsed: '2024-02-07',
      bookingCount: 12
    },
    {
      id: 'VSL-002',
      name: 'MV Harmony Star',
      imo: 'IMO7654321',
      gt: 32000,
      loa: 165,
      draft: 10.2,
      flag: 'Singapore',
      type: 'Bulk Carrier',
      status: 'Saved',
      lastUsed: '2024-02-08',
      bookingCount: 8
    },
    {
      id: 'VSL-003',
      name: 'MV Global Trader',
      imo: 'IMO9876543',
      gt: 28000,
      loa: 155,
      draft: 9.8,
      flag: 'Indonesia',
      type: 'General Cargo',
      status: 'Saved',
      lastUsed: '2024-02-09',
      bookingCount: 15
    },
    // Temporary vessels (used in bookings but not saved)
    {
      id: 'VSL-TEMP-001',
      name: 'MV Sea Breeze',
      imo: null,
      gt: 22000,
      loa: 142,
      draft: 8.5,
      flag: 'Malaysia',
      type: 'Tanker',
      status: 'Temporary',
      lastUsed: '2024-02-01',
      bookingCount: 1,
      bookingId: 'PMH-2024-006'
    },
    {
      id: 'VSL-TEMP-002',
      name: 'MV Eastern Dawn',
      imo: null,
      gt: 18000,
      loa: 138,
      draft: 7.8,
      flag: 'Thailand',
      type: 'Container',
      status: 'Temporary',
      lastUsed: '2024-01-25',
      bookingCount: 1,
      bookingId: 'PMH-2024-XXX'
    }
  ],

  agenInvoices: [
    {
      id: 'INV-AG-001',
      bookingId: 'PMH-2024-006',
      noInvoice: 'INV/TBS/II/2024/AG-001',
      namaKapal: 'MV Sea Breeze',
      tanggal: '2024-02-02',
      layanan: ['Pemanduan Inbound'],
      subtotal: 12000000,
      pajak: 1320000,
      total: 13320000,
      status: 'Sudah Dibayar',
      jatuhTempo: '2024-02-16',
      paidDate: '2024-02-05'
    },
    {
      id: 'INV-AG-002',
      bookingId: 'PMH-2024-001',
      noInvoice: 'INV/TBS/II/2024/AG-002',
      namaKapal: 'MV Ocean Glory',
      tanggal: '2024-02-08',
      layanan: ['Pemanduan Inbound', 'Penundaan (2 Tug)'],
      subtotal: 25000000,
      pajak: 2750000,
      total: 27750000,
      status: 'Belum Dibayar',
      jatuhTempo: '2024-02-22',
      paidDate: null
    }
  ],

  agenProfile: {
    companyName: 'PT Samudera Lines',
    npwp: '01.234.567.8-901.000',
    address: 'Jl. Pelabuhan No. 123, Jakarta Utara 14440',
    phone: '+62 21 1234 5678',
    email: 'info@samudralines.com',
    contactPerson: 'Bapak Ahmad Wijaya',
    contactPhone: '+62 812 3456 7890'
  },

  // Captain (Kapten) tasks data
  kaptenTasks: [
    {
      id: 'TSK-2024-001',
      vesselName: 'MV Ocean Glory',
      vesselGt: 45000,
      serviceType: 'Pemanduan + Penundaan',
      movementType: 'Inbound',
      scheduledTime: '2024-02-07 14:00',
      status: 'In Progress',
      tugboatAssigned: 'TB Samudra 2',
      startedAt: '2024-02-07 14:00',
      completedAt: null,
      completionNotes: null,
      notes: 'Muatan kontainer, prioritas tinggi'
    },
    {
      id: 'TSK-2024-002',
      vesselName: 'MV Pacific Star',
      vesselGt: 32000,
      serviceType: 'Pemanduan',
      movementType: 'Outbound',
      scheduledTime: '2024-02-07 16:30',
      status: 'Assigned',
      tugboatAssigned: null,
      startedAt: null,
      completedAt: null,
      completionNotes: null,
      notes: ''
    },
    {
      id: 'TSK-2024-003',
      vesselName: 'MV Eastern Wind',
      vesselGt: 28000,
      serviceType: 'Pemanduan + Penundaan',
      movementType: 'Shifting',
      scheduledTime: '2024-02-08 08:00',
      status: 'Assigned',
      tugboatAssigned: 'TB Nusantara 1',
      startedAt: null,
      completedAt: null,
      completionNotes: null,
      notes: 'Perpindahan ke dermaga 3'
    },
    {
      id: 'TSK-2024-004',
      vesselName: 'MV Harbor Queen',
      vesselGt: 38000,
      serviceType: 'Pemanduan',
      movementType: 'Inbound',
      scheduledTime: '2024-02-06 10:30',
      status: 'Completed',
      tugboatAssigned: null,
      startedAt: '2024-02-06 10:30',
      completedAt: '2024-02-06 12:45',
      completionNotes: 'Operasi lancar, cuaca baik',
      notes: ''
    },
    {
      id: 'TSK-2024-005',
      vesselName: 'MV Sea Breeze',
      vesselGt: 22000,
      serviceType: 'Pemanduan',
      movementType: 'Outbound',
      scheduledTime: '2024-02-05 15:00',
      status: 'Completed',
      tugboatAssigned: null,
      startedAt: '2024-02-05 15:00',
      completedAt: '2024-02-05 16:30',
      completionNotes: null,
      notes: ''
    },
    {
      id: 'TSK-2024-006',
      vesselName: 'MV Golden Star',
      vesselGt: 41000,
      serviceType: 'Pemanduan + Penundaan',
      movementType: 'Inbound',
      scheduledTime: '2024-02-04 09:00',
      status: 'Completed',
      tugboatAssigned: 'TB Samudra 1',
      startedAt: '2024-02-04 09:00',
      completedAt: '2024-02-04 11:45',
      completionNotes: 'Kondisi arus kuat, butuh extra time untuk manuver',
      notes: 'Special handling required'
    }
  ],

  // Existing admin data below
  kaptenPandu: [
    {
      id: 'KP-001',
      nama: 'Kapten Budi Santoso',
      nip: '198501012010011001',
      sertifikasi: 'Pandu Tingkat 1',
      level: 'Senior',
      kontak: '081234567890',
      status: 'Aktif',
      email: 'budi.santoso@tbs.com'
    },
    {
      id: 'KP-002',
      nama: 'Kapten Agus Wijaya',
      nip: '199002152012011002',
      sertifikasi: 'Pandu Tingkat 1',
      level: 'Senior',
      kontak: '081234567891',
      status: 'Aktif',
      email: 'agus.wijaya@tbs.com'
    },
    {
      id: 'KP-003',
      nama: 'Kapten Eko Prasetyo',
      nip: '199505202015011003',
      sertifikasi: 'Pandu Tingkat 2',
      level: 'Junior',
      kontak: '081234567892',
      status: 'Cuti',
      email: 'eko.prasetyo@tbs.com'
    },
    {
      id: 'KP-004',
      nama: 'Kapten Rudi Hartono',
      nip: '198803102013011004',
      sertifikasi: 'Pandu Tingkat 1',
      level: 'Senior',
      kontak: '081234567893',
      status: 'Aktif',
      email: 'rudi.hartono@tbs.com'
    }
  ],

  // Aset kapal data
  asetKapal: [
    {
      id: 'TUG-001',
      nama: 'TB Samudra 1',
      jenis: 'Tugboat',
      daya: 3200,
      kapasitas: 'Heavy Duty',
      status: 'Available',
      nextMaintenance: '2024-03-15'
    },
    {
      id: 'TUG-002',
      nama: 'TB Samudra 2',
      jenis: 'Tugboat',
      daya: 2800,
      kapasitas: 'Heavy Duty',
      status: 'In Use',
      nextMaintenance: '2024-04-20'
    },
    {
      id: 'TUG-003',
      nama: 'TB Nusantara 1',
      jenis: 'Tugboat',
      daya: 2500,
      kapasitas: 'Medium',
      status: 'Available',
      nextMaintenance: '2024-02-28'
    },
    {
      id: 'SPD-001',
      nama: 'SB Cepat 1',
      jenis: 'Speedboat',
      daya: 450,
      kapasitas: '8 Persons',
      status: 'Available',
      nextMaintenance: '2024-03-01'
    },
    {
      id: 'SPD-002',
      nama: 'SB Cepat 2',
      jenis: 'Speedboat',
      daya: 450,
      kapasitas: '8 Persons',
      status: 'Maintenance',
      nextMaintenance: '2024-02-10'
    }
  ],

  // Operasi aktif
  operasiAktif: [
    {
      id: 'OPS-001',
      namaKapal: 'MV Ocean Glory',
      kaptenPandu: 'Kapten Budi Santoso',
      tugboat: 'TB Samudra 2',
      speedboat: 'SB Cepat 1',
      jamMulai: '14:00',
      estimasiSelesai: '16:00',
      status: 'Sedang Berjalan',
      progress: 60
    },
    {
      id: 'OPS-002',
      namaKapal: 'MV Harbor Queen',
      kaptenPandu: 'Kapten Agus Wijaya',
      tugboat: null,
      speedboat: null,
      jamMulai: '15:30',
      estimasiSelesai: '17:00',
      status: 'Belum Mulai',
      progress: 0
    }
  ],

  // Invoice data
  invoices: [
    {
      id: 'INV-2024-001',
      noInvoice: 'INV/TBS/II/2024/001',
      namaKapal: 'MV Ocean Glory',
      agenKapal: 'PT Samudera Lines',
      tanggal: '2024-02-01',
      layanan: ['Pemanduan Masuk', 'Penundaan (2 Tug)'],
      subtotal: 25000000,
      pajak: 2750000,
      total: 27750000,
      status: 'Belum Dibayar',
      jatuhTempo: '2024-02-15'
    },
    {
      id: 'INV-2024-002',
      noInvoice: 'INV/TBS/II/2024/002',
      namaKapal: 'MV Pacific Star',
      agenKapal: 'PT Pelayaran Nusantara',
      tanggal: '2024-02-03',
      layanan: ['Pemanduan Keluar'],
      subtotal: 12000000,
      pajak: 1320000,
      total: 13320000,
      status: 'Sudah Dibayar',
      jatuhTempo: '2024-02-17'
    }
  ],

  // Pembayaran data
  pembayaran: [
    {
      id: 'PAY-001',
      invoiceId: 'INV-2024-002',
      noReferensi: 'PG-20240203-XY123',
      metode: 'Transfer Bank',
      tanggalBayar: '2024-02-03 10:25:00',
      jumlah: 13320000,
      status: 'Success',
      buktiTransfer: 'receipt-001.pdf'
    }
  ],

  // Users data
  users: [
    {
      id: 'USR-001',
      nama: 'Admin Utama',
      email: 'admin@tbs.com',
      role: 'Admin',
      status: 'Aktif',
      lastLogin: '2024-02-07 12:00:00'
    },
    {
      id: 'USR-002',
      nama: 'PT Samudera Lines',
      email: 'info@samudralines.com',
      role: 'Agen Kapal',
      status: 'Aktif',
      lastLogin: '2024-02-07 09:30:00'
    },
    {
      id: 'USR-003',
      nama: 'Kapten Budi Santoso',
      email: 'budi.santoso@tbs.com',
      role: 'Kapten Pandu',
      status: 'Aktif',
      lastLogin: '2024-02-07 11:45:00'
    }
  ]
};

// Helper functions
const helpers = {
  formatCurrency: (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  },

  formatDate: (dateString) => {
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  },

  getStatusBadge: (status) => {
    const badges = {
      'Menunggu Verifikasi': 'badge-warning',
      'Terjadwal': 'badge-info',
      'Sedang Berjalan': 'badge-info',
      'Selesai': 'badge-success',
      'Dibatalkan': 'badge-danger',
      'Aktif': 'badge-success',
      'Cuti': 'badge-warning',
      'Tidak Tersedia': 'badge-secondary',
      'Available': 'badge-success',
      'In Use': 'badge-info',
      'Maintenance': 'badge-warning',
      'Belum Dibayar': 'badge-warning',
      'Sudah Dibayar': 'badge-success',
      'Success': 'badge-success',
      'Pending': 'badge-warning',
      'Failed': 'badge-danger',
      'Belum Mulai': 'badge-secondary',
      // Captain task statuses
      'Assigned': 'badge-warning',
      'In Progress': 'badge-info',
      'Completed': 'badge-success',
      // Agent booking statuses
      'Submitted': 'badge-warning',
      'Approved': 'badge-info',
      'Scheduled': 'badge-info'
    };
    return badges[status] || 'badge-secondary';
  }
};

# Sistem Inventaris Dinamis - SMK Skill Station

Sistem manajemen inventaris yang memungkinkan admin untuk menambah, mengedit, dan menghapus item inventaris dengan mudah.

## Fitur Utama

### ✅ Manajemen Item
- **Tambah Item Baru**: Klik tombol "+ Tambah Item" untuk menambah item baru
- **Edit Item**: Klik tombol "Edit" pada setiap item untuk mengubah informasi
- **Hapus Item**: Klik tombol "Hapus" untuk menghapus item (dengan konfirmasi)
- **Lihat Detail**: Klik tombol "Lihat Detail" untuk melihat informasi lengkap item

### ✅ Pencarian
- Fitur pencarian real-time untuk mencari item berdasarkan nama atau kategori

### ✅ Kategori Item
- Hardware
- Software
- Furniture
- Equipment
- Other

### ✅ Status Item
- Available (Tersedia)
- Not Available (Tidak Tersedia)
- Maintenance (Perawatan)
- Damaged (Rusak)

### ✅ Kondisi Item
- Good (Baik)
- Fair (Cukup)
- Poor (Buruk)
- Damaged (Rusak)

## Cara Penggunaan

1. **Buka Halaman Admin**: Akses `rpl_final.html` di browser
2. **Lihat Inventaris**: Item akan dimuat secara otomatis dari localStorage
3. **Tambah Item**:
   - Klik tombol "+ Tambah Item"
   - Isi form dengan informasi item
   - Klik "Simpan"
4. **Edit Item**:
   - Klik tombol "Edit" pada item yang ingin diubah
   - Ubah informasi yang diperlukan
   - Klik "Simpan"
5. **Hapus Item**:
   - Klik tombol "Hapus" pada item
   - Konfirmasi penghapusan
6. **Cari Item**:
   - Ketik di kolom pencarian
   - Hasil akan muncul secara real-time

## Struktur File

```
admin/
├── rpl_final.html          # Halaman utama inventaris RPL
├── css/
│   └── styles.css          # Styling untuk semua komponen
├── js/
│   └── inventory.js        # Logika JavaScript untuk manajemen inventaris
└── README.md              # Dokumentasi ini
```

## Teknologi

- **HTML5**: Struktur halaman
- **CSS3**: Styling dan responsive design
- **JavaScript ES6+**: Logika aplikasi dengan class-based approach
- **localStorage**: Penyimpanan data lokal di browser

## Data Persistence

Data inventaris disimpan secara otomatis di localStorage browser, sehingga:
- Data tetap ada meskipun halaman di-refresh
- Data hilang jika cache browser dibersihkan
- Cocok untuk demo dan penggunaan sementara

## Demo

Untuk menjalankan demo:
1. Buka terminal di folder `admin/`
2. Jalankan: `python -m http.server 8000`
3. Buka browser dan akses: `http://localhost:8000/rpl_final.html`

## Fitur Tambahan yang Dapat Ditambahkan

- Export data ke Excel/CSV
- Import data dari file
- Pagination untuk banyak item
- Filter berdasarkan kategori/status
- Notifikasi/alert yang lebih baik
- Backup dan restore data
- Multi-user support
- Database integration (MySQL/MongoDB)

## Lisensi

Sistem ini dibuat untuk keperluan pendidikan dan dapat dimodifikasi sesuai kebutuhan.

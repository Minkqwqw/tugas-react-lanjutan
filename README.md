# Tugas React Lanjutan - Pekan 4

Repositori ini merupakan monorepo untuk tugas **Pekan 4** (Protected Routes & Authorization Service).

## Preview Tampilan Tugas
- Halaman Login & Dashboard Protection
![Preview Tampilan Login](./img/pertemuan-4-auth.png)
- Tampilan Homepage dengan Harga Rupiah (Fix)
![Preview Tampilan Homepage](./img/pertemuan-4-homepage.png)

## Struktur Direktori
- `backend/` : Berisi source code backend menggunakan **Laravel 11**.
- `frontend/` : Berisi source code frontend menggunakan **React.js + Vite** dan **Tailwind CSS + Flowbite**.

## Fitur yang Diimplementasikan
Berdasarkan instruksi tugas, fitur-fitur berikut telah diimplementasikan:

### Backend (Laravel)
1. **Role-Based Access Control (RBAC)**:
   - Implementasi `AdminMiddleware` untuk melindungi route CRUD.
   - Pembedaan field `role` ('admin' vs 'user') pada tabel `users`.
2. **API Security**:
   - Penggunaan **Laravel Sanctum** untuk otentikasi berbasis token.

### Frontend (React + Flowbite)
1. **Authorization Service (AuthContext)**:
   - Mengelola state pengguna, token, dan peran (role) secara terpusat.
   - Fungsi login/register otomatis menyimpan token ke `localStorage`.
2. **Protected Routes**:
   - Implementasi komponen `ProtectedRoute` yang membatasi akses halaman berdasarkan status login dan role.
   - User biasa akan dialihkan (redirect) jika mencoba mengakses dashboard admin.
3. **Navigasi Dinamis**:
   - Menu "Admin Dashboard" hanya muncul pada Navbar jika pengguna memiliki role 'admin'.
   - Dropdown profil menyesuaikan opsi berdasarkan hak akses.
4. **Fix Harga Rupiah**:
   - Memperbaiki konversi harga buku menjadi standar Rupiah (contoh: 24.99 menjadi Rp 24.990) menggunakan lokalisasi `id-ID`.

## Cara Menjalankan Aplikasi

### 1. Backend
Pastikan Anda sudah menjalankan MySQL Server dan telah mengimport/setup database `booksales_db`.
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate:fresh --seed
php artisan serve --port=8000
```

### 2. Frontend
Buka terminal baru:
```bash
cd frontend
npm install
npm run dev
```
Akses aplikasi melalui browser pada `http://localhost:5173`.

# Tugas React Lanjutan - Pekan 3

Repositori ini merupakan monorepo untuk tugas **Pekan 3** (Fitur Registrasi Pengguna).

## Preview Tampilan Tugas
- Tampilan Registrasi
![Preview Tampilan Registrasi](./img/pertemuan-3-register.png)
- Tampilan Login
![Preview Tampilan Login](./img/pertemuan-3-login.png)

## Struktur Direktori
- `backend/` : Berisi source code backend menggunakan **Laravel 11**.
- `frontend/` : Berisi source code frontend menggunakan **React.js + Vite** dan **Tailwind CSS + Flowbite**.

## Fitur yang Diimplementasikan
Berdasarkan instruksi tugas, fitur-fitur berikut telah diimplementasikan:

### Backend (Laravel)
1. **Schema Database**:
   - Menambahkan field `username` yang unik pada tabel `users`.
2. **REST API Registration**:
   - Endpoint `POST /api/register` yang memproses `name`, `username`, `email`, dan `password`.
   - Validasi backend untuk memastikan unikitas email dan username.
3. **Authentication**:
   - Mendukung login menggunakan **email** maupun **username**.

### Frontend (React + Flowbite)
1. **Fitur Registrasi**:
   - Form registrasi dengan field lengkap: **Nama Lengkap, Username, Email, dan Password**.
   - Validasi form (panjang password minimal 8 karakter, field wajib diisi).
2. **UI / UX**:
   - Desain responsif dan modern menggunakan **Flowbite-React**.
   - Tema warna konsisten **Teal (#007979)**.
   - Feedback error yang informatif menggunakan komponen **Alert**.
3. **Keamanan**:
   - Password dienkripsi menggunakan hashing di sisi backend.
   - Token disimpan aman di localStorage setelah registrasi berhasil.

## Cara Menjalankan Aplikasi

### 1. Backend
Pastikan Anda sudah menjalankan MySQL Server dan telah mengimport/setup database `booksales_db`.
```bash
cd backend
composer install
cp .env.example .env
# pastikan DB_DATABASE=booksales_db dan DB_CONNECTION=mysql di file .env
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

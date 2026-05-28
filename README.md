# Tugas React Lanjutan - Pekan 1

Repositori ini merupakan monorepo untuk tugas **Pekan 1** (React Flowbite + Laravel dengan Database yang sudah ada).

## Preview Tampilan
![Preview Tampilan](./img/pertemuan-1.png)

## Struktur Direktori
- `backend/` : Berisi source code backend menggunakan **Laravel 11**.
- `frontend/` : Berisi source code frontend menggunakan **React.js + Vite** dan **Tailwind CSS + Flowbite**.

## Fitur yang Diimplementasikan
Berdasarkan instruksi tugas, fitur-fitur berikut telah diimplementasikan:

### Backend (Laravel)
1. **Model & Controller**: 
   - `GenreController` & `AuthorController` telah dibuat.
   - Menggunakan tabel database `genres` dan `authors` yang telah ada (`booksales_db`).
2. **REST API Endpoints**:
   - `GET /api/genres` : Mengambil daftar data genre.
   - `POST /api/genres` : Menyimpan data genre baru dengan validasi `name` (required, string, max:255).
   - `GET /api/authors` : Mengambil daftar data author.
   - `POST /api/authors` : Menyimpan data author baru dengan validasi `name`.
3. **CORS**: Dikonfigurasi agar mengizinkan request dari origin frontend `http://localhost:5173`.

### Frontend (React + Flowbite)
1. **Halaman Admin Genre (`/genres`)**:
   - Menampilkan data *Genre* menggunakan **Flowbite Table**.
   - Menyediakan form input di dalam **Flowbite Modal** untuk *Create Genre* baru.
   - Mengambil data melalui API via `axios`.
2. **Halaman Admin Author (`/authors`)**:
   - Menampilkan data *Author* menggunakan **Flowbite Table**.
   - Menyediakan form input di dalam **Flowbite Modal** untuk *Create Author* baru.
   - Mengambil data melalui API via `axios`.
3. **UI / UX**: Menggunakan library komponen *Flowbite-React* dan *Tailwind CSS* untuk desain antarmuka yang modern, responsif, dan rapi.

## Cara Menjalankan Aplikasi

### 1. Backend
Pastikan Anda sudah menjalankan MySQL Server dan telah mengimport/setup database `booksales_db`.
```bash
cd backend
composer install
cp .env.example .env
# pastikan DB_DATABASE=booksales_db dan DB_CONNECTION=mysql di file .env
php artisan key:generate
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

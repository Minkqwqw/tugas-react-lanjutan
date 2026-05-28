# Tugas React Lanjutan - Pekan 2

Repositori ini merupakan monorepo untuk tugas **Pekan 2** (Melengkapi CRUD Genre & Author).

## Struktur Direktori
- `backend/` : Berisi source code backend menggunakan **Laravel 11**.
- `frontend/` : Berisi source code frontend menggunakan **React.js + Vite** dan **Tailwind CSS + Flowbite**.

## Preview Tampilan tugas
- Tampilan Author
![Preview Tampilan Author](./img/pertemuan-2-author.png)
- Tampilan Genre
![Preview Tampilan Genre](./img/pertemuan-2-genres.png)

## Fitur yang Diimplementasikan
Berdasarkan instruksi tugas, fitur-fitur berikut telah diimplementasikan:

### Backend (Laravel)
1. **Peningkatan Controller**: 
   - `GenreController` & `AuthorController` telah dilengkapi dengan method `update` dan `destroy`.
2. **REST API Endpoints Baru**:
   - `PUT /api/genres/{id}` : Memperbarui data genre.
   - `DELETE /api/genres/{id}` : Menghapus data genre.
   - `PUT /api/authors/{id}` : Memperbarui data author.
   - `DELETE /api/authors/{id}` : Menghapus data author.
3. **Keamanan**: Endpoint update dan delete dilindungi oleh middleware `auth:sanctum` dan `admin`.

### Frontend (React + Flowbite)
1. **Fitur Update & Delete**:
   - Menambahkan tombol **Edit** (ikon pensil) dan **Delete** (ikon sampah) pada tabel Genre dan Author.
   - Implementasi logika sinkronisasi state setelah data diperbarui atau dihapus.
2. **Modal Dinamis**: Menggunakan kembali Flowbite Modal untuk fungsi *Create* dan *Update* (mode deteksi otomatis).
3. **UI / UX**: Mempertahankan color palette **Teal (#007979)** dan desain responsif yang telah dibangun sebelumnya.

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

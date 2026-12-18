# Tugas Case #11 - Middleware pada Express.js (`serverabsen`)

- **Mata Kuliah:** Pemrograman Berbasis Platform (Kelas TI25A)
- **Dosen Pengampu:** Shinta Ayuningtias, S.Kom., M.Kom.
- **Pertemuan:** 11 (Middleware)
- **Kelompok 8:**
  1. Deska Wahyu Eka Putra (20250040030)
  2. Juwita (20250040146)
  3. Muhammad Chikal Ziaulhaq (20250040072)
  4. Anmas Prabuokto (20250040084)

## Deskripsi
Penerapan modular middleware pada REST API `serverabsen` (Express.js + MySQL `db_absensi_mahasiswa`, endpoint `/mahasiswa`):
1. **`middleware/logging.js`** — Mencatat method, URL, dan waktu setiap HTTP request ke terminal (`app.use(logging)` di `server.js`).
2. **`middleware/validasiMahasiswa.js`** — Memvalidasi body request `POST /mahasiswa` agar `nim`, `nama`, dan `prodi` wajib diisi. Mengembalikan status `400 Bad Request` jika tidak lengkap.
3. **`middleware/auth.js`** — Autentikasi sederhana khusus pada endpoint `DELETE /mahasiswa/:nim` menggunakan header `token: admin123`. Mengembalikan status `403 Forbidden` jika token kosong atau tidak valid.

## Cara Menjalankan
1. Install dependensi:
   ```bash
   npm install
   ```
2. Nyalakan MySQL di XAMPP dan pastikan database `db_absensi_mahasiswa` sudah aktif.
3. Jalankan server:
   ```bash
   node server.js
   ```
   Server berjalan di `http://localhost:3000`.

## Hasil Pengujian

### Praktikum 1 — Logging Middleware (Terminal)
Setiap request `GET`, `POST`, `PUT`, dan `DELETE` otomatis tercatat di terminal lengkap dengan timestamp.

![Hasil Log Terminal Praktikum 1](screenshots/Screenshot%202026-12-18%20175834.png)

### Praktikum 2 — Middleware Validasi Input (`POST /mahasiswa`)
**Gagal (data tidak lengkap — `400 Bad Request`):**

![Validasi Gagal 400](screenshots/Screenshot%202026-12-18%20182140.png)

**Berhasil (data lengkap — `201 Created`):**

![Validasi Berhasil 201](screenshots/Screenshot%202026-12-18%20182424.png)

### Praktikum 3 — Middleware Autentikasi (`DELETE /mahasiswa/:nim`)
**Gagal (tanpa header `token` — `403 Forbidden`):**

![Auth Gagal 403](screenshots/Screenshot%202026-12-18%20184124.png)

**Berhasil (dengan header `token: admin123` — `200 OK`):**

![Auth Berhasil 200](screenshots/Screenshot%202026-12-18%20184356.png)
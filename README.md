# 🧩 TECH TEST RESULT — INTERN FULLSTACK

Proyek ini merupakan implementasi **Simple CRUD Application** sebagai bagian dari **Fullstack Internship Technical Test**.  
Aplikasi dibangun dengan pendekatan **MVC Architecture**, menggunakan **PostgreSQL** sebagai basis data tanpa ORM, serta fokus pada kode yang **bersih, modular, dan maintainable**.

---

## 🚀 Fitur Utama

### 🧑‍💻 Authentication

- **Register** — Membuat akun baru.
- **Login** — Autentikasi pengguna dengan validasi kredensial.

### 📦 Product Management

- **Add Product** — Menambahkan produk baru dengan `name` dan `description`.
- **Product Pagination** — Menampilkan daftar produk dengan pagination.
- **Product Detail** — Melihat detail lengkap produk.
- **Edit Product** — Memperbarui data produk.
- **Delete Product** — Menghapus produk.

---

## 🏗️ Arsitektur Proyek

Proyek ini dibangun dengan **Model–View–Controller (MVC)** dan dipisahkan menjadi dua bagian utama:

- **Client (View)** — Frontend modular menggunakan konsep **Atomic Design** (optional).
- **Server (Controller & Model)** — Backend dengan **Express.js** dan PostgreSQL tanpa ORM.

---

## 🧠 Konsep & Pendekatan

- **No ORM:** Query ditulis manual menggunakan `pg` module untuk kontrol penuh terhadap SQL dan performa.
- **Clean Code:** Pemisahan tanggung jawab antara domain logic, controller, dan data access.
- **Shared Model:** Entity (`Product`, `User`) digunakan bersama antara view dan controller agar konsisten.
- **Frontend Modular:** Menggunakan prinsip **Atomic Design** untuk menjaga komponen tetap reusable dan mudah dirawat.
- **View & Controller Satu Host:** Frontend dan backend berjalan dalam satu web app untuk kesederhanaan deployment.

---

## 📦 .env

```bash
# .env client
VITE_BASE_API=http://localhost:8888/api

# .env server
PORT =8888

DATABASE_URL=postgres://user:password@localhost:5432/dbname
JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_jwt_secret

```

---

## ⚙️ Teknologi yang Digunakan

| Layer                    | Teknologi                               |
| ------------------------ | --------------------------------------- |
| **Frontend**             | vite + react                            |
| **Backend**              | Node.js, Express.js                     |
| **Database**             | PostgreSQL                              |
| **Migration (Optional)** | `node-pg-migrate` atau skrip SQL manual |
| **Auth**                 | JWT (JSON Web Token)                    |
| **Environment**          | dotenv                                  |

---

## 📦 Installation

```bash
cd redikru-intern-fullstack

# client install dependencies
cd client

npm i

# server install dependencies
cd server

npm i

# Migrate database from server
npm run migrate up

```

---

## 🔗 API Routes Overview

| Method   | Endpoint                        | Deskripsi                          | Auth |
| -------- | ------------------------------- | ---------------------------------- | ---- |
| POST     | /api/auth/login                 | Login with credentials             | ❌   |
| POST     | /api/auth/register              | Register user baru                 | ❌   |
| `POST`   | `/api/products`                 | Tambah produk                      | ✅   |
| `GET`    | `/api/products?page=1&limit=10` | Lihat semua produk                 | ✅   |
| `GET`    | `/api/products/:id`             | Lihat detail produk                | ✅   |
| `PUT`    | `/api/products/:id`             | Ubah produk (hanya milik sendiri)  | ✅   |
| `DELETE` | `/api/products/:id`             | Hapus produk (hanya milik sendiri) | ✅   |

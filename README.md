# fe-assignment

Proyek ini merupakan frontend berbasis React + TypeScript + Vite menggunakan TailwindCSS dan Shadcn UI

## how to run (using docker compose)

1. Clone repository

   ```sh
   git clone https://github.com/banggibima/fe-assignment.git
   cd fe-assignment
   ```

2. Build & start container

   ```sh
   docker compose up --build
   ```

3. Jalankan container di background

   ```sh
   docker compose up -d
   ```

4. Tunggu hingga log menunjukkan:

   ```sh
   > Bun app listening on http://0.0.0.0:3001
   ```

5. Akses aplikasi di browser:
   - base url: http://localhost:3001

## features

| Feature             | Description                                                 |
| ------------------- | ----------------------------------------------------------- |
| **Fetch Users**     | Menampilkan daftar user dari API menggunakan TanStack Query |
| **Add User**        | Menambahkan user baru via form, otomatis update tabel       |
| **Delete User**     | Menghapus user dari daftar, update tabel otomatis           |
| **Search**          | Filter cepat berdasarkan nama (client-side)                 |
| **Dropdown Filter** | Filter data tambahan di kanan search box                    |
| **Pagination**      | Navigasi data multi-page                                    |
| **Styling**         | TailwindCSS + Shadcn UI, responsive dan clean               |
| **Loading & Error** | Spinner & error message saat fetch data                     |

## notes

- default frontend container berjalan di port 3000, di PC bisa diakses 3001
- styling menggunakan TailwindCSS + Shadcn UI
- data fetching menggunakan TanStack Query
- search cepat tanpa debounce, langsung filter di client-side

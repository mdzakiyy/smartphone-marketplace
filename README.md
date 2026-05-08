# PhoneStore - Marketplace Smartphone

Website jual beli smartphone (marketplace) modern menggunakan Next.js 16 (App Router), Tailwind CSS v4, MongoDB, dan NextAuth.js.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4
- **Database**: MongoDB (Mongoose)
- **Authentication**: NextAuth.js v4
- **State Management**: Zustand
- **Notifications**: React Hot Toast
- **Icons**: React Icons
- **Language**: TypeScript

## Fitur

### User
- Register & Login
- Browse produk dengan search & filter
- Detail produk
- Keranjang belanja (cart)
- Checkout & transaksi
- Riwayat transaksi

### Admin
- Dashboard statistik
- CRUD produk HP
- Kelola user (ubah role, hapus)
- Kelola transaksi (ubah status)

### Teknis
- Upload gambar produk (local)
- Pagination
- Responsive design (mobile & desktop)
- Form validation (client & server)
- Toast notifications
- Protected routes
- State management dengan Zustand

## Struktur Project

```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── register/
│   ├── admin/
│   │   ├── products/
│   │   │   ├── new/
│   │   │   └── [id]/edit/
│   │   ├── users/
│   │   └── transactions/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── [...nextauth]/
│   │   │   └── register/
│   │   ├── products/
│   │   │   └── [id]/
│   │   ├── cart/
│   │   │   └── [id]/
│   │   ├── transactions/
│   │   │   └── [id]/
│   │   ├── admin/
│   │   │   ├── stats/
│   │   │   ├── users/
│   │   │   │   └── [id]/
│   │   │   └── transactions/
│   │   │       └── [id]/
│   │   └── upload/
│   ├── cart/
│   ├── checkout/
│   ├── products/
│   │   └── [id]/
│   ├── transactions/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── product/
│   │   ├── ProductCard.tsx
│   │   ├── ProductFilter.tsx
│   │   └── ProductForm.tsx
│   └── ui/
│       ├── LoadingSpinner.tsx
│       ├── Pagination.tsx
│       └── Toast.tsx
├── context/
│   ├── AuthProvider.tsx
│   └── CartStore.ts
├── lib/
│   ├── auth.ts
│   ├── mongodb.ts
│   └── seed.ts
├── models/
│   ├── Cart.ts
│   ├── Product.ts
│   ├── Transaction.ts
│   └── User.ts
└── types/
    ├── index.ts
    └── next-auth.d.ts
```

## Struktur Database

### Users
| Field     | Type   | Keterangan            |
|-----------|--------|-----------------------|
| name      | String | Nama lengkap          |
| email     | String | Email (unique)        |
| password  | String | Hash bcrypt           |
| role      | String | "user" atau "admin"   |

### Products
| Field       | Type   | Keterangan              |
|-------------|--------|-------------------------|
| name        | String | Nama produk             |
| price       | Number | Harga (IDR)             |
| specs       | String | Spesifikasi             |
| description | String | Deskripsi lengkap       |
| image       | String | URL gambar              |
| stock       | Number | Jumlah stok             |
| brand       | String | Brand/merek             |
| category    | String | Kategori                |

### Transactions
| Field           | Type     | Keterangan                                     |
|-----------------|----------|-------------------------------------------------|
| userId          | ObjectId | Referensi ke User                               |
| items           | Array    | Array produk (productId, name, price, quantity)  |
| total           | Number   | Total harga                                     |
| status          | String   | pending/processing/completed/cancelled           |
| shippingAddress | Object   | Alamat pengiriman                               |

### Cart
| Field     | Type     | Keterangan           |
|-----------|----------|----------------------|
| userId    | ObjectId | Referensi ke User    |
| productId | ObjectId | Referensi ke Product |
| quantity  | Number   | Jumlah item          |

## Instalasi & Setup

### Prasyarat
- Node.js 20+
- MongoDB (local atau MongoDB Atlas)

### Step 1: Clone & Install Dependencies

```bash
git clone <repo-url>
cd smartphone-marketplace
npm install
```

### Step 2: Setup Environment Variables

Salin file `.env.example` dan sesuaikan:

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
MONGODB_URI=mongodb://localhost:27017/smartphone-marketplace
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000
```

Untuk MongoDB Atlas:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.xxxxx.mongodb.net/smartphone-marketplace
```

### Step 3: Seed Data Dummy

```bash
npm run seed
```

Ini akan membuat:
- **Admin**: admin@phonestore.com / admin123
- **User**: john@example.com / user123
- **12 produk HP** dari berbagai brand

### Step 4: Jalankan Project

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Akun Demo

| Role  | Email                  | Password |
|-------|------------------------|----------|
| Admin | admin@phonestore.com   | admin123 |
| User  | john@example.com       | user123  |
| User  | jane@example.com       | user123  |

## API Routes

| Method | Route                         | Keterangan              |
|--------|-------------------------------|-------------------------|
| POST   | /api/auth/register            | Register user baru      |
| POST   | /api/auth/[...nextauth]       | Login via NextAuth      |
| GET    | /api/products                 | List produk (+ filter)  |
| POST   | /api/products                 | Tambah produk           |
| GET    | /api/products/[id]            | Detail produk           |
| PUT    | /api/products/[id]            | Update produk           |
| DELETE | /api/products/[id]            | Hapus produk            |
| GET    | /api/cart                     | List keranjang          |
| POST   | /api/cart                     | Tambah ke keranjang     |
| PUT    | /api/cart/[id]                | Update quantity         |
| DELETE | /api/cart/[id]                | Hapus dari keranjang    |
| GET    | /api/transactions             | List transaksi user     |
| POST   | /api/transactions             | Buat transaksi          |
| GET    | /api/admin/stats              | Statistik admin         |
| GET    | /api/admin/users              | List semua user         |
| PUT    | /api/admin/users/[id]         | Update role user        |
| DELETE | /api/admin/users/[id]         | Hapus user              |
| PUT    | /api/admin/transactions/[id]  | Update status transaksi |
| POST   | /api/upload                   | Upload gambar           |

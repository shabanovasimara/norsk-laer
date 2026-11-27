# Norsk Lær — Norveç dilini öyrənmək üçün platforma

Bildetema (OsloMet) vizual lüğətindən ilhamlanmış MERN layihəsi: şəkilli sözlər, tələffüz (səs),
A1–C1 səviyyəli kurslar, qeydiyyat/login, kolleksiya və admin panel.

```
norway/
├── server/     Express + MongoDB (Mongoose), JWT, Multer (şəkillər server/uploads-da)
└── frontend/   React + TypeScript + Vite (5173), Tailwind v4, shadcn/ui, Redux Toolkit + RTK Query, React Router
```

## İşə salmaq

1. **MongoDB** lazımdır — lokal (`mongodb://127.0.0.1:27017`) və ya Atlas. `server/.env`-də `MONGO_URI`-ni dəyişin.
2. Server:
   ```bash
   cd server
   npm install
   npm run seed   # bazanı təmizləyir, admin + 15 kurs + FAQ yazır
   npm run dev    # http://localhost:5000
   ```
3. Frontend:
   ```bash
   cd frontend
   npm install
   npm run dev    # http://localhost:5173  (/api və /uploads → 5000 proxy)
   ```

**Hesablar (seed):** admin — `admin@norsk.az` / `admin123`, istifadəçi — `user@norsk.az` / `user1234`

## Funksionallıq

**Public:** `/` (hero, səviyyələr, səviyyə üzrə kurslar, ən yaxşı kurslar, mövzular), `/about`,
`/contact` (form + FAQ), `/course` (3 sütun filter + 9 sütun 3×3 grid, axtarış, səviyyə/mövzu filteri,
sıralama, səhifələmə), `/course/:id` (söz kartları, səsləndirmə, "Yazılı sözləri göstər", grid/list).

**İstifadəçi:** qonaq kursa başlamaq və ya kartın hover-indəki əlfəcin ilə saxlamaq istəyəndə
qeydiyyata yönləndirilir, sonra eyni səhifəyə qaytarılır. Kursa yazılandan sonra bütün sözlər açılır,
sözlər "öyrəndim" kimi işarələnir, `/my-collection`-da irəliləyiş (%) görünür.

**Admin (`/admin`):** dashboard (statistika + qrafiklər), istifadəçilər (rol, bloklama, silmə),
kurslar (CRUD + şəkil yükləmə + sözlər), kateqoriyalar, mesajlar (oxundu/oxunmadı, cavab), FAQ.

## Redux harada istifadə olunur
- `authSlice` — token + istifadəçi (localStorage)
- `uiSlice` — grid/list görünüşü, "yazılı sözləri göstər" (localStorage)
- `baseApi` (RTK Query) — bütün API sorğuları, cache tag-ları ilə avtomatik yenilənmə

## API (qısa)
| Metod | Yol | Giriş |
|---|---|---|
| POST | `/api/auth/register`, `/api/auth/login` | public |
| GET | `/api/auth/me`, `/api/me/library` | user |
| GET | `/api/courses`, `/api/courses/:id`, `/api/categories`, `/api/faq` | public |
| POST | `/api/courses/:id/save`, `/enroll`, `/words/:wordId/learn` | user |
| POST | `/api/contact` | public |
| * | `/api/admin/courses`, `/api/users`, `/api/stats`, kateqoriya/FAQ/mesaj CRUD | admin |

---

## 📸 Layihənin ekran görüntüləri

### 🏠 Ana səhifə
![Ana səhifə](screenshots/home.png)

### 📚 Kurslar və filtrləmə
![Kurslar](screenshots/courses.png)

### 🗂️ Söz kartları — Grid görünüşü
![Grid görünüşü](screenshots/vocabulary-grid.png)

### 📝 Söz kartları — List görünüşü
![List görünüşü](screenshots/vocabulary-list.png)

### 🔐 Qeydiyyat səhifəsi
![Qeydiyyat](screenshots/register.png)

### 📖 Şəxsi kolleksiya və irəliləyiş
![Kolleksiyam](screenshots/collection.png)

### 📊 Admin paneli
![Admin paneli](screenshots/admin-dashboard.png)

### 📱 Mobil görünüş
<p align="center">
  <img src="screenshots/mobile.png" width="300" alt="Mobil görünüş" />
</p>

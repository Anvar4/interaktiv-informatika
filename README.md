# Interaktiv Informatika Taʼlim Platformasi

Informatika darslarini interaktiv oʻtish uchun veb-platforma. Oʻquvchi darsni oʻqiydi, topshiriq va test ishlaydi, natijasini kuzatadi. Bitiruv malakaviy ishi (BMI) doirasida ishlab chiqilgan.

> Loyiha demo rejimida ishlaydi: server yoʻq, barcha maʼlumot brauzerning `localStorage` xotirasida saqlanadi. Haqiqiy parol kiritmang.

## Imkoniyatlar

- **8 ta dars**: axborot jarayonlari, kompyuter qurilmalari, algoritmlar, dasturlash, maʼlumotlar bazasi, tarmoqlar, kiberxavfsizlik va sunʼiy intellekt
- **20 ta topshiriq**: test, moslashtirish, boʻsh joyni toʻldirish, tartiblash, toʻgʻri/notoʻgʻri
- **6 ta mavzu testi**: jami 50 ta savol, vaqt chegarasi va izohli natija bilan
- **Uchta rol**: oʻquvchi, oʻqituvchi va administrator panellari
- Shaxsiy kabinet, natijalar statistikasi va tungi rejim

## Texnologiyalar

React 19, TypeScript, Vite, Tailwind CSS, Radix UI, React Router, Recharts

## Ishga tushirish

```bash
git clone https://github.com/Anvar4/interaktiv-informatika.git
cd interaktiv-informatika
npm install
npm run dev
```

Boshqa buyruqlar:

| Buyruq | Vazifasi |
|---|---|
| `npm run build` | Tiplarni tekshiradi va `dist/` ga yigʻadi |
| `npm run preview` | Yigʻilgan versiyani koʻrsatadi |
| `npm run lint` | ESLint tekshiruvi |

## Demo hisoblar

| Rol | Email |
|---|---|
| Oʻquvchi | `student@demo.uz` |
| Oʻqituvchi | `teacher@demo.uz` |
| Administrator | `admin@demo.uz` |

Demo parol `src/data/users.ts` faylida (`DEMO_PASSWORD`).

## Tuzilishi

```text
src/
|- components/layout/   # Navbar va Footer
|- context/             # Kirish holati va mavzu (AuthContext, AppContext)
|- data/                # Darslar, topshiriqlar, testlar, demo hisoblar
|- hooks/               # Oʻquvchi natijalarini saqlash (useProgress)
|- pages/               # Sahifalar
|- types/               # Umumiy TypeScript tiplari
```

Yangi dars, topshiriq yoki savol qoʻshish uchun `src/data/` ichidagi mos faylni tahrirlang.

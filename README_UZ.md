# Computer Science Foundation — Test platformasi

Ushbu sayt siz yuborgan `Barcha_testlar_noyabr_dekabr_2026(1).pdf` to'plamiga asoslangan. Sayt o'quvchi uchun ism-familiya bilan kirish, testlarni bo'limlar bo'yicha ishlash va natijani ko'rish; ustoz uchun esa login orqali urinishlar, ballar va yozma javoblarni tekshirish imkonini beradi.

## Sayt tarkibi

1. **Computer Foundation — jamoaviy bellashuv**: Quick Quiz, True/False, Find the Pair, Final Battle va Practical Challenge.
2. **IT fanlari bo'yicha takrorlash testi**: 15 ta tanlovli, 5 ta to'g'ri/noto'g'ri, 5 ta bo'sh joy, 8 ta moslashtirish, 5 ta vaziyatli va 3 ta amaliy topshiriq.
3. **Flowgorithm va algoritm — 60 ta test**: Beginner, Middle, Hard; 21–27-savollarda PDF'dagi blok-sxema rasmi.
4. **Flowgorithm — 40 ta test**: o'zgaruvchilar, ma'lumot turlari, Flowgorithm bloklari, IF, AND/OR va Array.

**Jami: 173 ta savol/topshiriq.**

Windows operatsion tizimi bo'yicha PDF to'plamida alohida test savollari yo'q edi; shuning uchun bu versiyada Windows uchun yangi test savollari o'ylab topilmadi.

## 1. Saytni kompyuterda sinab ko'rish

Loyihaning papkasida terminal oching va quyidagini bajaring:

```bash
python3 -m http.server 8000
```

Brauzerda `http://localhost:8000` manzilini oching. Testlarni Supabase sozlamasdan ham demo rejimda sinab ko'rish mumkin, lekin demo natijalari faqat shu brauzerning localStorage xotirasida qoladi.

## 2. Supabase ma'lumotlar bazasini sozlash

1. [Supabase](https://supabase.com/) saytida yangi loyiha yarating.
2. Loyihaning **SQL Editor** bo'limiga kiring.
3. `sql/supabase-schema.sql` faylini ochib, to'liq SQL kodini SQL Editor'ga qo'ying va ishga tushiring.
4. Supabase Dashboard'da **Authentication → Users** bo'limidan ustoz uchun email/parol akkauntini yarating. O'quvchilarga akkaunt yaratish shart emas.
5. Yaratilgan ustoz foydalanuvchisining `id` qiymatini oling yoki SQL Editor'da email orqali quyidagi qatorni moslab ishga tushiring:

```sql
insert into public.teacher_users (user_id, display_name)
select id, 'Ustoz'
from auth.users
where email = 'ustoz@example.com'
on conflict (user_id) do nothing;
```

6. Supabase Project Settings / API bo'limidan **Project URL** va **publishable key** (yoki eski loyihalarda `anon` public key) qiymatlarini oling.
7. Loyihadagi `config.js` faylini ochib, quyidagilarni almashtiring:

```js
export const SUPABASE_URL = 'https://YOUR-PROJECT.supabase.co';
export const SUPABASE_ANON_KEY = 'YOUR_PUBLISHABLE_OR_ANON_KEY';
```

**Muhim:** brauzerga faqat publishable/anon key kiritiladi. `service_role` yoki `secret` keyni hech qachon `config.js`, GitHub yoki frontend kodiga yozmang. Jadval xavfsizligi RLS siyosatlari bilan boshqariladi.

## 3. GitHub Pages'ga chiqarish

Bu loyiha oddiy HTML/CSS/JavaScript bo'lgani uchun build yoki `npm install` talab qilmaydi.

1. GitHub'da yangi repository yarating, masalan `computer-foundation-tests`.
2. Ushbu papka ichidagi fayl va papkalarni repository'ning root qismiga yuklang: `index.html`, `app.js`, `data.js`, `config.js`, `styles.css`, `assets/`, `sql/`, `README_UZ.md`.
3. Repository'da **Settings → Pages** bo'limiga kiring.
4. **Build and deployment → Source** qismida `Deploy from a branch` ni tanlang.
5. Branch sifatida `main`, papka sifatida `/ (root)` ni tanlab, Save bosing.
6. GitHub ko'rsatgan `https://USERNAME.github.io/REPOSITORY/` manzilini o'quvchilarga yuboring.

Sayt oddiy static saytdir; GitHub Pages'da alohida server ishlatish talab qilinmaydi.

## 4. Ustoz kabineti

1. Saytning yuqori qismidagi **Ustoz kabineti** tugmasini bosing.
2. Supabase'da yaratilgan ustoz email va parolini kiriting.
3. Natijalar jadvalida o'quvchi ismi, guruh/sinf, test nomi, holati, balli, foizi, boshlangan vaqti va sarflagan vaqtini ko'ring.
4. `Ko'rish` orqali javoblarni oching. Yozma va amaliy topshiriqlarga 0 dan maksimal ballgacha baho va izoh qo'ying.
5. `Baholarni saqlash` tugmasini bosing. Jadvalda umumiy natija yangilanadi.
6. `CSV yuklash` orqali jadvalni Excel'da ochish uchun eksport qiling.

Dashboard har 20 soniyada o'zini yangilaydi. `Yangilash` tugmasi bilan qo'lda ham yangilash mumkin.

## 5. Muhim ishlash qoidalari va cheklovlar

- O'quvchi alohida parolsiz, ism-familiyasi bilan kiradi. Shu sababli ismning haqiqiyligini sayt mustaqil tasdiqlamaydi; o'quvchilar o'z ismini to'g'ri yozishi kerak.
- O'quvchilar natijalar jadvalini o'qiy olmaydi. Natijalarni ko'rish uchun ustoz akkaunti va RLS orqali berilgan ustoz huquqi talab qilinadi.
- Tanlovli va qisqa javobli ayrim topshiriqlar avtomatik baholanadi. Vaziyatli, yozma va amaliy topshiriqlar ustoz tomonidan tekshiriladi.
- `Flowgorithm 60` PDF'dagi 47-savolda variantlar berilmagan, shu sababli u yozma javob sifatida kiritildi.
- Supabase sozlanmagan bo'lsa, demo rejim ishlaydi, lekin boshqa qurilmalardan umumiy natijalarni ko'rib bo'lmaydi.
- O'quvchilar ismi va natijalari shaxsiy ma'lumot hisoblanishi mumkin. GitHub repository'da faqat sayt kodi bo'lsin; o'quvchi natijalarini PDF yoki CSV ko'rinishida ochiq repoga yuklamang.

## Fayllar

- `index.html` — sayt sahifasi
- `styles.css` — dizayn va mobil moslashuv
- `app.js` — test oqimi, hisoblash, login va dashboard
- `data.js` — PDF'dagi savollar va javob kalitlari
- `config.js` — Supabase ulanish ma'lumotlari
- `sql/supabase-schema.sql` — jadval, autentifikatsiya roli va RLS siyosatlari
- `assets/blok-sxema-elementlari.png` — Flowgorithm savollari uchun PDF'dan olingan rasm

# 🚗 AvtoBilim.uz - O'zbekiston Avtomobil Imtihon Platformasi

O'zbekiston avtomobil imtihonining complete React ilovasi. Driverlarga davlat imtihoniga tayyorlanish uchun to'liq vosita taqdim etadi.

## ✨ Xususiyatlari

### 📋 Real Imtihon Rejimi

- Vaqt chegarasi: 20 daqiqa
- Savollar soni: 20 ta
- O'tish bali: 80%
- Tasodifiy tanlangan savollar

### 🏃 Marafon Rejimi

- To'xtovsiz bilim sinovi
- Birinchi xato hangam davom eting
- Statistika yig'ish

### 🎲 Tasodifiy Mashqlar

- 50 ta savollar
- 100 ta savollar
- 200 ta savollar
- Barchasi (cheksiz)

### 📚 Darslar

- Yo'l belgilari
- Yo'l qoidalari
- Xavfsizlik
- Avtomobil qurilishi

### 🎫 Standart Biletlar

- 60+ standart biletlar
- Har bir bilet 20 ta savoldan iborat
- O'tish bali 80%

### ❌ Xatolarim

- Faqat qiynalgan savollar
- Xatolarni o'rganing va bilimingizdagi bo'shliqlarni to'ldiring

### 📊 Statistika

- Jami imtihonlar soni
- O'tkazilgan imtihonlar
- Muvaffaqiyat nisbati
- O'rtacha va eng yuqori ballar
- To'g'ri javoblar statistikasi

### ⚙️ Sozlamalar

- Ovoz sozlamalari
- Qorong'i rejim
- Imtihon vaqti o'zgartirilishi
- Barcha ma'lumotlarni tozalash

## 📁 Papka Strukturasi

```
avtobilim/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Footer.js
│   │   └── QuizComponent.js
│   ├── pages/
│   │   ├── HomePage.js
│   │   ├── ExamPage.js
│   │   ├── MarathonPage.js
│   │   ├── RandomPage.js
│   │   ├── LessonsPage.js
│   │   ├── BiletsPage.js
│   │   └── MistakesPage.js
│   ├── data/
│   │   └── questions.js
│   ├── styles/
│   │   └── App.css
│   ├── index.js
│   └── App.js
├── package.json
└── README.md
```

## 🚀 Ishga Tushirish

### Talablar

- Node.js 14+
- npm yoki yarn

### O'rnatish

```bash
cd avtobilim
npm install
```

### Ishga Tushirish

```bash
npm start
```

Brauzer avtomatik ochiladi: `http://localhost:3000`

### Production Build

```bash
npm run build
```

## 📝 Savollar

Savollar va javoblar `src/data/questions.js` faylida joylashgan. Yangi savollarni qo'shish uchun:

```javascript
{
  id: 21,
  category: "Yo'l belgilari",
  question: "Sizning savol?",
  image: "🔴", // ixtiyoriy
  options: [
    { text: "Javob 1", correct: true },
    { text: "Javob 2", correct: false },
    { text: "Javob 3", correct: false },
    { text: "Javob 4", correct: false }
  ],
  difficulty: "easy" // easy, medium, hard
}
```

## 🎨 Dizayn

- Modern va responsive interfeys
- Mobil qurilmalar uchun optimallashtirilgan
- Oson navigatsiya
- Tez va samara bilan ishlash

## 🌐 Kategoriyalar

1. **Yo'l belgilari** - Yo'l belgilari va ularning ma'nolari
2. **Yo'l qoidalari** - Yo'l harakati qoidalari
3. **Xavfsizlik** - Xavfsiz harakatlash qoidalari
4. **Avtomobil qurilishi** - Avtomobil tuzilishi va ishlashi

## 📊 Statistika

- 10,000+ Faol Foydalanuvchi
- 1,200+ Yangilangan Savollar
- 98% Muvaffaqiyatli Natija

## 💾 Local Storage

Platforma quyidagilarni saqlaydi:

- Foydalanuvchi natijasi
- Xato qilingan savollar
- O'tkazilgan imtihonlar

## 🔒 Xavfsizlik

Platforma telefon raqami talabi ko'rmaydi. Faqat imtihon va o'qish materiallari taqdim etiladi.

## 📄 Litsenziya

Barcha huquqlar himoyalangan © 2025 AvtoBilim.uz

## 👨‍💻 Ishlab Chiqaruvchi

Yangilanish va o'rnatish: 2025 yil

## 📞 Bog'lanish

Savollar va takliflar uchun: info@avtobilim.uz

---

**Sizning o'zbekistonda avtomobil imtihonida muvaffaqiyatini tilamiz!** 🚗✅

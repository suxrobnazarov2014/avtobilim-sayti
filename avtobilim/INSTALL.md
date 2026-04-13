# 🚀 AvtoBilim.uz - O'rnatish va Ishga Tushirish Ko'rsatmasi

## 📋 Talablar

Ushbu loyihani ishga tushirish uchun quyidagilar o'rnatilgan bo'lishi kerak:

- **Node.js** 14.0 yoki undan yuqori versiya
- **npm** 6.0 yoki undan yuqori versiya
- Istalgan modern brauzer (Chrome, Firefox, Safari, Edge)

## 🔧 O'rnatish Jarayoni

### 1-qadam: Node.js o'rnatish

Agar sizda Node.js o'rnatilmagan bo'lsa:

1. [nodejs.org](https://nodejs.org/) veb-saytiga o'ting
2. "LTS" (Long Term Support) versiyasini yuklab oling
3. O'rnatish faylini ishga tushiring va ko'rsatmalarni bajaring

O'rnatish tekshirish:

```bash
node --version
npm --version
```

### 2-qadam: Loyihani yuklab olish

Loyihaning papkasiga o'ting:

```bash
cd avtobilim
```

### 3-qadam: NPM paketlarini o'rnatish

```bash
npm install
```

Ishi ≈ 2-3 daqiqa davom etadi.

## 🚀 Ishga Tushirish

### Development Rejimida Ishga Tushirish

```bash
npm start
```

Brauzer avtomatik ochiladi: `http://localhost:3000`

### Production Build Yaratish

```bash
npm run build
```

Build papkasi `build/` da joylashadi.

## 📁 Loyiha Strukturasi

```
avtobilim/
├── public/              # HTML va static fayllar
│   └── index.html
├── src/                 # Manba kodi
│   ├── components/      # React komponentlari
│   ├── pages/           # Sahifalar
│   ├── data/            # Ma'lumot bazasi (savollar)
│   ├── styles/          # CSS fayllar
│   ├── App.js           # Asosiy App komponenti
│   └── index.js         # Entry point
├── package.json         # NPM konfiguratsiyasi
├── README.md           # Layihaning tavsiloti
└── .gitignore          # Git ignorir fayllar
```

## 🎯 Asosiy Xususiyatlar

### 1. Real Imtihon Rejimi

- 20 daqiqa vaqt chegarasi
- 20 ta tasodifiy savol
- 80% o'tish bali
- Davlat imtihoniga mos

### 2. Marafon Rejimi

- Cheksiz savollar
- To'xtovsiz imtihon
- Birinchi xato hangam tugash
- Reytinglar va statistika

### 3. Tasodifiy Mashqlar

- 50, 100, 200 ta savol yoki barchasi
- Vaqt chegarasi yo'q
- Statistika ko'rish

### 4. Darslar

- 4 ta kategoriya
- Batafsil ma'lumotlar
- Har bir savol uchun to'g'ri javob

### 5. Biletlar

- 10+ standart bilet
- Har bir bilet 5 ta savol
- Imtihon rejimi

### 6. Statistika

- Imtihon natijalaringiz
- Muvaffaqiyat nisbati
- O'rtacha ballar
- Eng yuqori ballar

### 7. Xatolarim

- Faqat qiynalgan savollar
- Qayta o'qish imkoniyati
- Saqlangan xatolar

### 8. Sozlamalar

- Ovoz sozlamalari
- Qorong'i rejim
- Imtihon vaqti
- Ma'lumotlarni tozalash

## 🔍 Savollar va Javoblar

Barcha savollar `src/data/questions.js` faylida joylashgan.

### Yangi Savol Qo'shish

```javascript
{
  id: 36,
  category: "Yo'l belgilari",  // kategoriya nomi
  question: "Sizning savol matni?",
  image: "🔴",  // ixtiyoriy emoji yoki rasm
  options: [
    { text: "Javob 1", correct: true },
    { text: "Javob 2", correct: false },
    { text: "Javob 3", correct: false },
    { text: "Javob 4", correct: false }
  ],
  difficulty: "easy"  // easy, medium, hard
}
```

## 📊 Kategoriyalar

1. **Yo'l belgilari** - Yo'l belgilari va ularning ma'nolari
2. **Yo'l qoidalari** - Yo'l harakati qoidalari
3. **Xavfsizlik** - Xavfsiz harakatlash qoidalari
4. **Avtomobil qurilishi** - Avtomobil tuzilishi va ishlashi

## 💾 Local Storage

Platforma localStorage dan foydalanadi:

- `userStats` - Statistika
- `mistakes` - Xatalar
- `soundEnabled` - Ovoz sozlaması
- `darkMode` - Qorong'i rejim
- `timeLimit` - Imtihon vaqti

## 🔧 Debugging

### Development Console Ochish

- Chrome/Edge: `F12` yoki `Ctrl+Shift+I`
- Firefox: `F12` yoki `Ctrl+Shift+I`
- Safari: `Cmd+Option+I`

### Umumiy Muammolar

**Problem**: "npm is not recognized"

```bash
Node.js qayta o'rnatib ko'ring
```

**Problem**: "Port 3000 allaqachon ishlatilmoqda"

```bash
PORT=3001 npm start
```

**Problem**: "Module not found"

```bash
npm install
```

## 📝 Litsenziya

© 2025 AvtoBilim.uz - Barcha huquqlar himoyalangan

## 📞 Yordam

Agar muammoga duch kelsangiz:

1. [README.md](README.md) ni o'qib ko'ring
2. Console xatolarini tekshiring (F12)
3. Paketlarni qayta o'rnatib ko'ring: `npm install`

## 🎓 Muvaffaqiyat!

Imtihonda omad tilamiz! 🚗✅

---

**Savollar?** Platformaning Setting va Feedback bo'limi orqali bog'lanish mumkin.

# 🚗 AvtoBilim.uz - O'zbekiston Avtomobil Imtihon Platformasi

O'zbekiston avtomobil imtihonining to'liq React ilovasi. Haydovchilarga davlat imtihoniga tayyorlanish uchun to'liq vosita taqdim etadi.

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

- 10+ standart biletlar
- Har bir bilet 5 ta savoldan iborat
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
│   │   ├── MistakesPage.js
│   │   ├── StatsPage.js
│   │   └── SettingsPage.js
│   ├── data/
│   │   └── questions.js (35+ savol)
│   ├── styles/
│   │   └── App.css
│   ├── index.js
│   └── App.js
├── package.json
├── README.md
├── INSTALL.md
└── .gitignore
```

## 🚀 Tez Ishga Tushirish

### Talablar

- Node.js 14+
- npm yoki yarn

### O'rnatish va Ishga Tushirish

**Windows:**

```bash
cd avtobilim
npm install
npm start
```

**Mac/Linux:**

```bash
cd avtobilim
npm install
npm start
```

Brauzer avtomatik ochiladi: `http://localhost:3000`

**Batafsil o'rnatish ko'rsatmasi:** [INSTALL.md](INSTALL.md)

## 📝 Savollar va Javoblar

Savollar va javoblar `src/data/questions.js` faylida joylashgan.

### Yangi Savol Qo'shish

```javascript
{
  id: 36,
  category: "Yo'l belgilari",
  question: "Sizning savol matni?",
  image: "🔴", // ixtiyoriy
  options: [
    { text: "To'g'ri javob", correct: true },
    { text: "Noto'g'ri javob", correct: false },
    { text: "Noto'g'ri javob", correct: false },
    { text: "Noto'g'ri javob", correct: false }
  ],
  difficulty: "easy" // easy, medium, hard
}
```

## 🎓 Kategoriyalar

1. **Yo'l belgilari** - Yo'l belgilari va ularning ma'nolari
2. **Yo'l qoidalari** - Yo'l harakati qoidalari
3. **Xavfsizlik** - Xavfsiz harakatlash qoidalari
4. **Avtomobil qurilishi** - Avtomobil tuzilishi va ishlashi

## 💾 Local Storage

Platforma localStorage dan foydalanadi:

- `userStats` - Foydalanuvchi statistikasi
- `mistakes` - Xato qilingan savollar
- `soundEnabled` - Ovoz sozlaması
- `darkMode` - Qorong'i rejim
- `timeLimit` - Imtihon vaqti

## 🔍 Xususiyatlari

✅ **Telefon raqami kerak emas** - Faqat o'qish va imtihon  
✅ **Hamma vaqt mavjud** - 24/7 ishlaydi  
✅ **Tasodifiy savollar** - Har safar boshqacha savollar  
✅ **Statistika** - Sizning natijalaringiz  
✅ **Offline ishlay oladi** - Faqat localStorage ishlatadi  
✅ **Mobile friendly** - Istalgan qurilmada

## 📊 Statistika

- 35+ Turli savol
- 4 Kategoriya
- 10+ Standart bilet
- Cheksiz imtihon imkoniyati

## 🌐 Brauzer Qo'llovi

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🔧 Commands

```bash
npm start      # Development rejimida ishga tushirish
npm build      # Production build yaratish
npm test       # Testlarni ishga tushirish
npm eject      # Advanced konfiguratsiya
```

## 💡 Tips

### Imtihonda yaxshi natija olish uchun:

1. **Darslarni o'qing** - Har bir kategoriyaning darslarini o'rganing
2. **Tasodifiy mashqlar** - Ko'p savollarni yechib ko'ring
3. **Xatolaringizni o'rganing** - "Xatolarim" bo'limda xatolarni qayta o'qing
4. **Biletlarni topshiring** - Standart biletlardan boshlab
5. **Statistikani ko'ring** - Sizning taraqqiyotingizni kuzating

## 🎯 Muvaffaqiyat Darajasi

- **80% - 100%** ✅ Muvaffaqiyatli
- **60% - 79%** ⚠️ Ehtiyot bilan
- **40% - 59%** ❌ Qayta o'qish zarur
- **0% - 39%** ❌ Bilimingizdagi bo'shliqlar ko'p

## 📞 Yordam va Fikrlar

Agar muammoga duch kelsangiz yoki takliflar bo'lsa:

- Sozlamalar bo'limida "Fikrni Jo'natish" tugmasini bosing
- Console xatolarini (F12) tekshiring
- Paketlarni qayta o'rnatib ko'ring: `npm install`

## 📄 Litsenziya

© 2025 AvtoBilim.uz - Barcha huquqlar himoyalangan

## 🎓 Qo'shimcha Ma'lumot

**Platform haqida:**

- Versiya: 1.0.0
- Yaratilgan: 2025 yil
- Til: Uzbek (O'zbek)
- Framework: React 18.2

## 📈 Kelasi Feature lar

- 🔐 User authentication
- ☁️ Cloud data sync
- 📱 Mobile app
- 🎤 Voice instructions
- 🏆 Leaderboards
- 👥 Community features

---

**Imtihonda omad tilamiz!** 🚗✅

O'zbekistonda haydovchi bo'lish - ushbu platformada o'qish bilan yanada oson!

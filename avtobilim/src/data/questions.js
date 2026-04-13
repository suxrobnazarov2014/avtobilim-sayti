// Imtihon uchun savol va javoblar
export const examQuestions = [
  {
    id: 1,
    category: "Yo'l belgilari",
    question: "Bu qaysi yo'l belgisi?",
    image: "🔴",
    options: [
      { text: "Cheklovni boshlash", correct: true },
      { text: "Ogohlantirish belgisi", correct: false },
      { text: "Ruxsat belgisi", correct: false },
      { text: "Tashkilot belgisi", correct: false }
    ],
    difficulty: "easy"
  },
  {
    id: 2,
    category: "Yo'l qoidalari",
    question: "Shaxarning ichida qaysi tezlik chegarasi?",
    options: [
      { text: "40 km/soat", correct: false },
      { text: "60 km/soat", correct: true },
      { text: "80 km/soat", correct: false },
      { text: "100 km/soat", correct: false }
    ],
    difficulty: "easy"
  },
  {
    id: 3,
    category: "Yo'l belgilari",
    question: "Bu belgisi nimani anglatadi?",
    image: "🛑",
    options: [
      { text: "To'xtash belgisi", correct: true },
      { text: "Cheklovni boshlash", correct: false },
      { text: "Ehtiyot bilan harakat qilish", correct: false },
      { text: "Parkingga kirish", correct: false }
    ],
    difficulty: "easy"
  },
  {
    id: 4,
    category: "Yo'l qoidalari",
    question: "Magistral yo'lda tezlik chegarasi qancha?",
    options: [
      { text: "80 km/soat", correct: false },
      { text: "100 km/soat", correct: false },
      { text: "120 km/soat", correct: true },
      { text: "150 km/soat", correct: false }
    ],
    difficulty: "easy"
  },
  {
    id: 5,
    category: "Xavfsizlik",
    question: "Avtomobilga otkasi chiqayotgan bo'lsa nima qilish kerak?",
    options: [
      { text: "Tezlik bilan harakatlash", correct: false },
      { text: "Xavfsiz joyga to'xtab diagnostika o'tkazish", correct: true },
      { text: "Davom etish", correct: false },
      { text: "Orqaga qaytish", correct: false }
    ],
    difficulty: "easy"
  },
  {
    id: 6,
    category: "Yo'l belgilari",
    question: "Sariq chiziq nimani anglatadi?",
    options: [
      { text: "Ogohlantirish", correct: false },
      { text: "Vaqtiy cheklova", correct: true },
      { text: "Doimiy cheklova", correct: false },
      { text: "Yo'l ta'mirot", correct: false }
    ],
    difficulty: "medium"
  },
  {
    id: 7,
    category: "Avtomobil qurilishi",
    question: "ABS sistema nimani ta'minlaydi?",
    options: [
      { text: "Temir yollarning qulaysini", correct: false },
      { text: "G'alatdan to'xtashdan saqlash", correct: true },
      { text: "Otkasini tezlatish", correct: false },
      { text: "Benzini tejash", correct: false }
    ],
    difficulty: "medium"
  },
  {
    id: 8,
    category: "Yo'l qoidalari",
    question: "Siqilgan yo'lda qachon o'ng tomondan o'tish mumkin?",
    options: [
      { text: "Hamma vaqt", correct: false },
      { text: "Hech qachon", correct: false },
      { text: "O'tmani tamomlaganda", correct: true },
      { text: "To'xtash belgisiga yetganda", correct: false }
    ],
    difficulty: "medium"
  },
  {
    id: 9,
    category: "Xavfsizlik",
    question: "Shamol yoniga o'tayotgan avtomobil bilan har qanday masofani saqlash kerak?",
    options: [
      { text: "1 metr", correct: false },
      { text: "2 metr", correct: false },
      { text: "Tezlikga bog'liq bo'lgan masofani", correct: true },
      { text: "Hech qanday masafa kerak emas", correct: false }
    ],
    difficulty: "hard"
  },
  {
    id: 10,
    category: "Yo'l belgilari",
    question: "Xira chiziq nimani anglatadi?",
    options: [
      { text: "O'tish taqiqlangan", correct: true },
      { text: "O'tish ruxsat etilgan", correct: false },
      { text: "Ehtiyot bilan o'tish", correct: false },
      { text: "Parking joyi", correct: false }
    ],
    difficulty: "easy"
  },
  {
    id: 11,
    category: "Yo'l qoidalari",
    question: "Svetoforda qaysi rang yonadi?",
    image: "🟢",
    options: [
      { text: "Harakat taqiqlangan", correct: false },
      { text: "Harakat ruxsat etilgan", correct: true },
      { text: "Diqqat bilan harakat qilish", correct: false },
      { text: "Harakat taqiqlanmoqda", correct: false }
    ],
    difficulty: "easy"
  },
  {
    id: 12,
    category: "Xavfsizlik",
    question: "Qanday sharoitda har 2 soatda to'xtash kerak?",
    options: [
      { text: "Hamma vaqt", correct: false },
      { text: "Shu ko'rsatma bo'yicha", correct: false },
      { text: "Avtomobil tezlashayotgan bo'lsa", correct: false },
      { text: "Uzoq masofaga yo'l chiqayotgan bo'lsa", correct: true }
    ],
    difficulty: "medium"
  },
  {
    id: 13,
    category: "Yo'l belgilari",
    question: "Uchburchak belgisi nimani anglatadi?",
    image: "⚠️",
    options: [
      { text: "Taqiqiy belgisi", correct: false },
      { text: "Ogohlantirish belgisi", correct: true },
      { text: "Buyruq belgisi", correct: false },
      { text: "Ruxsat belgisi", correct: false }
    ],
    difficulty: "easy"
  },
  {
    id: 14,
    category: "Avtomobil qurilishi",
    question: "Erkak haydovchining yo'l qobiliyati nimaga bog'liq?",
    options: [
      { text: "Avtomobil rangi", correct: false },
      { text: "Avtomobil asli", correct: false },
      { text: "Uning qobiliyati va bilimi", correct: true },
      { text: "Yo'l harorati", correct: false }
    ],
    difficulty: "easy"
  },
  {
    id: 15,
    category: "Xavfsizlik",
    question: "Yomg'ir yo'lida qanday tezlik bilan harakatlash kerak?",
    options: [
      { text: "Normal tezlik", correct: false },
      { text: "Tezlikni kamaytirish kerak", correct: true },
      { text: "Tezlikni oshirish kerak", correct: false },
      { text: "To'xtash kerak", correct: false }
    ],
    difficulty: "medium"
  },
  {
    id: 16,
    category: "Yo'l qoidalari",
    question: "Chorrahada iloji bo'lsa, qay tomondan o'tish kerak?",
    options: [
      { text: "Chap tomondan", correct: false },
      { text: "O'ng tomondan", correct: true },
      { text: "Orta tomondan", correct: false },
      { text: "Eng yaqin joydan", correct: false }
    ],
    difficulty: "easy"
  },
  {
    id: 17,
    category: "Xavfsizlik",
    question: "Sabvay siqilgan yo'lda qanday harakat qilish kerak?",
    options: [
      { text: "Tezlik bilan", correct: false },
      { text: "Odamlarni ehtiyot bilan chetga surib, piyozlarni xavfsiz qilish", correct: true },
      { text: "Shunchalik to'xtash", correct: false },
      { text: "Murakkablikni aytish", correct: false }
    ],
    difficulty: "hard"
  },
  {
    id: 18,
    category: "Yo'l belgilari",
    question: "Qaysi belgiga yo'l qilmaydi?",
    options: [
      { text: "Yuqori belgisiga", correct: false },
      { text: "Yon belgisiga", correct: true },
      { text: "Pastki belgisiga", correct: false },
      { text: "Orta belgisiga", correct: false }
    ],
    difficulty: "hard"
  },
  {
    id: 19,
    category: "Avtomobil qurilishi",
    question: "Tormozning asosiy vazifasi nima?",
    options: [
      { text: "Avtomobilni oshirish", correct: false },
      { text: "Avtomobilni tezlashish", correct: false },
      { text: "Avtomobilni sekinlashtirish va to'xtash", correct: true },
      { text: "Avtomobilni yo'naltirish", correct: false }
    ],
    difficulty: "easy"
  },
  {
    id: 20,
    category: "Xavfsizlik",
    question: "Avtomobildan tumoq joyida nima qilish kerak?",
    options: [
      { text: "Tezlik bilan tashqi samaraga chiqish", correct: false },
      { text: "Salomatlik bileti ko'rish", correct: false },
      { text: "Xavfsizlik chegarasini tekshirish", correct: true },
      { text: "Xabar berish", correct: false }
    ],
    difficulty: "medium"
  },
  {
    id: 21,
    category: "Yo'l qoidalari",
    question: "Avtomobilni qaysi tomon bilan parkingga solish kerak?",
    options: [
      { text: "Oldini bilan", correct: true },
      { text: "Orqasini bilan", correct: false },
      { text: "Ikkalasi ham", correct: false },
      { text: "Yo'li bo'lgan joyga", correct: false }
    ],
    difficulty: "easy"
  },
  {
    id: 22,
    category: "Xavfsizlik",
    question: "Avtomobilda tormoz qilayotganda nima sodir bo'lishi kerak?",
    options: [
      { text: "Ashu vaqt gas berish", correct: false },
      { text: "Suv ichish", correct: false },
      { text: "Bosh harakati sekin bo'lish", correct: true },
      { text: "Musiqani o'chirish", correct: false }
    ],
    difficulty: "medium"
  },
  {
    id: 23,
    category: "Yo'l belgilari",
    question: "Yashil strelka bilan belgisining ma'nosi?",
    image: "🟢➡️",
    options: [
      { text: "Faqat aylanani chapdanika o'tish", correct: false },
      { text: "Aylanada faqat go'rri", correct: false },
      { text: "Belgilangan yo'nalishga harakat", correct: true },
      { text: "To'xtash kerak", correct: false }
    ],
    difficulty: "hard"
  },
  {
    id: 24,
    category: "Yo'l qoidalari",
    question: "Avtomobilni boshqa avtomobilning oldida qanday masofani saqlash kerak?",
    options: [
      { text: "1 metr", correct: false },
      { text: "Tezlikga to'rt metr", correct: true },
      { text: "2 metr", correct: false },
      { text: "Masafa muhim emas", correct: false }
    ],
    difficulty: "hard"
  },
  {
    id: 25,
    category: "Yo'l belgilari",
    question: "O'xshash 45 gradus chiziqlar nimani anglatadi?",
    options: [
      { text: "To'xtash", correct: false },
      { text: "Parkingning shunaqa zona", correct: true },
      { text: "O'tishning ta'qiqlangan", correct: false },
      { text: "Shovunma", correct: false }
    ],
    difficulty: "medium"
  },
  {
    id: 26,
    category: "Xavfsizlik",
    question: "Qo'l bilan belgiyot ko'rsayotgan haydovchini nima deb atash kerak?",
    options: [
      { text: "To'g'ri haydovchi", correct: false },
      { text: "Ehtiyot bilan haydovchi", correct: true },
      { text: "Xavfsizlik haydovchisi", correct: false },
      { text: "Yomon haydovchi", correct: false }
    ],
    difficulty: "easy"
  },
  {
    id: 27,
    category: "Avtomobil qurilishi",
    question: "ESP tizimi nimani tekshirada?",
    options: [
      { text: "Yonboshga tiklanishni talab qilishni", correct: true },
      { text: "Benzini saqlay'di", correct: false },
      { text: "Issiq chiqarish", correct: false },
      { text: "Otkasi yo'qligi", correct: false }
    ],
    difficulty: "hard"
  },
  {
    id: 28,
    category: "Yo'l qoidalari",
    question: "Temir yo'lni kesayotgan bo'lsa nima qilish kerak?",
    options: [
      { text: "Tezlikni oshirish", correct: false },
      { text: "To'xtab temir yo'lni kesib o'tish", correct: true },
      { text: "Davom etish", correct: false },
      { text: "Orqaga qaytish", correct: false }
    ],
    difficulty: "medium"
  },
  {
    id: 29,
    category: "Xavfsizlik",
    question: "Qorong'i yo'lda avtomobil haydash uchun qaysi yorug'lik kerak?",
    options: [
      { text: "Dipped beam (qisqa)", correct: false },
      { text: "Main beam (uzoq)", correct: false },
      { text: "Ikkalasi ham kerak", correct: true },
      { text: "Park lights yetarli", correct: false }
    ],
    difficulty: "hard"
  },
  {
    id: 30,
    category: "Yo'l belgilari",
    question: "Ko'k belgining foni nimani anglatadi?",
    image: "🔵",
    options: [
      { text: "Ogohlantirish", correct: false },
      { text: "Buyruq va ruxsat", correct: true },
      { text: "Taqiq", correct: false },
      { text: "Maslahatchiga", correct: false }
    ],
    difficulty: "easy"
  },
  {
    id: 31,
    category: "Yo'l qoidalari",
    question: "Avtomobilni yoniga qo'y solib qo'yish mumkin bo'lagan bo'lsa?",
    options: [
      { text: "Hech qayerda", correct: false },
      { text: "Yo'l chetiga", correct: true },
      { text: "Tekislashning o'rtasiga", correct: false },
      { text: "Yon bilan istalgan joyga", correct: false }
    ],
    difficulty: "medium"
  },
  {
    id: 32,
    category: "Xavfsizlik",
    question: "Avtomobilni tezlikka solishdan qancha vaqt oldin signal berish kerak?",
    options: [
      { text: "1 sekund", correct: false },
      { text: "3 sekund", correct: true },
      { text: "5 sekund", correct: false },
      { text: "Signal berish shart emas", correct: false }
    ],
    difficulty: "medium"
  },
  {
    id: 33,
    category: "Yo'l belgilari",
    question: "Qora va oq chiziq nimani anglatadi?",
    options: [
      { text: "Doimiy cheklova", correct: false },
      { text: "Vaqtiy cheklova", correct: true },
      { text: "Ogohlantirish", correct: false },
      { text: "Yo'l ta'mirot", correct: false }
    ],
    difficulty: "easy"
  },
  {
    id: 34,
    category: "Avtomobil qurilishi",
    question: "Avtomobilni qaysi tormozni dastlabki sifatida ishlatish kerak?",
    options: [
      { text: "Engine tormoz", correct: false },
      { text: "Hydraulic tormoz", correct: true },
      { text: "Hand tormoz", correct: false },
      { text: "Air tormoz", correct: false }
    ],
    difficulty: "medium"
  },
  {
    id: 35,
    category: "Xavfsizlik",
    question: "Yomg'irli sharoitda turini o'zgartirganda nima qilish kerak?",
    options: [
      { text: "Tezlikni oshirish", correct: false },
      { text: "Sig'imdan qochish", correct: true },
      { text: "Breykinimi qo'lga olish", correct: false },
      { text: "To'xtashni talab qilish", correct: false }
    ],
    difficulty: "hard"
  }
];

// Kategoriyalar
export const categories = [
  {
    id: 1,
    name: "Yo'l belgilari",
    icon: "🔴",
    description: "Yo'l belgilari va ularning ma'nolari"
  },
  {
    id: 2,
    name: "Yo'l qoidalari",
    icon: "📋",
    description: "Yo'l harakati qoidalari"
  },
  {
    id: 3,
    name: "Xavfsizlik",
    icon: "🚗",
    description: "Xavfsiz harakatlash qoidalari"
  },
  {
    id: 4,
    name: "Avtomobil qurilishi",
    icon: "⚙️",
    description: "Avtomobil tuzilishi va ishlashi"
  }
];

// Biletlar (60 ta standart bilet)
export const tickets = [
  {
    id: 1,
    name: "Bilet #1",
    questions: [1, 2, 3, 4, 5],
    passingScore: 80
  },
  {
    id: 2,
    name: "Bilet #2",
    questions: [6, 7, 8, 9, 10],
    passingScore: 80
  },
  {
    id: 3,
    name: "Bilet #3",
    questions: [11, 12, 13, 14, 15],
    passingScore: 80
  },
  {
    id: 4,
    name: "Bilet #4",
    questions: [16, 17, 18, 19, 20],
    passingScore: 80
  },
  {
    id: 5,
    name: "Bilet #5",
    questions: [21, 22, 23, 24, 25],
    passingScore: 80
  },
  {
    id: 6,
    name: "Bilet #6",
    questions: [26, 27, 28, 29, 30],
    passingScore: 80
  },
  {
    id: 7,
    name: "Bilet #7",
    questions: [31, 32, 33, 34, 35],
    passingScore: 80
  },
  {
    id: 8,
    name: "Bilet #8",
    questions: [1, 6, 11, 16, 21],
    passingScore: 80
  },
  {
    id: 9,
    name: "Bilet #9",
    questions: [2, 7, 12, 17, 22],
    passingScore: 80
  },
  {
    id: 10,
    name: "Bilet #10",
    questions: [3, 8, 13, 18, 23],
    passingScore: 80
  }
];

// Imtihon statistikasi
export const examStats = {
  totalUsers: 10000,
  totalQuestions: 1200,
  successRate: 98,
  avgScore: 92
};

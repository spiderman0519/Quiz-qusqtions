
const questions = [
  // EASY — Oson
  {
    question: "Futbol tarixida eng ko‘p Jahon chempionligini qaysi terma jamoa qo‘lga kiritgan?",
    options: ["Germaniya", "Argentina", "Braziliya", "Italiya"],
    answer: 2,
    category: "Jahon chempionati",
    difficulty: "easy"
  },
  {
    question: "Lionel Messi qaysi davlat terma jamoasida o‘ynaydi?",
    options: ["Ispaniya", "Argentina", "Braziliya", "Portugaliya"],
    answer: 1,
    category: "Futbolchilar",
    difficulty: "easy"
  },
  {
    question: "Futbol jamoasida maydonda nechta o‘yinchi bo‘ladi?",
    options: ["9", "10", "11", "12"],
    answer: 2,
    category: "Futbol qoidalari",
    difficulty: "easy"
  },
  {
    question: "Cristiano Ronaldo qaysi davlatlik futbolchi?",
    options: ["Portugaliya", "Ispaniya", "Fransiya", "Braziliya"],
    answer: 0,
    category: "Futbolchilar",
    difficulty: "easy"
  },
  {
    question: "Futbol maydonida darvozabonning asosiy vazifasi nima?",
    options: ["Gol urish", "To‘pni qaytarish", "Hakamlik qilish", "Pas berish"],
    answer: 1,
    category: "Futbol qoidalari",
    difficulty: "easy"
  },
  {
    question: "2022-yilgi Jahon chempionatida qaysi davlat g‘olib bo‘lgan?",
    options: ["Fransiya", "Braziliya", "Argentina", "Xorvatiya"],
    answer: 2,
    category: "Jahon chempionati",
    difficulty: "easy"
  },
  {
    question: "UEFA Champions League qaysi qit'a klublari o‘rtasida o‘tkaziladi?",
    options: ["Osiyo", "Yevropa", "Afrika", "Janubiy Amerika"],
    answer: 1,
    category: "Musobaqalar",
    difficulty: "easy"
  },
  {
    question: "Futbolda qizil kartochka nimani anglatadi?",
    options: ["Ogohlantirish", "O‘yinni to‘xtatish", "Maydondan chetlatish", "Gol"],
    answer: 2,
    category: "Futbol qoidalari",
    difficulty: "easy"
  },
  {
    question: "Real Madrid qaysi davlat klubi?",
    options: ["Italiya", "Angliya", "Ispaniya", "Germaniya"],
    answer: 2,
    category: "Klublar",
    difficulty: "easy"
  },
  {
    question: "Futbolda penalti nuqtasi darvozadan necha metr uzoqlikda?",
    options: ["9 metr", "11 metr", "12 metr", "15 metr"],
    answer: 1,
    category: "Futbol qoidalari",
    difficulty: "easy"
  },

  // MEDIUM — O‘rtacha
  {
    question: "Zinedine Zidane 2006-yilgi Jahon chempionati finalida kimga bosh bilan zarba bergan?",
    options: ["Fabio Cannavaro", "Marco Materazzi", "Gennaro Gattuso", "Luca Toni"],
    answer: 1,
    category: "Futbol tarixi",
    difficulty: "medium"
  },
  {
    question: "Manchester United tarixida 7-raqam bilan mashhur bo‘lgan futbolchilardan biri kim?",
    options: ["David Beckham", "Sergio Ramos", "Xavi", "Andrea Pirlo"],
    answer: 0,
    category: "Klublar",
    difficulty: "medium"
  },
  {
    question: "2018-yilgi Jahon chempionati qaysi davlatda o‘tkazilgan?",
    options: ["Qatar", "Braziliya", "Rossiya", "Fransiya"],
    answer: 2,
    category: "Jahon chempionati",
    difficulty: "medium"
  },
  {
    question: "Barcelona klubining uy stadioni qanday ataladi?",
    options: ["Santiago Bernabéu", "Camp Nou", "Anfield", "San Siro"],
    answer: 1,
    category: "Stadionlar",
    difficulty: "medium"
  },
  {
    question: "Mohamed Salah qaysi davlat vakili?",
    options: ["Marokash", "Misr", "Senegal", "Nigeriya"],
    answer: 1,
    category: "Futbolchilar",
    difficulty: "medium"
  },
  {
    question: "2020-yilgi Yevropa chempionatida qaysi terma jamoa g‘olib bo‘lgan?",
    options: ["Angliya", "Fransiya", "Italiya", "Ispaniya"],
    answer: 2,
    category: "Musobaqalar",
    difficulty: "medium"
  },
  {
    question: "Braziliya afsonasi Pelé nechta Jahon chempionatida g‘olib bo‘lgan?",
    options: ["2", "3", "4", "5"],
    answer: 1,
    category: "Futbol tarixi",
    difficulty: "medium"
  },
  {
    question: "Liverpool klubining mashhur stadioni qaysi?",
    options: ["Old Trafford", "Anfield", "Emirates", "Stamford Bridge"],
    answer: 1,
    category: "Stadionlar",
    difficulty: "medium"
  },
  {
    question: "O‘zbekiston milliy terma jamoasi qaysi konfederatsiyaga a'zo?",
    options: ["UEFA", "CONMEBOL", "AFC", "CAF"],
    answer: 2,
    category: "O‘zbekiston futboli",
    difficulty: "medium"
  },
  {
    question: "Futbolda xet-trik nimani anglatadi?",
    options: ["3 ta gol urish", "3 ta sariq kartochka", "3 ta penalti", "3 ta assist"],
    answer: 0,
    category: "Futbol qoidalari",
    difficulty: "medium"
  },

  // HARD — Qiyin
  {
    question: "UEFA Champions League tarixidagi ilk g‘olib qaysi klub?",
    options: ["Real Madrid", "AC Milan", "Liverpool", "Benfica"],
    answer: 0,
    category: "Futbol tarixi",
    difficulty: "hard"
  },
  {
    question: "2014-yilgi Jahon chempionati finalida Germaniya kimni mag‘lub etgan?",
    options: ["Braziliya", "Argentina", "Niderlandiya", "Fransiya"],
    answer: 1,
    category: "Jahon chempionati",
    difficulty: "hard"
  },
  {
    question: "Champions League tarixida eng ko‘p g‘olib bo‘lgan klub qaysi?",
    options: ["Barcelona", "Bayern Munich", "Real Madrid", "Liverpool"],
    answer: 2,
    category: "Musobaqalar",
    difficulty: "hard"
  },
  {
    question: "Andrés Iniesta 2010-yilgi Jahon chempionati finalida qaysi davlatga qarshi gol urgan?",
    options: ["Germaniya", "Niderlandiya", "Braziliya", "Italiya"],
    answer: 1,
    category: "Futbol tarixi",
    difficulty: "hard"
  },
  {
    question: "2004-yilgi Yevropa chempionatida kutilmagan g‘alabaga erishgan davlat qaysi?",
    options: ["Gretsiya", "Chexiya", "Portugaliya", "Daniya"],
    answer: 0,
    category: "Musobaqalar",
    difficulty: "hard"
  },
  {
    question: "2010-yilda FIFA yilning eng yaxshi futbolchisi mukofotini kim olgan?",
    options: ["Wesley Sneijder", "Lionel Messi", "Cristiano Ronaldo", "Xavi"],
    answer: 1,
    category: "Futbolchilar",
    difficulty: "hard"
  },
  {
    question: "Jahon chempionatlari tarixida eng ko‘p gol urgan futbolchi kim?",
    options: ["Ronaldo Nazário", "Pelé", "Miroslav Klose", "Gerd Müller"],
    answer: 2,
    category: "Futbol statistikasi",
    difficulty: "hard"
  },
  {
    question: "AC Milan klubining stadioni qaysi nom bilan ham tanilgan?",
    options: ["San Siro", "Anfield", "Maracanã", "Wembley"],
    answer: 0,
    category: "Stadionlar",
    difficulty: "hard"
  },
  {
    question: "2023-yilda bo‘lib o‘tgan Osiyo kubogida qaysi davlat chempion bo‘lgan?",
    options: ["Yaponiya", "Janubiy Koreya", "Qatar", "Iordaniya"],
    answer: 2,
    category: "Osiyo futboli",
    difficulty: "hard"
  },
  {
    question: "2016-yilgi Yevropa chempionati finalida Portugaliya kimni mag‘lub etgan?",
    options: ["Germaniya", "Fransiya", "Ispaniya", "Italiya"],
    answer: 1,
    category: "Musobaqalar",
    difficulty: "hard"
  }
];

// ===== SUBJECTS AND SCHEDULE DATA FOR ALL GRADES =====

const SUBJECTS_BY_GRADE = {
  1: ["Ona tili", "Matematika", "O'qish", "Yozuv", "Tabiatshunoslik", "Musiqa", "Tasviriy san'at", "Jismoniy tarbiya", "Mehnat ta'limi"],
  2: ["Ona tili", "Matematika", "O'qish", "Yozuv", "Tabiatshunoslik", "Musiqa", "Tasviriy san'at", "Jismoniy tarbiya", "Mehnat ta'limi", "Ingliz tili"],
  3: ["Ona tili", "Matematika", "O'qish", "Tabiatshunoslik", "Musiqa", "Tasviriy san'at", "Jismoniy tarbiya", "Mehnat ta'limi", "Ingliz tili"],
  4: ["Ona tili", "Matematika", "O'qish", "Tabiatshunoslik", "Musiqa", "Tasviriy san'at", "Jismoniy tarbiya", "Mehnat ta'limi", "Ingliz tili"],
  5: ["O'zbek tili", "O'zbek adabiyoti", "Matematika", "Ingliz tili", "Rus tili", "Tarix", "Tabiatshunoslik", "Musiqa", "Tasviriy san'at", "Jismoniy tarbiya", "Mehnat ta'limi", "Informatika"],
  6: ["O'zbek tili", "O'zbek adabiyoti", "Matematika", "Ingliz tili", "Rus tili", "Tarix", "Botanika", "Geografiya", "Musiqa", "Tasviriy san'at", "Jismoniy tarbiya", "Mehnat ta'limi", "Informatika"],
  7: ["O'zbek tili", "O'zbek adabiyoti", "Algebra", "Geometriya", "Ingliz tili", "Rus tili", "Tarix", "Zoologiya", "Geografiya", "Fizika", "Musiqa", "Jismoniy tarbiya", "Mehnat ta'limi", "Informatika"],
  8: ["O'zbek tili", "O'zbek adabiyoti", "Algebra", "Geometriya", "Ingliz tili", "Rus tili", "Tarix", "Biologiya", "Geografiya", "Fizika", "Kimyo", "Jismoniy tarbiya", "Mehnat ta'limi", "Informatika"],
  9: ["O'zbek tili", "O'zbek adabiyoti", "Algebra", "Geometriya", "Ingliz tili", "Rus tili", "Tarix", "Biologiya", "Geografiya", "Fizika", "Kimyo", "Jismoniy tarbiya", "Informatika", "Chaqiruvga qadar harbiy tayyorgarlik"],
  10: ["O'zbek tili", "O'zbek adabiyoti", "Algebra", "Geometriya", "Ingliz tili", "Rus tili", "Tarix", "Biologiya", "Geografiya", "Fizika", "Kimyo", "Jismoniy tarbiya", "Informatika", "Chaqiruvga qadar harbiy tayyorgarlik", "Astronomiya"],
  11: ["O'zbek tili", "O'zbek adabiyoti", "Algebra", "Geometriya", "Ingliz tili", "Rus tili", "Tarix", "Biologiya", "Geografiya", "Fizika", "Kimyo", "Jismoniy tarbiya", "Informatika", "Chaqiruvga qadar harbiy tayyorgarlik", "Astronomiya"]
};

const SCHEDULE_BY_GRADE = {
  1: {
    "Dushanba":    ["Ona tili", "Matematika", "O'qish", "Musiqa"],
    "Seshanba":    ["Matematika", "Yozuv", "Tabiatshunoslik", "Jismoniy tarbiya"],
    "Chorshanba":  ["Ona tili", "Matematika", "Tasviriy san'at", "O'qish"],
    "Payshanba":   ["Matematika", "Ona tili", "Mehnat ta'limi", "Musiqa"],
    "Juma":        ["O'qish", "Matematika", "Tabiatshunoslik", "Jismoniy tarbiya"],
    "Shanba":      ["Ona tili", "Yozuv", "Tasviriy san'at"]
  },
  2: {
    "Dushanba":    ["Ona tili", "Matematika", "Ingliz tili", "O'qish"],
    "Seshanba":    ["Matematika", "Yozuv", "Tabiatshunoslik", "Jismoniy tarbiya"],
    "Chorshanba":  ["Ona tili", "Matematika", "Ingliz tili", "Tasviriy san'at"],
    "Payshanba":   ["Matematika", "Ona tili", "Mehnat ta'limi", "Musiqa"],
    "Juma":        ["O'qish", "Matematika", "Tabiatshunoslik", "Jismoniy tarbiya"],
    "Shanba":      ["Ingliz tili", "Ona tili", "Yozuv"]
  },
  3: {
    "Dushanba":    ["Ona tili", "Matematika", "Ingliz tili", "O'qish", "Musiqa"],
    "Seshanba":    ["Matematika", "Ona tili", "Tabiatshunoslik", "Jismoniy tarbiya"],
    "Chorshanba":  ["Ona tili", "Matematika", "Ingliz tili", "Tasviriy san'at"],
    "Payshanba":   ["Matematika", "O'qish", "Mehnat ta'limi", "Musiqa"],
    "Juma":        ["Ona tili", "Matematika", "Tabiatshunoslik", "Jismoniy tarbiya"],
    "Shanba":      ["Ingliz tili", "O'qish", "Tasviriy san'at"]
  },
  4: {
    "Dushanba":    ["Ona tili", "Matematika", "Ingliz tili", "O'qish", "Musiqa"],
    "Seshanba":    ["Matematika", "Ona tili", "Tabiatshunoslik", "Jismoniy tarbiya"],
    "Chorshanba":  ["Ona tili", "Matematika", "Ingliz tili", "Tasviriy san'at", "Mehnat ta'limi"],
    "Payshanba":   ["Matematika", "O'qish", "Tabiatshunoslik", "Musiqa"],
    "Juma":        ["Ona tili", "Matematika", "Ingliz tili", "Jismoniy tarbiya"],
    "Shanba":      ["O'qish", "Mehnat ta'limi", "Tasviriy san'at"]
  },
  5: {
    "Dushanba":    ["O'zbek tili", "Matematika", "Ingliz tili", "Tarix", "Jismoniy tarbiya"],
    "Seshanba":    ["Matematika", "O'zbek adabiyoti", "Tabiatshunoslik", "Rus tili", "Musiqa"],
    "Chorshanba":  ["O'zbek tili", "Matematika", "Ingliz tili", "Informatika", "Tasviriy san'at"],
    "Payshanba":   ["Matematika", "O'zbek adabiyoti", "Tarix", "Mehnat ta'limi", "Jismoniy tarbiya"],
    "Juma":        ["O'zbek tili", "Matematika", "Tabiatshunoslik", "Ingliz tili", "Musiqa"],
    "Shanba":      ["Rus tili", "O'zbek adabiyoti", "Informatika", "Mehnat ta'limi"]
  },
  6: {
    "Dushanba":    ["O'zbek tili", "Matematika", "Ingliz tili", "Tarix", "Jismoniy tarbiya"],
    "Seshanba":    ["Matematika", "O'zbek adabiyoti", "Botanika", "Rus tili", "Musiqa"],
    "Chorshanba":  ["O'zbek tili", "Matematika", "Ingliz tili", "Geografiya", "Informatika"],
    "Payshanba":   ["Matematika", "O'zbek adabiyoti", "Tarix", "Tasviriy san'at", "Jismoniy tarbiya"],
    "Juma":        ["O'zbek tili", "Matematika", "Botanika", "Ingliz tili", "Mehnat ta'limi"],
    "Shanba":      ["Rus tili", "Geografiya", "Informatika", "Musiqa"]
  },
  7: {
    "Dushanba":    ["O'zbek tili", "Algebra", "Ingliz tili", "Fizika", "Tarix", "Jismoniy tarbiya"],
    "Seshanba":    ["Algebra", "O'zbek adabiyoti", "Zoologiya", "Rus tili", "Geometriya"],
    "Chorshanba":  ["O'zbek tili", "Algebra", "Ingliz tili", "Geografiya", "Informatika", "Musiqa"],
    "Payshanba":   ["Geometriya", "O'zbek adabiyoti", "Fizika", "Tarix", "Mehnat ta'limi"],
    "Juma":        ["Algebra", "O'zbek tili", "Zoologiya", "Ingliz tili", "Jismoniy tarbiya"],
    "Shanba":      ["Rus tili", "Geografiya", "Informatika", "Mehnat ta'limi"]
  },
  8: {
    "Dushanba":    ["O'zbek tili", "Algebra", "Ingliz tili", "Fizika", "Kimyo", "Jismoniy tarbiya"],
    "Seshanba":    ["Algebra", "O'zbek adabiyoti", "Biologiya", "Rus tili", "Geometriya"],
    "Chorshanba":  ["O'zbek tili", "Algebra", "Ingliz tili", "Geografiya", "Informatika", "Tarix"],
    "Payshanba":   ["Geometriya", "O'zbek adabiyoti", "Fizika", "Kimyo", "Mehnat ta'limi"],
    "Juma":        ["Algebra", "O'zbek tili", "Biologiya", "Ingliz tili", "Jismoniy tarbiya"],
    "Shanba":      ["Rus tili", "Tarix", "Geografiya", "Informatika"]
  },
  9: {
    "Dushanba":    ["O'zbek tili", "Algebra", "Ingliz tili", "Fizika", "Kimyo", "Jismoniy tarbiya"],
    "Seshanba":    ["Algebra", "O'zbek adabiyoti", "Biologiya", "Rus tili", "Geometriya", "Tarix"],
    "Chorshanba":  ["O'zbek tili", "Algebra", "Ingliz tili", "Geografiya", "Informatika", "Harbiy tayyorgarlik"],
    "Payshanba":   ["Geometriya", "O'zbek adabiyoti", "Fizika", "Kimyo", "Tarix"],
    "Juma":        ["Algebra", "O'zbek tili", "Biologiya", "Ingliz tili", "Jismoniy tarbiya"],
    "Shanba":      ["Rus tili", "Geografiya", "Informatika", "Harbiy tayyorgarlik"]
  },
  10: {
    "Dushanba":    ["O'zbek tili", "Algebra", "Ingliz tili", "Fizika", "Kimyo", "Jismoniy tarbiya"],
    "Seshanba":    ["Algebra", "O'zbek adabiyoti", "Biologiya", "Rus tili", "Geometriya", "Tarix"],
    "Chorshanba":  ["O'zbek tili", "Algebra", "Ingliz tili", "Geografiya", "Informatika", "Astronomiya"],
    "Payshanba":   ["Geometriya", "O'zbek adabiyoti", "Fizika", "Kimyo", "Tarix", "Harbiy tayyorgarlik"],
    "Juma":        ["Algebra", "O'zbek tili", "Biologiya", "Ingliz tili", "Jismoniy tarbiya"],
    "Shanba":      ["Rus tili", "Geografiya", "Informatika", "Astronomiya"]
  },
  11: {
    "Dushanba":    ["O'zbek tili", "Algebra", "Ingliz tili", "Fizika", "Kimyo", "Jismoniy tarbiya"],
    "Seshanba":    ["Algebra", "O'zbek adabiyoti", "Biologiya", "Rus tili", "Geometriya", "Tarix"],
    "Chorshanba":  ["O'zbek tili", "Algebra", "Ingliz tili", "Geografiya", "Informatika", "Astronomiya"],
    "Payshanba":   ["Geometriya", "O'zbek adabiyoti", "Fizika", "Kimyo", "Tarix", "Harbiy tayyorgarlik"],
    "Juma":        ["Algebra", "O'zbek tili", "Biologiya", "Ingliz tili", "Jismoniy tarbiya"],
    "Shanba":      ["Rus tili", "Geografiya", "Informatika", "Astronomiya"]
  }
};

const DAYS = ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];

const DTM_TESTS = [
  { year: "2025-2026", name: "2026-yil DTM yakuniy nazorat testi", date: "2026-06-25" },
  { year: "2024-2025", name: "2025-yil DTM yakuniy nazorat testi", date: "2025-06-25" },
  { year: "2023-2024", name: "2024-yil DTM yakuniy nazorat testi", date: "2024-06-25" }
];

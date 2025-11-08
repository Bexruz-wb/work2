
const fs = require('fs'); // fayl tizimi moduli

// 1. numbers.txt faylini o‘qiymiz
const data = fs.readFileSync('numbers.txt', 'utf8');

// 2. Matnni qatordan ajratib massivga aylantiramiz
const numbers = data.trim().split('\n');

// 3. Massivni teskari tartibda aylantiramiz
const reversed = numbers.reverse().join('\n');

// 4. reversed.txt fayliga yozamiz
fs.writeFileSync('reversed.txt', reversed);

console.log('✅ reversed.txt fayli yaratildi (sonlar teskari tartibda yozildi)');
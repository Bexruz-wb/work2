const fs = require('fs');

 
const now = new Date();

 
const formatted = `[${now.toISOString().replace('T', ' ').split('.')[0]}] Program started\n`;

 
fs.appendFileSync('logs.txt', formatted);

console.log('🕒 Program ishga tushdi, vaqt logga yozildi!');

const fs = require('fs');  

 
const text = fs.readFileSync('text.txt', 'utf8');

 
const words = text.split(/\s+/);  

 
let longest = words[0];
for (let word of words) {
  if (word.length > longest.length) {
    longest = word;
  }
}

 
console.log('📖 Eng uzun soz:', longest);

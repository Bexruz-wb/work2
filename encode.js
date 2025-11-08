const fs = require('fs');

 
const text = fs.readFileSync('secret.txt', 'utf8').trim();
 
const encoded = text.split('').map(ch => {
  if (ch >= 'A' && ch <= 'Z') { 
    return String.fromCharCode((ch.charCodeAt(0) - 65 + 1) % 26 + 65);
  } else if (ch >= 'a' && ch <= 'z') { 
    return String.fromCharCode((ch.charCodeAt(0) - 97 + 1) % 26 + 97);
  } else {
    return ch;  
  }
}).join('');

 
fs.writeFileSync('encoded.txt', encoded);

console.log('🔐 encoded.txt yaratildi:', encoded);

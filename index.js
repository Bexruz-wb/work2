const fs = require('fs');  
 
const users = ["Ali", "Vali", "Gulbahor", "Sardor"];
 
const content = users.join('\n');

 
fs.writeFileSync('users.txt', content);

console.log('✅ users.txt fayli yaratildi va ismlar yozildi!');




 

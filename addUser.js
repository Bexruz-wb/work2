const fs = require('fs');

 
const data = JSON.parse(fs.readFileSync('data.json', 'utf-8'));

 
const newUser = { 
  id: data[data.length - 1].id + 1,  
  name: 'Gulbahor' 
};
 
data.push(newUser);

 
fs.writeFileSync('data.json', JSON.stringify(data, null, 2));

console.log('✅ Yangi foydalanuvchi qo‘shildi:', newUser);

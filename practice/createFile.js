//to help with the delete opertion in the fileSystem File
const fs = require('fs')
const path = require('path')
fs.appendFile(path.join(__dirname, 'files', 'write.txt'), '', err =>{
if (err) throw err;
console.log('Write Complete');
})
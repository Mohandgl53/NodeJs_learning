const fs = require('fs')

if (!fs.existsSync('./new')){
    fs.mkdir('./new', err =>{
    if (err) throw err;
    console.log('Directory Created');
})
}
if (fs.existsSync('./new')){
fs.rmdir('./new',err=>{
    if (err) throw err;
    console.log('Directory Deleted');
})}

//exit on uncaught errors
process.on('uncaughtException', err => {
  console.log(`There is an uncaught error: ${err}`)
  process.exit(1)
})
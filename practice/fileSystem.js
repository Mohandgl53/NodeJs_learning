// To work with the javaScript Web format or ES Model in nodeJs environment 
// we save the file as '.mjs' extention
// import { readFile } from 'node:fs';

const fs = require('fs')
const path = require('path')
const fspromises = require('fs').promises  //used in alter of callback hell

/*
//reading the data from the file '\files\start.txt'
fs.readFile(path.join(__dirname,'files','start.txt'), 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});

//writing the data from the file '\files\write.txt'
fs.writeFile(path.join(__dirname, 'files', 'write.txt'), 'Hi guys welcome our Learning journey', (err, data) => {
  if (err) throw err;
  console.log('Write Complete');
  //Appending the data from the file '\files\write.txt'
  fs.appendFile(path.join(__dirname, 'files', 'write.txt'), '\n\n Thank you guys for joining the journey', (err) => {
    if (err) throw err;
    console.log('append Complete');
    //Renaming the data from the file '\files\write.txt'  to  '\files\writ.txt'
    fs.rename(path.join(__dirname, 'files', 'write.txt'), path.join(__dirname, 'files', 'writ.txt'), (err) => {
      if (err) throw err;
      console.log('rename Complete');
    })
  })
})
*/

//using Async instead of callback Hell
const fileOps = async () => {
  //reading the data from the file '\files\start.txt'
  const data = await fspromises.readFile(path.join(__dirname, 'files', 'start.txt'), 'utf8');
  console.log(`${data} \n Read Complete`);
  //writing the data from the file '\files\write.txt'
  await fspromises.writeFile(path.join(__dirname, 'files', 'write.txt'), 'Hi guys welcome our Learning journey',);
  console.log('Write Complete');
  //Appending the data from the file '\files\write.txt'
  await fspromises.appendFile(path.join(__dirname, 'files', 'write.txt'), '\n\nThank you guys for joining the journey');
  console.log('Append Complete');
  //Renaming the data from the file '\files\write.txt'  to  '\files\writ.txt'
  await fspromises.rename(path.join(__dirname, 'files', 'write.txt'), path.join(__dirname, 'files', 'writ.txt'));
  console.log('Rename Complete');
  //Deleting the data from the file '\files\write.txt'  to  '\files\writ.txt'
  await fspromises.unlink(path.join(__dirname, 'files', 'writ.txt'));
  console.log('Delete Complete');
}
fileOps();

//exit on uncaught errors
process.on('uncaughtException', err => {
  console.log(`There is an uncaught error: ${err}`)
  process.exit(1)
})
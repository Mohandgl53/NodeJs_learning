const express = require('express')
const path = require('path')
const morgan = require('morgan')

const app = express()

const PORT = process.env.PORT || 3500;

app.use(morgan('dev'));

app.use((req, res, next)=> {
    console.log('Request Recieved');
    console.log(req.host);
    console.log(req.path);
    console.log(req.method);
    next()
})

app.get('/',(req,res)=> {
    res.sendFile(path.join(__dirname,'views','index.html'));
})

app.get('/new-page',(req,res)=> {
    res.sendFile(path.join(__dirname,'views','new-page.html'));
})

app.get('/old-page',(req,res)=> {
    res.redirect(301,'new-page');
})

app.use((req,res)=> {
    res.status(404).sendFile(path.join(__dirname,'views','404.html'));
})

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
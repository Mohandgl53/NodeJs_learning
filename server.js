const http = require('http');
const PORT = 3000;

const server = http.createServer((req,res) => {
    res.write("Hi Guys")
    res.end()
})

server.listen(PORT,(err)=> {
    if (err){
        console.log(err)
    } else{
        console.log("server running on "+PORT)
    }
})
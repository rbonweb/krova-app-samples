const http = require('http');
const port = Number(process.env.PORT || 3000);
http.createServer((req,res)=>{res.writeHead(200,{'content-type':'text/html'});res.end('<h1>Hello from Node sample on Krova</h1>');}).listen(port,'0.0.0.0',()=>console.log('listening on '+port));

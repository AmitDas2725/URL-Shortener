const http = require("http");


//web server
const server = http.createServer((req, res) => {
      if(req.url === "/"  ) {
        res.write("I am Amit Das ");
        res.end();

      }
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Listening on PORT ${PORT}`);

});
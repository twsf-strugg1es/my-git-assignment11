const math = require("./math");

// Task 2
console.log("Addition:", math.add(20, 10));
console.log("Subtraction:", math.subtract(20, 10));

// Task 3
const http = require("http");

const server = http.createServer((req, res) => {

    if (req.url === "/") {

        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("Welcome to My Node.js Server");

    } else if (req.url === "/about") {

        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("This is the About Page");

    } else {

        res.writeHead(404, {
            "Content-Type": "text/plain"
        });

        res.end("Page Not Found");

    }

});

server.listen(5000, () => {
    console.log("Server is running on port 5000");
});
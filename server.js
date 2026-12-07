
const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
    const pathname = new URL(
        req.url,
        "http://localhost:8000"
    ).pathname;

    const fileName =
        pathname === "/" ? "index.html" : pathname.slice(1);

    const filePath = path.join(__dirname, fileName);

    const contentTypes = {
        ".html": "text/html",
        ".css": "text/css",
        ".js": "text/javascript",
        ".json": "application/json"
    };

    fs.readFile(filePath, (error, content) => {
        if (error) {
            res.writeHead(404, {
                "Content-Type": "text/plain"
            });
            res.end("File not found: " + fileName);
            return;
        }

        const extension = path.extname(filePath);
        const contentType =
            contentTypes[extension] || "text/plain";

        res.writeHead(200, {
            "Content-Type": contentType
        });

        res.end(content);
    });
});

server.listen(8000, () => {
    console.log("Tonight is running at http://localhost:8000");
});

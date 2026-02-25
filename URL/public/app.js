import { createServer } from "http";
import { readFile, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const dataFile = path.join(__dirname, "..", "data", "link.json");

const server = createServer(async (req, res) => {

    // Home page
    if (req.method === "GET" && req.url === "/") {
        const data = await readFile(path.join(__dirname, "index.html"));
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end(data);
    }

    // CSS
    else if (req.method === "GET" && req.url === "/style.css") {
        const data = await readFile(path.join(__dirname, "style.css"));
        res.writeHead(200, { "Content-Type": "text/css" });
        res.end(data);
    }

    // Get all links
    else if (req.method === "GET" && req.url === "/links") {
        let urlDatabase = {};

        try {
            const fileData = await readFile(dataFile, "utf-8");
            urlDatabase = fileData ? JSON.parse(fileData) : {};
        } catch {}

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(urlDatabase));
    }

    // Save URL (with RANDOM shortcode support)
    else if (req.method === "POST" && req.url === "/shorten") {

        let body = "";
        req.on("data", chunk => body += chunk.toString());

        req.on("end", async () => {

            const params = new URLSearchParams(body);
            const url = params.get("url");

            let shortCode =
                params.get("shortCode") ||
                Math.random().toString(36).substring(2, 7);

            let urlDatabase = {};

            try {
                const fileData = await readFile(dataFile, "utf-8");
                urlDatabase = fileData ? JSON.parse(fileData) : {};
            } catch {}

            urlDatabase[shortCode] = url;

            await writeFile(dataFile, JSON.stringify(urlDatabase, null, 2));

            res.writeHead(302, { Location: "/" });
            res.end();
        });
    }

    // DELETE link
    else if (req.method === "DELETE" && req.url.startsWith("/delete/")) {

        const shortCode = req.url.split("/")[2];

        let urlDatabase = JSON.parse(await readFile(dataFile, "utf-8"));

        delete urlDatabase[shortCode];

        await writeFile(dataFile, JSON.stringify(urlDatabase, null, 2));

        res.writeHead(200);
        res.end("Deleted");
    }

    // EDIT link
    else if (req.method === "PUT" && req.url.startsWith("/edit/")) {

        const shortCode = req.url.split("/")[2];

        let body = "";
        req.on("data", chunk => body += chunk.toString());

        req.on("end", async () => {

            const params = new URLSearchParams(body);
            const newUrl = params.get("url");

            let urlDatabase = JSON.parse(await readFile(dataFile, "utf-8"));

            urlDatabase[shortCode] = newUrl;

            await writeFile(dataFile, JSON.stringify(urlDatabase, null, 2));

            res.writeHead(200);
            res.end("Updated");
        });
    }

    // Redirect
    else if (req.method === "GET") {

        const shortCode = req.url.slice(1);

        let urlDatabase = {};

        try {
            const fileData = await readFile(dataFile, "utf-8");
            urlDatabase = fileData ? JSON.parse(fileData) : {};
        } catch {}

        if (urlDatabase[shortCode]) {
            res.writeHead(302, { Location: urlDatabase[shortCode] });
            res.end();
        } else {
            res.writeHead(404);
            res.end("Short URL not found");
        }
    }

});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
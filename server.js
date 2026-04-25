import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import url from "node:url";

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const PORT = 3000;

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml; charset=utf-8"
};

function safePathname(requestPath) {
  const normalized = path.normalize(requestPath).replace(/^(\.\.[/\\])+/, "");
  return normalized === path.sep ? "index.html" : normalized.replace(/^[/\\]/, "") || "index.html";
}

function resolveFilePath(requestUrl) {
  const pathname = safePathname(new URL(requestUrl, `http://localhost:${PORT}`).pathname);
  return path.join(__dirname, pathname);
}

function sendFile(filePath, response) {
  const extension = path.extname(filePath);
  const contentType = MIME_TYPES[extension] || "text/plain; charset=utf-8";
  const stream = fs.createReadStream(filePath);

  response.writeHead(200, { "Content-Type": contentType });
  stream.pipe(response);
}

function handleRequest(request, response) {
  const filePath = resolveFilePath(request.url);

  fs.stat(filePath, (error, stats) => {
    if (!error && stats.isFile()) {
      sendFile(filePath, response);
      return;
    }

    const fallbackPath = path.join(__dirname, "index.html");
    fs.stat(fallbackPath, (fallbackError, fallbackStats) => {
      if (fallbackError || !fallbackStats.isFile()) {
        response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        response.end("File not found");
        return;
      }

      sendFile(fallbackPath, response);
    });
  });
}

http.createServer(handleRequest).listen(PORT, () => {
  console.log(`Typing trainer available at http://localhost:${PORT}`);
});

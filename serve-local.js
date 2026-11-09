/**
 * serve-local.js
 * Zero-dependency local dev server that mimics Cloudflare Pages clean URLs.
 *
 * Usage:  node serve-local.js
 * Then open: http://localhost:5500
 */

const http = require("http");
const fs   = require("fs");
const path = require("path");

const PORT = 5500;
const ROOT = __dirname;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css":  "text/css",
  ".js":   "application/javascript",
  ".jpg":  "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png":  "image/png",
  ".svg":  "image/svg+xml",
  ".ico":  "image/x-icon",
  ".json": "application/json",
  ".txt":  "text/plain",
  ".md":   "text/plain",
  ".woff2":"font/woff2",
  ".woff": "font/woff",
};

// Clean URL rewrites  →  what file to actually serve
const REWRITES = {
  "/":                          "/index.html",
  "/events":                    "/events.html",
  "/units":                     "/units.html",
  "/register/mowap":            "/register/mowap.html",
  "/register/success":          "/register/success.html",
  "/register/ebenezer":         "/register/ebenezer.html",
  "/register/ebenezer-success": "/register/ebenezer-success.html",
};

// .html → clean URL  (301 redirect)
const REDIRECTS = {
  "/index.html":                     "/",
  "/events.html":                    "/events",
  "/units.html":                     "/units",
  "/register/mowap.html":            "/register/mowap",
  "/register/success.html":          "/register/success",
  "/register/ebenezer.html":         "/register/ebenezer",
  "/register/ebenezer-success.html": "/register/ebenezer-success",
  "/register-mowap.html":            "/register/mowap",
  "/register-mowap":                 "/register/mowap",
  "/register-success.html":          "/register/success",
  "/register-success":               "/register/success",
};

const server = http.createServer((req, res) => {
  // Strip query string and decode %20 spaces etc.
  const url = decodeURIComponent(req.url.split("?")[0]);

  // 301 redirect: strip .html or handle legacy paths
  if (REDIRECTS[url]) {
    res.writeHead(301, { Location: REDIRECTS[url] });
    res.end();
    return;
  }

  // Rewrite clean URL to real file
  let targetPath = REWRITES[url] || url;
  let filePath   = path.join(ROOT, targetPath);

  // If path doesn't have an extension and doesn't exist directly, check for .html (native Cloudflare behavior)
  if (!path.extname(filePath) && !fs.existsSync(filePath) && fs.existsSync(filePath + ".html")) {
    filePath = filePath + ".html";
  }

  const ext  = path.extname(filePath).toLowerCase();
  const mime = MIME[ext] || "application/octet-stream";

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end(`404 Not Found: ${url}`);
      return;
    }
    res.writeHead(200, { "Content-Type": mime });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`\n  Local dev server running at http://localhost:${PORT}\n`);
  console.log("  Routes:");
  console.log(`    http://localhost:${PORT}/                → index.html`);
  console.log(`    http://localhost:${PORT}/events          → events.html`);
  console.log(`    http://localhost:${PORT}/units           → units.html`);
  console.log(`    http://localhost:${PORT}/register/mowap  → register/mowap.html`);
  console.log(`    http://localhost:${PORT}/register/ebenezer → register/ebenezer.html`);
  console.log("\n  Press Ctrl+C to stop.\n");
});

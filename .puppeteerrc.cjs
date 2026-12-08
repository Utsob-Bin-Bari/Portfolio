const { join } = require("path");

// Netlify caches node_modules between builds but not ~/.cache, so keep Chrome inside the project.
module.exports = { cacheDirectory: join(__dirname, "node_modules", ".cache", "puppeteer") };

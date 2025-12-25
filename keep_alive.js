const https = require("https"); // 一定要用 https 模組

function keepAlive() {
  setInterval(() => {
    https.get("https://b6441623-48c9-4945-8993-30bf0faad2be-00-1z28zjpasc3ye.pike.replit.dev/"); 
  }, 5 * 60 * 1000); // 每 5 分鐘 ping 一次
}

module.exports = keepAlive;

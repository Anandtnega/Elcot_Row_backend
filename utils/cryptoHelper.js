const crypto = require("crypto");

const algorithm = "aes-256-cbc";

// 🛠 Don't load env values at top-level
function getKey() {
  if (!process.env.AES_KEY) throw new Error("Missing AES_KEY in environment");
  return Buffer.from(process.env.AES_KEY, "utf8");
}

function getIv() {
  if (!process.env.AES_IV) throw new Error("Missing AES_IV in environment");
  return Buffer.from(process.env.AES_IV, "utf8");
}

function encryptData(data) {
  const key = getKey();
  const iv = getIv();

  const cipher = crypto.createCipheriv(algorithm, key, iv);
  let encrypted = cipher.update(JSON.stringify(data), "utf8", "hex");
  encrypted += cipher.final("hex");
  return encrypted;
}

function decryptData(encryptedText) {
  const key = getKey();
  const iv = getIv();

  const decipher = crypto.createDecipheriv(algorithm, key, iv);
  let decrypted = decipher.update(encryptedText, "hex", "utf8");
  decrypted += decipher.final("utf8");
  return JSON.parse(decrypted);
}

module.exports = { encryptData, decryptData };

//---------modulo emoji-------------
const emoji = require("node-emoji");
const randomEmoji = emoji.random();
console.log("Nice post! " + randomEmoji.emoji);

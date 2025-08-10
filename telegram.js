const axios = require('axios');

async function post(cfg) {
  const token = process.env.BOT_TOKEN || cfg.bot_token;
  const chatId = process.env.CHAT_ID || cfg.chat_id;
  const message = cfg.message || (`Check this: ${cfg.link}`);

  if (!token || !chatId) throw new Error('Missing BOT_TOKEN or CHAT_ID');

  const res = await axios.post(`https://api.telegram.org/bot${token}/sendMessage`, {
    chat_id: chatId,
    text: message,
    disable_web_page_preview: false
  });
  return res.data;
}

module.exports = { post };
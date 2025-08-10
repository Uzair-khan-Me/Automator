const axios = require('axios');

async function post(cfg) {
  const token = process.env.PINTEREST_TOKEN || cfg.pinterest_token;
  const board = process.env.BOARD_ID || cfg.board_id || cfg.board;
  if (!token || !board) throw new Error('Missing PINTEREST_TOKEN or BOARD_ID');

  const body = {
    board_id: board,
    title: cfg.title || 'Offer',
    link: cfg.link,
    media: [{ media_type: 'image', image_url: cfg.image_url }]
  };

  const res = await axios.post('https://api.pinterest.com/v5/pins', body, {
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
  });
  return res.data;
}

module.exports = { post };
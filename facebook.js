const axios = require('axios');

async function post(cfg) {
  const pageId = process.env.FB_PAGE_ID || cfg.fb_page_id;
  const token = process.env.FB_TOKEN || cfg.fb_token;
  const message = cfg.message || (`Check this: ${cfg.link}`);

  if (!pageId || !token) throw new Error('Missing FB_PAGE_ID or FB_TOKEN');

  const res = await axios.post(`https://graph.facebook.com/v18.0/${pageId}/feed`, null, {
    params: { message, access_token: token }
  });

  return res.data;
}

module.exports = { post };
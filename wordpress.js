const axios = require('axios');

async function post(cfg) {
  const url = process.env.WP_URL || cfg.wp_url;
  const user = process.env.WP_USER || cfg.wp_user;
  const pass = process.env.WP_APP_PASSWORD || cfg.wp_app_password;

  if (!url || !user || !pass) throw new Error('Missing WP_URL or WP_USER or WP_APP_PASSWORD');

  const auth = Buffer.from(`${user}:${pass}`).toString('base64');
  const post = {
    title: cfg.title || 'Quick Promo',
    content: cfg.message || (`Check this: ${cfg.link}`),
    status: 'publish'
  };

  const res = await axios.post(url, post, { headers: { Authorization: `Basic ${auth}` } });
  return res.data;
}

module.exports = { post };
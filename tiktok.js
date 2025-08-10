const axios = require('axios');

async function post(cfg) {
  const token = process.env.TIKTOK_TOKEN || cfg.tiktok_token;
  const caption = cfg.caption || (`Check this: ${cfg.link}`);

  if (!token) {
    throw new Error('Missing TIKTOK_TOKEN (or disable tiktok.enabled in config.json)');
  }

  // TikTok API for direct post-publishing requires app setup and specific scopes.
  // This is a placeholder showing how to call an endpoint if you have a working access token.
  // Update the endpoint and params according to your TikTok developer integration.
  const endpoint = process.env.TIKTOK_ENDPOINT || cfg.endpoint || 'https://open-api.tiktok.com/placeholder_endpoint_for_posting';

  const res = await axios.post(endpoint, { caption }, {
    headers: { Authorization: `Bearer ${token}` }
  });

  return res.data;
}

module.exports = { post };
const axios = require('axios');

async function shorten(cfg) {
  const apiUrl = process.env.YOURLS_URL || cfg.api_url;
  const signature = process.env.YOURLS_SIG || cfg.signature;
  const longUrl = cfg.link;

  if (!apiUrl || !signature) throw new Error('Missing YOURLS_URL or YOURLS_SIG');

  const res = await axios.get(apiUrl, { params: { signature, action: 'shorturl', format: 'json', url: longUrl } });
  if (res.data && res.data.shorturl) return res.data.shorturl;
  throw new Error('YOURLS failed: ' + JSON.stringify(res.data));
}

module.exports = { shorten };
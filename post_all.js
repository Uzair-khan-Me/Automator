const fs = require('fs');
const cfg = JSON.parse(fs.readFileSync('config.json'));

const telegram = require('./telegram');
const wordpress = require('./wordpress');
const pinterest = require('./pinterest');
const instagram = require('./instagram');
const facebook = require('./facebook');
const tiktok = require('./tiktok');
const yourls = require('./yourls');

async function run() {
  if (cfg.yourls && cfg.yourls.enabled) {
    try { const s = await yourls.shorten(cfg.yourls); console.log('YOURLS ->', s); } catch(e){ console.error('YOURLS ERR', e.message); }
  }

  if (cfg.telegram && cfg.telegram.enabled) {
    try { await telegram.post(cfg.telegram); } catch(e){ console.error('TELEGRAM ERR', e.message); }
  }

  if (cfg.wordpress && cfg.wordpress.enabled) {
    try { await wordpress.post(cfg.wordpress); } catch(e){ console.error('WORDPRESS ERR', e.message); }
  }

  if (cfg.pinterest && cfg.pinterest.enabled) {
    try { await pinterest.post(cfg.pinterest); } catch(e){ console.error('PINTEREST ERR', e.message); }
  }

  if (cfg.instagram && cfg.instagram.enabled) {
    try { await instagram.post(cfg.instagram); } catch(e){ console.error('INSTAGRAM ERR', e.message); }
  }

  if (cfg.facebook && cfg.facebook.enabled) {
    try { await facebook.post(cfg.facebook); } catch(e){ console.error('FACEBOOK ERR', e.message); }
  }

  if (cfg.tiktok && cfg.tiktok.enabled) {
    try { await tiktok.post(cfg.tiktok); } catch(e){ console.error('TIKTOK ERR', e.message); }
  }

  console.log('Done run.');
}

run();
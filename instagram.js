const axios = require('axios');

async function post(cfg) {
  const igUserId = process.env.IG_USER_ID || cfg.ig_user_id;
  const token = process.env.IG_TOKEN || cfg.ig_token;
  const imageUrl = cfg.image_url;
  const caption = cfg.caption || (`Check this: ${cfg.link}`);

  if (!igUserId || !token) throw new Error('Missing IG_USER_ID or IG_TOKEN');

  // 1) create media container
  const create = await axios.post(`https://graph.facebook.com/v18.0/${igUserId}/media`, null, {
    params: {
      image_url: imageUrl,
      caption: caption,
      access_token: token
    }
  });

  const creationId = create.data.id;
  if (!creationId) throw new Error('Failed to create IG media container');

  // 2) publish container
  const publish = await axios.post(`https://graph.facebook.com/v18.0/${igUserId}/media_publish`, null, {
    params: {
      creation_id: creationId,
      access_token: token
    }
  });

  return publish.data;
}

module.exports = { post };
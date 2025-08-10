AFFILIATE AUTOMATION - READY TO-DEPLOY (MVP)
==========================================

Quick: unzip, push to GitHub, set secrets, enable Actions. It posts your affiliate links to multiple platforms.

Files included:
- index.html (simple landing page)
- config.json (per-platform settings)
- post_all.js (runs all enabled posts)
- telegram.js, wordpress.js, pinterest.js, instagram.js, facebook.js, tiktok.js, yourls.js
- package.json (dependencies)
- .github/workflows/post.yml (scheduler)
- lovable_prompt.txt (paste into Lovable to scaffold)
- README.md (this file)

1) Basic local test
- Install Node.js (v18+)
- unzip the package
- cd into folder
- run: npm ci
- set environment variables for the platform(s) you want to test (example below)
- run: node post_all.js
- check console for success/errors

Example (Linux/macOS):
  export BOT_TOKEN="your-telegram-bot-token"
  export CHAT_ID="your-chat-id"
  node post_all.js

2) How to use per-platform links (change each)
- Open config.json
- For each platform (telegram, wordpress, pinterest, instagram, facebook, tiktok, yourls) set:
  - enabled: true/false
  - link: your affiliate URL for that platform
  - message or caption: optional custom text
- Save and commit.

3) GitHub deploy (one-click)
- Create a new GitHub repo and push all files.
- On GitHub repo -> Settings -> Secrets -> Actions, add the required secrets (see list below).
- Enable Actions if prompted.
- The workflow runs daily and on manual dispatch.

Required secrets (create only those for the platforms you enable):
- BOT_TOKEN (Telegram bot token)
- CHAT_ID (Telegram chat id)
- WP_URL (WordPress posts API endpoint)
- WP_USER (WordPress username)
- WP_APP_PASSWORD (WordPress application password)
- PINTEREST_TOKEN (Pinterest access token)
- BOARD_ID (Pinterest board id)
- IG_USER_ID (Instagram business user id)
- IG_TOKEN (Instagram access token)
- FB_PAGE_ID (Facebook page id)
- FB_TOKEN (Facebook page access token)
- TIKTOK_TOKEN (TikTok API token)
- YOURLS_URL (YOURLS API endpoint)
- YOURLS_SIG (YOURLS signature token)

4) Quick platform setup notes (minimal)
- Telegram: use BotFather to create a bot. Add bot to channel/group and give admin rights. Find chat id via https://api.telegram.org/bot<token>/getUpdates or use @RawDataBot.
- WordPress: create an Application Password (Profile -> Application Passwords). Use full posts API URL (https://yourblog.com/wp-json/wp/v2/posts).
- Pinterest: create a developer app on developers.pinterest.com, get access token and board id.
- Instagram/Facebook: create a Facebook Developer app, connect Instagram Business account, get an access token and IG user id via the Graph API. Also create a Page access token for Facebook page posting.
- TikTok: register a developer app and request appropriate scopes for posting. If posting via API is restricted, leave tiktok.enabled false.
- YOURLS: self-host YOURLS or use a compatible shortener and set YOURLS_URL and YOURLS_SIG.

5) Safety and rules (read this)
- Do not spam. Posting identical content across groups without permission will get accounts banned and will kill long-term revenue.
- Respect platform rate limits and posting rules.
- Use unique captions, rotate messaging, and add human approval for sensitive channels.
- This tool is provided as-is. You are responsible for account compliance.

6) Lovable import
- Paste lovable_prompt.txt into Lovable to scaffold a serverless project. Use config.json as the project configuration file in Lovable.

7) Editing links after deploy
- Edit config.json in repo and push changes. Workflow will use new values on next run.

8) Troubleshooting
- Check Actions logs on GitHub for error messages.
- Run scripts locally to isolate errors before deploying.
- If an API requires different parameters, update the corresponding .js file.

9) Want me to do the setup for you?
- I can craft the exact values to paste into GitHub Secrets and the Lovable prompt. Tell me which platforms you will enable and I will output the exact secrets names and sample values.

End.

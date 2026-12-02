# CypherSpartan Live

Static GitHub Pages streaming hub for Twitch and YouTube.

## Repository setup

1. Create a **public** GitHub repository named `stream` under `cypherspartan`.
2. Upload all files in this folder to the repository root.
3. In **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. In **Settings → Pages → Custom domain**, enter `stream.cypherspartan.net`.
5. In Porkbun DNS, add:
   - Type: `CNAME`
   - Host: `stream`
   - Answer: `cypherspartan.github.io`
   - TTL: `600`
6. After GitHub reports DNS check successful, enable **Enforce HTTPS**.

## Channels

- Twitch: `cypherspartan`
- YouTube: `@CypherSpartan`

Twitch embed uses the current hostname automatically as its required `parent` parameter.

YouTube live playback is activated when `status.json` contains a current `videoId`. Until then, the YouTube button opens the channel's Live page. To use a persistent channel live embed instead, set `youtubeChannelId` in `config.js` to the channel's permanent `UC...` ID and update the player implementation accordingly.

## Live status feed

The page reads `status.json` every 30 seconds. Initial status is OFFLINE because no status automation has been connected yet. Example structure:

```json
{
  "updatedAt": "2026-12-02T12:00:00Z",
  "twitch": { "live": true, "title": "Live stream title" },
  "youtube": { "live": false, "title": "", "videoId": "" }
}
```

A later Streamer.bot integration can update this file through the GitHub Contents API. Do not put a GitHub token in `config.js` or any browser-side file. Tokens must stay in Streamer.bot / environment variables.

## Local preview

Open `index.html` in a browser for layout preview. Twitch playback requires HTTPS and the real hostname configured in Twitch's `parent` parameter, so test the player after GitHub Pages is live.

# Optional Social Publisher MCP Server

Optional stdio MCP server for exporting social-formatted MP4s, preparing `publish.json`, uploading drafts to YouTube Shorts / Instagram Reels / TikTok, and tracking metrics in `growth/ledger.json`.

## Setup

1. Copy `.env.example` to `.env` in the repository root and configure the platform credentials you want to use.
2. Register the server in your MCP client config using the path to this repository:

```json
{
  "mcpServers": {
    "islamic-motion-social": {
      "command": "node",
      "args": ["extras/social/mcp-social-publisher/server.mjs"],
      "cwd": "<path-to-your-clone>"
    }
  }
}
```

## Available Tools

- `export_social_video` — Re-encode 1080x1920 H.264/AAC (-16 LUFS, faststart) social MP4 and cover image.
- `prepare_publish_metadata` — Read or write `src/stories/<slug>/publish.json`.
- `publish_video` — Dry-run or upload to `youtube`, `instagram`, or `tiktok`.
- `growth_insights` — Read or update `growth/ledger.json`.

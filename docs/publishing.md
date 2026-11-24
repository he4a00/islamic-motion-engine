# Optional Social Publishing & Analytics (`extras/social/`)

The core engine requires zero external platform keys or social accounts. For creators who also want automated social-compliant re-encoding, draft uploading, and analytics tracking, optional utilities live in `extras/social/`.

## Setup

1. Copy `.env.example` to `.env` and fill in only the platforms you use (`YOUTUBE_*`, `IG_*`, `TIKTOK_*`, or `UPLOAD_POST_*` / `POSTIZ_*`).
2. When preparing a story with publishing metadata, pass `--with-publish` to `prepare:story` to scaffold `src/stories/<slug>/publish.json`.

## Commands

```bash
npm run social:export -- --id LuqmanWisdom                  # 1080x1920 H.264/AAC -16 LUFS faststart + cover
npm run social:publish -- --id LuqmanWisdom --dry-run       # Preview upload payload without uploading
npm run social:publish -- --id LuqmanWisdom --mode draft    # Upload draft/unlisted
npm run social:growth -- --summary                          # View growth/ledger.json analytics
npm run social:reels -- --id LuqmanWisdom                   # Split long MP4 into 45-90s reels
```

See [extras/social/mcp-social-publisher/README.md](../extras/social/mcp-social-publisher/README.md) for optional MCP server setup.

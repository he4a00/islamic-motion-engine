# Islamic Motion Engine MCP Server

Stdio JSON-RPC 2.0 MCP server exposing the core engine workflow without any social platform credentials:

- `list_styles` — List all 8 visual styles, 5 puppet styles, 3 video formats, and 8 biomes.
- `list_assets` — Search registered scene sets and props by keyword, asset type (`set` / `prop`), or biome.
- `scaffold_asset` — Generate a tokenized, deterministic (`mulberry32`), `useId()`-safe scene set or prop component importing primitives from `src/scenes/kit`, with optional registry update and dry-run preview.
- `compare_styles` — Render a single story frame across multiple visual styles in one bundle and assemble a side-by-side PNG contact sheet using FFmpeg `hstack`.
- `prepare_story` — Prepare Quran.com or local-audio story data + -16 LUFS MP3.
- `validate_story` — Validate schemas, audio, Uthmani text, scene/prop keys, and Scene Craft & Richness Linter rules (`strictCraft` optional).
- `render_stills` — Render verification stills with optional `style`, `puppetStyle`, and `format` overrides.
- `render_video` — Render final H.264 MP4 (`style`, `puppetStyle`, `format` supported) after explicit still review confirmation (`confirmRenderedStills: true`).

## Client Configuration

```json
{
  "mcpServers": {
    "islamic-motion-engine": {
      "command": "node",
      "args": ["mcp/engine/server.mjs"],
      "cwd": "<path-to-your-clone>"
    }
  }
}
```

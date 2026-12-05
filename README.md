# AI Chat Timestamps

A userscript that shows message timestamps on AI chat sites.

## Supported sites

| Site | Timestamp source |
|---|---|
| ChatGPT | Conversation request |
| Claude | Conversation history API, matched by message text |
| Gemini | Intercepted history data (one time per turn) |
| DeepSeek | IndexedDB, then history request |
| Grok | `load-responses` request |
| Mistral Le Chat | Captured history, else the page's own text (no seconds) |
| AMBOSS Chat | The page's `<time datetime>` |

## Install

1. Install a userscript manager such as Tampermonkey or Violentmonkey.
2. Open [the raw script](https://raw.githubusercontent.com/salmanuc/ai-chat-timestamps/main/ai-chat-timestamps.user.js) and confirm the install.
3. Reload the chat site.

## Settings

Edit the top of the script:

- `GLOBAL_CONFIG`: settings used by every site.
- `renderChatgpt`, `renderClaude`, ...: `false` disables the script on that site.
- `chatgptCustomConfig`, ...: `true` applies that site's custom block.
- In a custom block, `inherit` takes the value from `GLOBAL_CONFIG`.

Updates replace the file, including settings you edited.

## Privacy

The script runs in your logged-in session. It reads or requests conversation data from the chat site you are on. On ChatGPT it reads your access token to request conversation history from ChatGPT. The code sends no data to a server of its own. The `@icon` image is hosted by a third party.

Some sites' terms may restrict userscripts. Use at your own risk.

## Known limits

- Sites change their page markup often, which can break timestamps.
- The combined script has been checked on mock pages, not verified on every live site.
- Claude matching is by text, so very similar messages may get the wrong time, and new messages may need a reload.
- Grok has no `promptOutsideBox` effect.

## Disclaimer and Attribution

This project combines code from multiple sources, with modifications and additional integrations.

### Third-party sources

The following projects and scripts were used as references or sources for portions of the code:

- [Hangzhi/chatgpt-timestamp-extension](https://github.com/Hangzhi/chatgpt-timestamp-extension) — ChatGPT timestamp implementation. Copyright © 2025 Hangzhi. MIT License.
- [KUDsCo/timestamp-injector-for-gemini](https://github.com/KUDsCo/timestamp-injector-for-gemini) — Gemini timestamp implementation. Copyright © 2026 kuds. MIT License.
- [ScriptCat Script 8288](https://scriptcat.org/en/script-show-page/8288) — DeepSeek timestamp implementation. Published under MIT License.

### AI-assisted development

The remaining site integrations and functionality were developed with assistance from ChatGPT and Claude. This included code generation, browser-console experimentation, debugging, modifications, and integration.

### Licensing and ownership

The original authors retain copyright over their respective contributions. This repository does not claim exclusive authorship of third-party code.

The MIT license included in this repository applies to original contributions that can legitimately be licensed by this project. Third-party contributions remain subject to their respective licenses and copyright notices.

If you recognize your work here and believe it has not been appropriately attributed, please open an issue so it can be reviewed, credited, or removed.

This project is independently maintained and is not affiliated with or endorsed by the authors of the referenced projects or the supported AI platforms.

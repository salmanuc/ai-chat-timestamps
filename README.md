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

## Disclaimer

The code for the individual sites came from mixed sources. Some of it was taken from GitHub repositories (the exact ones are not remembered). Some was made using console code given by ChatGPT, with scripts written by Claude. These were then modified and combined into this script.

No claim is made that all of the code is original. If you recognise your work here, please open an issue so it can be credited or removed. The MIT license in this repository cannot grant rights over any third-party code that its author did not license that way.


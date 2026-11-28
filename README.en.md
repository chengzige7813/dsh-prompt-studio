# dsh-prompt-studio

Two buttons for the DeepSeek Harness input box: **✨ rewrite your prompt in place**, **a lightbulb to insert templates** — plus smoother voice input.

- The draft is half a sentence and the model still has to ask back → hit ✨ to rewrite it into a clear, executable prompt. Changed your mind? Undo.
- You paste the same task frame every day → open the lightbulb panel, or type `/prompt` and pick one. The whole template lands in the draft.
- Speaking beats typing → pause and recording stops; the transcript goes into the draft with filler words cleaned up.

![Voice input and the two buttons](docs/images/voice-input.png)

## Install

Requires DeepSeek Harness **0.2.1-rc.1 or newer**.

From this repository (pin a tag for reproducibility):

```sh
dsh plugin --profile web add github:chengzige7813/dsh-prompt-studio#v1.0.0
```

Or from a locally packed tgz:

```sh
npm pack                                  # produces dsh-prompt-studio-1.0.0.tgz
dsh plugin --profile web add <absolute path to the tgz>
```

Restart DSH afterwards: two icons appear to the right of the input box (lightbulb and ✨) when the install succeeded.

On the desktop app, install the same tgz through the app's own plugin entry — the desktop profile is managed exclusively by the application, so the `dsh plugin` CLI cannot add it. Restart the app afterwards.

Uninstall:

```sh
dsh plugin --profile web remove dsh-prompt-studio
```

## What it does

### ✨ Rewrite the prompt

Click ✨ next to the input box and the current draft is replaced as a whole. While it works the button reads Cancel; when it is done it reads Undo — no need to keep a copy of the original.

- **Five modes**: Basic / Light / Standard / Expert / One-shot publish. Standard for everyday use, Light when speed matters, One-shot publish when you need a specification.
- **Model chain**: try several models in order; a failing model falls through to the next. Reorder, add and remove them in settings, and test connectivity inline.
- **Memory switch** (off by default): consecutive optimizations accumulate context, cleared as soon as you send a message.

### Lightbulb / `/prompt` for templates

- Click the lightbulb: browse every template by label, insert one into the draft.
- Type `/prompt`: candidates appear in the input box; keep typing a template name to filter. Each candidate shows its name, labels and the opening of the body.

Templates come in built-in and custom flavours. Each mode can point at its own default or incremental template; custom templates are capped at 10 per mode.

### Voice input

Recognition is provided by the official DeepSeek Harness voice feature; the plugin only adds four things on top:

- **Stop on silence**: adjustable 1–5 s (2 s by default), or turn it off entirely. Works for both the official microphone button and the plugin hotkey.
- **Filler cleanup**: local rules drop interjections, repeats and dragged-out syllables — nothing is rewritten or added.
- **Voice correction**: word-level fixes after recognition, on the voice path only, never on text you typed (off by default).
- **Auto-enhance**: run one ✨ rewrite as soon as the transcript lands in the draft (off by default).

## Settings

Settings → **Prompt** → three tabs, and **changes save immediately**:

| Tab | What is in it |
|---|---|
| Templates | Built-in template list, add/edit/delete custom templates, per-mode default or incremental template |
| Enhancement | Mode, template, memory switch, context budget, timeout / reply length / output cap |
| Models & Voice | Model chain with connectivity tests; voice hotkey, silence duration, filler cleanup, voice correction, auto-enhance |

![The three settings tabs](docs/images/settings-tabs.png)

UI text follows the DSH language setting (Chinese / English).

## License and credits

- Released under [Apache-2.0](LICENSE).
- Template management is derived from [dsh-prompt](https://github.com/FeatherHunter/dsh-prompt) (MIT); upstream attribution and the full licence text are in [NOTICE](NOTICE), shipped with the package.
- Changes are recorded in [CHANGELOG](CHANGELOG.md).

> Privacy: the plugin records and reports nothing, recordings are not written to disk, and rewrite results come from the external model you configured — check them before sending.
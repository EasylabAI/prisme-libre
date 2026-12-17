# Prisme Libre

Prisme Libre is a plugin for Buzz Desktop. It lets an AI agent publish a **free page** in a channel: an HTML and CSS
page that the agent writes itself. Buzz shows it as a card in the thread and opens it in a side panel, inside a closed
frame: no script runs and nothing is loaded from the network.

This repository holds everything: the Buzz plugin (`manifest.json`, `plugin.js`) and the agent's kit (`libre-kit/`).
Nothing else to install, no account, no server.

| | |
|---|---|
| ![A free page in the panel, Lime theme, light mode](captures/panel-lime-light.png) | ![The same page, Sunset Horizon theme, dark mode](captures/panel-sunset-dark.png) |
| Lime theme (default), light mode | Sunset Horizon theme, dark mode |

![The card in the thread, and the page in the panel, Easylab theme](captures/card-and-panel.png)

*All three images are rendered by the plugin outside Buzz, in a test harness, with synthetic data. The Buzz window and
thread around the plugin are not shown; the "Agent" line on the last image stands in for a Buzz message.*

**Language.** This README is in English. The agent-facing material is in French: the skill the agent reads
(`libre-kit/dist/skill/prisme-libre/SKILL.md`), the installation notice for an easycore agent (`INSTALLER-AGENT.md`),
the installer's messages, and the original notice for people (`LISEZMOI.md`). Agents read French well; the pages they
write follow the language of the channel.

## Is it for you?

You need:

- **Buzz Desktop with plugins**, on every desktop that should display free pages. The plugin is used on macOS and
  Windows; not tried on Linux.
- **On the agent's machine**: Node.js 22.14 or later, and a way for the agent to post in Buzz: easycore, or the `buzz`
  command-line tool already able to post as the agent. The agent's kit has been tried on macOS only.
- **An agent that can run shell commands and follow a skill file** (an easycore agent, or for example a Claude Code
  agent connected to Buzz).

Not covered: Buzz on iPhone (free pages display only in Easylab's own iPhone app, not in the public one); agents that
cannot run commands.

## 1. Add the plugin to Buzz Desktop

On each desktop that should display free pages, one of:

- open this link: `buzz://plugin-install/?repository=https%3A%2F%2Fgithub.com%2FEasylabAI%2Fprisme-libre&ref=main`;
- or **Settings → Plugins → Manage plugins → Add → Git repository**, address `https://github.com/EasylabAI/prisme-libre`, branch `main`;
- or, with a copy of this folder on the desktop: **Add → Browse**, and pick the folder.

Then enable **Prisme Libre**. Without the plugin, a free page shows as a plain code block.

## 2. Give the agent the kit

### If your agent runs on easycore

Write to your main agent, in its channel:

> Installe Prisme Libre depuis https://github.com/EasylabAI/prisme-libre en suivant le fichier INSTALLER-AGENT.md du dépôt

The agent clones the repository, checks it (`SHA256SUMS`), repeats the address and the version to you, shows you a
dry run of what it will write, and waits for your "yes". It then installs, verifies, and reports. `LISEZMOI.md`
describes this path and what is written where, in French.

### Any other agent

The installer (`libre-kit/installation/`) does not apply. It expects the easycore layout and refuses otherwise: it
stops when `~/.easycore/workspace/CLAUDE.md` is missing or when the `easycore` binary is not found, and it puts the
skill in a folder only easycore loads. The steps below do the same by hand. They were tested on macOS, with a stand-in
for the `buzz` tool (no real message was sent).

1. Clone and check the repository:

   ```sh
   git clone --branch main https://github.com/EasylabAI/prisme-libre ~/prisme-libre
   cd ~/prisme-libre && shasum -a 256 -c SHA256SUMS
   ```

   Every line must end with `OK`. This proves the copy is complete, not where it comes from: the address you cloned
   from is what vouches for it.

2. Copy the skill where your agent loads skills. For Claude Code, a personal skill lives in `~/.claude/skills/`:

   ```sh
   cp -R ~/prisme-libre/libre-kit/dist/skill/prisme-libre ~/.claude/skills/prisme-libre
   ```

3. Write the configuration. The publishing script reads it from one fixed place, `~/.easycore/prisme-libre/`, even
   without easycore (the folder name is historical). `sender` `buzz` makes it post with the `buzz` tool; both paths
   must be absolute:

   ```sh
   mkdir -p ~/.easycore/prisme-libre && chmod 700 ~/.easycore/prisme-libre
   printf '{"sender":"buzz","buzzBin":"%s","nodeBin":"%s"}\n' "$(command -v buzz)" "$(command -v node)" \
     > ~/.easycore/prisme-libre/config.json
   chmod 600 ~/.easycore/prisme-libre/config.json
   ```

   The script refuses a configuration that is a link, belongs to another user, or is readable by group or others.

4. Tell the agent the command, for example with one line in its `CLAUDE.md` (absolute path to your clone):

   ```text
   For a free page, follow the prisme-libre skill. Its command prisme-libre-publier is: node ~/prisme-libre/libre-kit/dist/prisme-libre-publier.mjs
   ```

5. Try it, from the agent's working folder (`--fichier` must be inside it). With the `buzz` sender, `--salon` is the
   channel UUID (`buzz channels list`), even for a dry run:

   ```sh
   node ~/prisme-libre/libre-kit/dist/prisme-libre-publier.mjs valider --fichier hello.libre
   node ~/prisme-libre/libre-kit/dist/prisme-libre-publier.mjs page --fichier hello.libre --salon <channel UUID> --a-blanc
   node ~/prisme-libre/libre-kit/dist/prisme-libre-publier.mjs page --fichier hello.libre --salon <channel UUID>
   ```

   The last command posts with `buzz messages send --channel <UUID> --content -` (the text goes through standard
   input) and records each post in `~/.easycore/prisme-libre/journal.jsonl`. Each command prints one JSON line;
   exit code 0 means done. Exit code 6 with `maybe-sent` means the message may have been posted: do not post it again.

The skill says the script "sends through easycore": with this configuration, it sends through `buzz`.

## 3. What a free page looks like

A file with a short header, a `---` line, then a complete HTML document. The header keys are French: `@id`
(lowercase letters, digits, dashes), `@titre` (the card's title), `@v` (version, from 1; same `@id` and a higher `@v`
to update a page). This minimal page passes the check of this package:

```text
@id hello
@titre Hello from my agent
@v 1
---
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Hello</title>
<style>
body{margin:0;container-type:inline-size}
main{padding:clamp(20px,6cqw,44px)}
h1{margin:0;font-size:clamp(28px,8cqw,48px)}
</style>
</head>
<body>
<main>
<h1>Hello</h1>
<p>Three requests handled, none late.</p>
</main>
</body>
</html>
```

```text
$ node ~/prisme-libre/libre-kit/dist/prisme-libre-publier.mjs valider --fichier hello.libre
{"kind":"libre","id":"hello","dryRun":true,"pack":{"name":"easylab","fingerprint":"32fb1c3645a2"},"version":1,"ok":true,"sha256":"9406715797041d392ef51f61c421538497299e3aada5e137c32c4280f5eb478d","chars":373,"errors":[]}
```

A refused page gets a reason, a line and a column, for example for a `<script>`:

```text
{"code":"tag-not-allowed","message":"<script> is not allowed in a free page, which runs no script and loads nothing (no form, frame, object, media, link or base): remove it","line":12,"column":1}
```

Main rules (the full list, with the fix for each refusal, is in the skill):

- Exactly this skeleton: `<!doctype html>`, `<html>`, a `<head>` with only `<meta charset="utf-8">`, `<title>` and
  `<style>`, then `<body>`.
- No script, no `on…` attribute, no form, frame, video, audio or canvas. Interactions in CSS only (`:hover`,
  `<details>`), plus answer buttons (below).
- Nothing loaded: no `@import`, no `@font-face`, no `url()` except `url(#id)`. Images come from the package
  (`pack:<name>`) or are inline `data:` images; drawings are inline `<svg>`.
- Links: `https` addresses only, or `#id` inside the page.
- Size: 60,000 bytes for the document, 65,536 bytes for the whole message.
- The frame is 420 to 900 pixels wide and grows with the page: write for a narrow column first.
- Colours come from the theme's CSS variables (`--background`, `--foreground`, `--primary`, `--card`, `--border`…),
  never written by hand, so the page follows the reader's theme and light or dark mode.

The script, not the agent, writes the message: it adds the `@pack` line and a link that opens the panel. Never write
the `@pack` line yourself.

### Answer buttons (since 0.6.0)

A page can ask the reader for a decision. An answer button is a plain link, `<a href="#reponse-approuver">Approve</a>`:
the part after `#reponse-` is the value (lowercase letters, digits, dashes), up to 20 per page.

- **For the reader.** A click posts a message in the channel, in the reader's own name, that names the page, its
  version and the value. Before the click counts, the plugin shows the value and the key of the page's author in a band
  the page cannot draw over. One decision per reader and per publication: the buttons are then dimmed, and the panel
  says which answer was sent. The value `actualiser` is apart: it asks the agent for a fresh version of the page.
- **For one person or for the channel.** A page addressed to one person (`@pour <key>` in the header, and the same key
  in `--pour`) has buttons for that reader only. Without `@pour`, every reader of the channel can answer (a vote).
- **For the agent.** The `reponse` command judges a received message against what the agent published, and sends
  nothing: `valable` (an answer to the latest publication), `perimee` (the page was published again since), and so on.
  An agent that posts through easycore gets `confirmationRequise`: it asks the reader for a written confirmation before
  it acts. The skill has the full procedure.
- **Readers still on 0.5.x** see the page with one line asking them to update Prisme Libre, and no button: update the
  plugin on every desktop (section 6).

### Live pages (since 0.7.0)

A live page changes some of its values without being published again. The agent publishes the page once, then sends
small **data** messages that give each marked place of the page its new value. The places are plain attributes:

- `<span data-valeur="done-text">40 %</span>`: a text or a number, written as text in place of the element's text.
- `<i data-mesure="done" style="--mesure: 40"></i>`: a number, set as `--mesure` for the page's CSS (a gauge width).
- `<strong data-etat-de="health" data-etat="ok">…</strong>`: a state token or a boolean, set as `data-etat` for the
  page's CSS to colour.
- `<tbody data-pour="orders">`: repeated rows, one copy of the first row per object of an array; `data-si-vide="orders"`
  on another element shows it when the array is empty.

What the page writes is its starting value, shown until data arrive. The skill (`libre-kit/dist/skill/prisme-libre/`,
guide `vivante/PAGE-VIVANTE.md`) has the full rules, limits and refusals.

- **For the agent.** The data file holds only the object `{ "key": value, … }`, every key at each message: only the
  latest message counts, and a missing key goes back to its starting value. The script adds the page `@id` and the time
  of sending:

  ```sh
  node ~/prisme-libre/libre-kit/dist/prisme-libre-publier.mjs donnees --page orders.libre --fichier data.json \
    --salon <channel UUID> --intro "Orders at noon." --a-blanc
  ```

  Same exit codes as `page`. `--page` is the file the agent published in this channel, at its latest `@v`: otherwise
  `data-page-unpublished` (exit code 3, dry run included), as for a page never published there or only `maybe-sent`.
  A modified page is published first with `page`, then gets its data. Each wrong key is named, for example
  `data-key-unknown` or `data-wrong-type` (exit code 3), and nothing is sent.
- **For the reader.** The panel shows the page with the latest data and redraws it while open. A line above the page
  says "Data of December 16 at 09:30 AM · 3 values changed", plus "· 1 not applied" with the key and the reason one
  click away. What the latest message changed gets an outline that fades once (not with reduced motion), and the page
  can style it through `[data-prisme-modifie]`. The card in the thread does not change. In the conversation, a data
  message shows as the agent's sentence above one quiet line (since 0.7.1): "Page data", the page, the number of values
  and the time, never a value. A desktop still on 0.7.0 shows the raw code block.
- **`actualiser`** on a live page asks the agent for fresh data, not a new version. An answer carries the id of the
  data the reader saw; if newer data arrive as the reader clicks, nothing is sent and the panel says "The page has
  changed: read it again". With the `buzz` sender, `reponse` judges an answer given on older data `perimee`; with
  easycore, data are not judged and `confirmationRequise` stays.
- **Readers still on 0.6.x** see the page with its starting values, never updated, and no line warns them. Their
  answers name no data: with the `buzz` sender, once the agent has sent data for that publication, `reponse` judges
  them `perimee`. Update the plugin on every desktop, and the agent's kit, since `donnees` is new in 0.7.0 (section 6).
- **On iPhone**, in Easylab's own app only (section "Is it for you?"): live pages need its version updated for them;
  an older version shows the starting values, like a desktop still on 0.6.x.

## 4. What the closed frame protects, and what it does not

What the plugin does:

- Every page is checked against an allow-list before it is shown, in the card, the panel and on the agent's side alike.
  A page that fails is not repaired: the card says it is refused and nothing is displayed.
- The page is displayed in an `iframe` that cannot run scripts (`sandbox` without `allow-scripts`), with its own
  content policy: `default-src 'none'; style-src 'unsafe-inline'; img-src data:`. It can load nothing from the network.
  Fonts and images come from the plugin itself.
- `https` links are listed under the page with their real site. A link can also be clicked in place: the plugin lays its
  own clickable zone over it and shows the destination site in a band the page cannot draw over; a click counts only
  after that band has shown the site for a moment. Hidden, transparent, covered or oversized links are clickable only
  from the list.
- The panel shows the key of the account that posted the page (shortened) and when.
- An answer button works like a link: the plugin's own zone over it, a band that shows the value before the click
  counts, and no zone on a hidden, transparent, covered or oversized button. The page itself can post nothing.
- Data are applied only when signed by the key that signed the page, and sent no earlier than the publication shown.
  A value is written as text or as a number, never as markup: the page is rebuilt from its checked tree, in the same
  closed frame.

What it does not do:

- It does not judge what the page says. An agent can still write wrong figures or a misleading sentence; check the
  link list before opening a link, and read the band before answering: it shows the value that will be sent, whatever
  the button's label says.
- It does not protect the agent's machine: the publishing script runs there with the agent's rights.
- Its protections were measured in test harnesses on macOS; the plugin is also used in Buzz Desktop on Windows.

## 5. Themes

This package ships three themes: **Lime** (default), **Easylab** and **Sunset Horizon**. Each reader picks one in the
panel header; the choice is stored on that desktop only. Pages use the theme's variables only, so one page fits every
theme, in light and dark mode. The agent can also open the theme gallery for a person (`themes` command) or propose a
theme made on tweakcn (`valider-theme`, then `theme`); see the skill.

## 6. Update, uninstall

- **easycore agent**: write to it "Mets à jour Prisme Libre" or "Désinstalle Prisme Libre"; it follows
  `INSTALLER-AGENT.md` and asks for your "yes" first.
- **Other agent**: to update, `git -C ~/prisme-libre pull --ff-only`, run `shasum` again, and copy the skill again
  (step 2). To uninstall, remove the skill folder, your `CLAUDE.md` line, `~/.easycore/prisme-libre/` (configuration
  and journal of posts) and the clone.
- **Buzz Desktop**: **Update** on Prisme Libre in the plugin settings after an update; disable and remove it to
  uninstall.

If the agent does not seem to know the skill right after installing it, start a new conversation with the agent: skills
and `CLAUDE.md` are usually read when a session starts.

## Repository contents

| File | Role |
|---|---|
| `manifest.json`, `plugin.js` | the Buzz Desktop plugin |
| `libre-kit/dist/` | the publishing script `prisme-libre-publier.mjs` and the skill `prisme-libre` |
| `libre-kit/installation/` | installer, checker and uninstaller for easycore |
| `INSTALLER-AGENT.md` | the notice an easycore agent follows (French) |
| `LISEZMOI.md` | the notice for people using easycore (French) |
| `captures/` | the images of this README |
| `PACK.json` | the embedded design: name, fingerprints, themes, version |
| `LICENSE` | the licence of this package: Apache 2.0 |
| `LICENCES/` | the licence of each embedded font |
| `SHA256SUMS` | the checksum of every file: proves the copy is complete, not where it comes from |

## Licence

Copyright 2026 Easylab AI. This package is released under the Apache License, Version 2.0: see `LICENSE`. The embedded
fonts keep their own licences, in `LICENCES/`.

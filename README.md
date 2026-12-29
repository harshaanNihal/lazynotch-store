# lazyNotch store

Themes and small plugins for [lazyNotch](https://github.com/harshaanNihal/lazynotch), the agent panel in the MacBook notch.

In the app: **Settings › Appearance › Theme › Browse**. In a terminal:

```sh
lazynotch theme search
lazynotch theme add fern
lazynotch theme use fern
```

Plugins are in **Settings › Extensions › Plugins › Browse**, or:

```sh
lazynotch plugin search
lazynotch plugin add weather
```

The `lazynotch` command is installed from **Settings › General**.

## Send a theme

A theme is a folder with one `theme.json`. It holds colours and names parts lazyNotch already has; it can't hold code.

```sh
lazynotch theme new my-theme      # writes my-theme/theme.json
lazynotch theme add ./my-theme    # try it
lazynotch theme use my-theme
lazynotch theme check my-theme    # the same checks this repo runs
```

Then copy the folder into `themes/` and open a pull request. Leave `index.json` alone: it is written after the merge.

The checks:

- Text reaches 4.5:1 on its background.
- Amber is left alone. It always means an agent needs you.
- `theme.json` is 64 KB at most, a picture 2 MB, a font 1 MB.
- Every file is used by `theme.json`. A `README.md` is fine too.
- `author` and `licence` are filled in, and you may share every file under that licence. A font needs its licence text beside it, as a `.txt` file.
- A changed theme has a higher `version`.

A person reviews each pull request. Every field is described in [Build a theme](https://harshaannihal.github.io/lazynotch/docs/develop/theme.html).

## Send a plugin

A plugin is a folder with a `plugin.json` and a `main.js`. It runs in a locked process: no files, no programs, and only the websites it names.

```sh
lazynotch plugin new my-tool      # writes both files
lazynotch plugin check my-tool    # reads them and runs it once
lazynotch plugin add ./my-tool    # try it in the notch
```

Then copy the folder into `plugins/` and open a pull request. Leave `plugins.json` alone: it is written after the merge. Keep the code readable, since a person reads all of it, and give a changed plugin a higher `version`. Everything is described in [Build a plugin](https://harshaannihal.github.io/lazynotch/docs/develop/plugin.html).

## How it is kept safe

`index.json` and `plugins.json` list the SHA-256 fingerprint of every file. lazyNotch refuses a file that doesn't match. Only themes from this list can bring fonts. Before a plugin is added, and when an update wants more, lazyNotch shows what it may do and asks.

## Licence

Each theme and plugin names its own licence. Everything else here is under [GPL-3.0](LICENSE), like lazyNotch.

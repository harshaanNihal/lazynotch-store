# lazyNotch store

Themes for [lazyNotch](https://github.com/harshaanNihal/lazynotch), the agent panel in the MacBook notch.

In the app: **Settings › Appearance › Theme › Browse**. In a terminal:

```sh
lazynotch theme search
lazynotch theme add fern
lazynotch theme use fern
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

## How it is kept safe

`index.json` lists the SHA-256 fingerprint of every file. lazyNotch refuses a file that doesn't match. Only themes from this list can bring fonts.

## Licence

Each theme names its own licence in `theme.json`. Everything else here is under [GPL-3.0](LICENSE), like lazyNotch.

---
layout: "@/layouts/BlogPost"
title: "Reproducible Niri Wayland Desktop Setup on Ubuntu 26.04"
publishDate: 18 October 2026
description: "Moving to a dual-session Niri Wayland desktop with Waybar, DankMaterialShell, Fcitx 5 Bamboo, and a per-window mode watcher."
tags: ["linux", "wayland", "niri"]
---

After spending years on X11 setups, I put together [`tminhvu/desktop-niri`](https://github.com/tminhvu/desktop-niri) to make my Niri Wayland desktop reproducible from a fresh Ubuntu 26.04 install with a single `./setup.sh` script.

![Niri Wayland desktop wallpaper and visual style](/images/desktop-niri.png)

## Two Niri Sessions, One Shared Config

The setup installs two separate login sessions while sharing the same core Niri keybindings, layout, input, and display settings:

- **Niri** — Waybar (centered clock and audio glyphs), Swaybg, Fuzzel, Xfce Terminal, `lxpolkit`, and Fcitx 5 Bamboo.
- **Niri (DMS)** — DankMaterialShell with the same bindings, blue `#7fc8ff` accent family, shared `wall-2.png` wallpaper, and a compact bottom bar (16 px active and 12 px inactive workspace pills).

Running `./setup.sh` backs up any conflicting files under `~/.local/state/niri-dotfiles-backups/<timestamp>/`, and supports `--dry-run` and `--skip-packages` for testing or non-Ubuntu distros.

## Vietnamese Input, Keymaps, and Hardware Fixes

A few quality-of-life details are wired into the bootstrap so a fresh install feels right immediately:

- **Fcitx 5 Bamboo (Telex)** with `Alt+Z` switching, native Wayland input for GTK 3/4, Wayland-first Qt 6 fallback, and Fcitx compatibility for Qt 5, SDL, and XWayland.
- **Caps Lock as Escape** via Niri's `caps:escape` option.
- **Keyboard chatter filter**: a 40 ms per-key filter written with Python `evdev` for the SDINNO keyboard (`36ae:fe9c`), started automatically at boot.
- **Xfce Terminal** configured with a navy palette, `Iosevka Nerd Font Mono`, compact tabs, and a 120×30 default size.

## Remembering Window Opening Modes

One of the handiest pieces in the repo is a small Fuzzel-driven watcher for remembering whether a popup or dialog should float or open at full width:

- `Super+S` / `Super+F` — toggle floating or maximized column width for the current window.
- `Super+Shift+Alt+S` / `Super+Shift+Alt+F` — save a floating or full-width rule matched by exact title, wildcard title pattern (`*`, `?`), or app ID.

Title rules always require the exact app ID so a browser extension popup can be targeted without affecting normal browser windows, and **Show / copy window details** captures Niri's full window JSON to the clipboard via `wl-copy` before Fuzzel takes focus.

---
layout: "@/layouts/BlogPost"
title: "mellow.nvim: Tweaking a Low-Contrast Dark Colorscheme for Neovim & Terminals"
publishDate: 14 September 2025
description: "My personal fork of mellow.nvim — a soothing, low-contrast dark Lua colorscheme with lualine integration and matching Alacritty, Kitty, and WezTerm palettes."
tags: ["neovim", "lua", "dotfiles"]
---

Staring at high-contrast neon syntax highlighting for eight hours wears your eyes down quickly. [`tminhvu/mellow.nvim`](https://github.com/tminhvu/mellow.nvim) is my personal tweak of [`kvrohit/mellow.nvim`](https://github.com/kvrohit/mellow.nvim) — a muted, low-contrast dark theme built in Lua for Neovim with matching terminal palettes.

![Mellow.nvim dark colorscheme preview in Kitty terminal](https://user-images.githubusercontent.com/1040966/196249241-173a1636-b74f-4767-b27f-2b3ed02cea26.png)

## Use Case

- **Long coding sessions**: Keeps background and foreground contrast comfortable while still separating keywords, types, diagnostics, and comments cleanly.
- **Editor + terminal parity**: Ships matching color configs so Neovim, `lualine`, and the host terminal emulator share the exact same palette without jarring seams.

## Tech Stack & Layout

- **Core Lua theme**: `colors/mellow.vim` entrypoint loading `lua/mellow/{init,colors,config,utils}.lua` with Neovim Treesitter and terminal color support.
- **Statusline**: Built-in `lualine` theme under `lua/lualine/themes/mellow.lua`.
- **Terminal extras**: Ready-to-use palettes under `extras/` for **Alacritty** (`mellow.yaml`), **Kitty** (`mellow.conf`), and **WezTerm** (`mellow.toml`).
- **Formatting**: Consistent Lua formatting via `stylua.toml`.

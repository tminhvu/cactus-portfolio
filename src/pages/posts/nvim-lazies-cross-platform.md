---
layout: "@/layouts/BlogPost"
title: "A Cross-Platform Neovim Setup with Lazy.nvim, Neovide, and Alacritty"
publishDate: 26 December 2026
description: "How I structured nvim_lazies to keep my Neovim, Neovide, and terminal workflow consistent across both Linux and Windows."
tags: ["neovim", "lua", "dotfiles"]
---

Over time my Neovim configuration outgrew a single Linux-only setup. I wanted one repository — [`tminhvu/nvim_lazies`](https://github.com/tminhvu/nvim_lazies) — that installs cleanly on both Linux and Windows, keeps plugin management fast with `lazy.nvim`, and pairs Neovim with consistent terminal and GUI defaults.

## Structure and Plugin Layout

The config splits core editor behavior from plugin specs under `lua/config/`:

- Core modules: `settings.lua`, `keymaps.lua`, `diagnostics.lua`, `lsp-status.lua`, `statuscolumn.lua`, `statusline-winbar.lua`, and `neovide.lua`.
- Plugin specs under `lua/config/lazy/plugins/`: `mason.lua`, `cmp.lua`, `fzf.lua`, `gitsigns.lua`, `bufferline.lua`, `lualine.lua`, `nvimtree.lua`, `flutter.lua`, `minimap.lua`, and `colorschemes.lua`.

Keeping each plugin in its own file makes it straightforward to tweak or disable pieces without digging through a single giant init file.

## One-Command Cross-Platform Install

Instead of manually symlinking configs on every machine, the repo ships both `install.sh` (Linux) and `install.ps1` (Windows).

```powershell
git clone https://github.com/tminhvu/nvim_lazies "$env:LOCALAPPDATA\nvim"
powershell -ExecutionPolicy Bypass -File "$env:LOCALAPPDATA\nvim\install.ps1"
```

Re-running the installer after a `git pull` is safe: anything already in place is preserved, and differing Neovide, Alacritty, tmux, or Windows Terminal configs are backed up with a `.bak` suffix first. On Windows, `install.ps1` also checks for MSIX-redirected `AppData` environments and stops early so configs do not end up in a sandboxed copy.

## Neovide and Minimap

When I want a GUI, `neovide/config.toml` is deployed automatically and aliased to `n` in PowerShell, bash, zsh, or fish. Zoom shortcuts (`Ctrl+=`, `Ctrl+-`, `Ctrl+0`) live in `lua/config/neovide.lua`.

For quick navigation in larger files, [`neominimap.nvim`](https://github.com/Isrothy/neominimap.nvim) renders a 20-column braille-dot minimap split on the right with syntax colors, diagnostics, git hunks, and search hits (`<leader>mm` to toggle, `<leader>mf` to focus).

## Unified Terminal Tabs: Alacritty + tmux (and psmux)

To keep terminal navigation identical across OSes, I pair Alacritty (`Iosevka Nerd Font Mono 11 SemiBold`, Catppuccin Latte) with `tmux` on Linux and `psmux` on Windows:

| Shortcut | Action |
| --- | --- |
| `Ctrl+Shift+T` | Open a new tab in the current directory |
| `Ctrl+Shift+Q` | Close the current tab |
| `Alt+1` – `Alt+9` | Jump directly to tab 1–9 |
| `Ctrl+Shift+C` / `V` | Copy and paste without breaking `Ctrl+C` or `Ctrl+V` visual block mode |

Putting the tmux tab bar along the bottom avoids mouse-click row offsets in `psmux`, and closing the window cleanly closes its tabs with nothing lingering in the background.

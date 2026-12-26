---
layout: "@/layouts/BlogPost"
title: "My Custom Build of Suckless st: 13 Patches for Daily Use"
publishDate: 29 December 2022
description: "The exact set of suckless patches — ligatures, ring-buffer scrollback, undercurl, alpha, and moonfly colors — I use in my C build of st."
tags: ["linux", "c", "terminal"]
---

Suckless `st` is famously minimal out of the box: fast startup, tiny C codebase, and almost no features until you patch them in yourself. My personal build lives at [`tminhvu/st`](https://github.com/tminhvu/st), configured directly in `config.h` with Xlib headers and HarfBuzz (`hb.c` / `hb.h`).

## The Patch Stack

To make `st` comfortable for Neovim and day-to-day Linux use without sacrificing speed, I applied 13 patches:

- **Typography & rendering**: `st-ligatures-alpha` (HarfBuzz ligatures), `st-glyph-wide-support`, `st-undercurl` (for Neovim LSP diagnostics), and `st-bold-is-not-bright`.
- **Scrollback**: `st-scrollback-ringbuffer`, `st-scrollback-mouse`, `st-ligatures-alpha-scrollback-ringbuffer`, and `st-universcroll`.
- **Appearance & windowing**: `st-alpha`, `st-anygeometry`, `st-moonfly` (Moonfly palette), `st-hidecursor`, and `st-csi_22_23` (window title stack support).

## Why Patch `st` Yourself?

Even after moving to Wayland and trying newer terminals like Alacritty, maintaining a patched `st` build taught me a ton about how terminal emulators actually work under the hood — escape sequences, ring buffers, X11 font rendering, and how little C it really takes to draw fast text on screen.

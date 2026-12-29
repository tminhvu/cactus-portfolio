---
layout: "@/layouts/BlogPost"
title: "snake-lua: Single-File Arcade Snake in Lua and LÖVE2D"
publishDate: 20 December 2024
description: "A compact, zero-ceremony Snake game written in a single main.lua file with LÖVE2D and retro pixel typography."
tags: ["lua", "love2d", "gamedev"]
---

[`tminhvu/snake-lua`](https://github.com/tminhvu/snake-lua) is a stripped-down Snake game written in **Lua** with **LÖVE2D** — intentionally kept to a single `main.lua` file plus one pixel font (`orange_kid.ttf`) so the entire game loop, grid movement, food spawning, and collision logic can be read top-to-bottom in minutes.

![Snake game gameplay preview in Lua LÖVE2D](https://github.com/user-attachments/assets/acdba2e9-74fb-4ebd-8a9b-b21c2456f65c)

## Use Case

Sometimes the best weekend project is one with zero boilerplate: discrete grid-stepped movement, input buffering so fast directional taps don't cause accidental self-collisions, tail growth on food pickup, and instant restart.

## Tech Stack & Running Locally

- **Language**: Lua (`main.lua`, `.luarc.json` for LuaLS)
- **Framework**: LÖVE2D (`love`)
- **Typography**: `orange_kid.ttf` for crisp arcade score and game-over text

```sh
git clone https://github.com/tminhvu/snake-lua
cd snake-lua
love ./
```

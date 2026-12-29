---
layout: "@/layouts/BlogPost"
title: "flappy_bord: A Modular Flappy Bird Clone in Lua and LÖVE2D"
publishDate: 20 December 2024
description: "How flappy_bord structures a classic arcade game in Lua + LÖVE2D across separate bird, pipe-pair, scrolling ground, banner, and sound modules."
tags: ["lua", "love2d", "gamedev"]
---

[`tminhvu/flappy_bord`](https://github.com/tminhvu/flappy_bord) is a Flappy Bird clone built in **Lua** using **[LÖVE2D](https://love2d.org/)**, focused on keeping game feel tight while splitting each responsibility into small, readable Lua modules instead of cramming everything into `main.lua`.

![Flappy Bird clone gameplay preview in Lua LÖVE2D](https://github.com/user-attachments/assets/d796a578-7c95-4a7c-a362-3fcce4e6f7e6)

## Use Case & Structure

Classic arcade clones are one of the best ways to practice real-time game loops, delta-time physics, sprite animation, and collision boundaries without getting lost in a giant engine.

The project splits cleanly into focused modules:

- **`main.lua` & `conf.lua`**: Window configuration and the core `love.load` / `love.update(dt)` / `love.draw` state machine.
- **`bird.lua`**: Gravity integration, jump impulse, rotation angle, and bounding-box collision checks.
- **`pipes.lua` & `pipePair.lua`**: Procedural gap heights, horizontal scrolling, off-screen cleanup, and score-trigger tracking.
- **`base.lua`**: Seamless looping ground scrolling synced to pipe velocity.
- **`banners.lua` & `sound.lua`**: Title/game-over overlays and crisp sound effect playback.

## Tech Stack & Running Locally

- **Language**: Lua (with `.luarc.json` for LuaLS editor diagnostics)
- **Framework**: LÖVE2D (`love`)

```sh
git clone https://github.com/tminhvu/flappy_bord
cd flappy_bord
love ./
```

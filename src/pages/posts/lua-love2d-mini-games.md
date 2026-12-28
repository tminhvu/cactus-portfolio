---
layout: "@/layouts/BlogPost"
title: "Small 2D Games and Simulations in Lua with LÖVE2D"
publishDate: 20 December 2024
description: "Why Lua + LÖVE2D is my favorite sandbox for quick weekend projects — from Purple Rain and Monte Carlo Pi to Snake and Flappy Bird."
tags: ["lua", "love2d", "gamedev"]
---

Whenever I want a break from app plumbing and build tools, I reach for **Lua** and **[LÖVE2D](https://love2d.org/)**. There is no heavy editor to wait on — just drop a `main.lua` in a folder and run `love ./`.

Over time I've collected four small projects in this style on GitHub:

## 1. Visual Coding Challenges

- **[`tminhvu/purplerain-lua`](https://github.com/tminhvu/purplerain-lua)** — A LÖVE2D take on the classic Purple Rain coding challenge, pairing depth-scaled falling raindrops with ambient rain audio (`rain-07.wav`).
- **[`tminhvu/monte-carlo-pi-estimator`](https://github.com/tminhvu/monte-carlo-pi-estimator)** — Plots random points inside a unit square and its inscribed circle to watch the ratio converge toward π in real time.

## 2. Classic Arcade Clones

- **[`tminhvu/snake-lua`](https://github.com/tminhvu/snake-lua)** — A compact, single-file Snake implementation in `main.lua` with retro pixel typography (`orange_kid.ttf`).
- **[`tminhvu/flappy_bord`](https://github.com/tminhvu/flappy_bord)** — A more structured Flappy Bird clone split into dedicated Lua modules: `bird.lua`, `pipes.lua`, `pipePair.lua`, `base.lua`, `banners.lua`, and `sound.lua`.

![Flappy Bird clone gameplay preview in Lua LÖVE2D](https://github.com/user-attachments/assets/d796a578-7c95-4a7c-a362-3fcce4e6f7e6)

![Snake game gameplay preview in Lua LÖVE2D](https://github.com/user-attachments/assets/acdba2e9-74fb-4ebd-8a9b-b21c2456f65c)

## Why LÖVE2D Keeps Clicking

LÖVE2D's three-callback loop (`love.load`, `love.update(dt)`, `love.draw`) is small enough to hold completely in your head. Whether you want a 100-line math visualization or a multi-module arcade game with audio and scrolling parallax, you stay focused on logic and game feel instead of engine ceremony.

---
layout: "@/layouts/BlogPost"
title: "purplerain-lua: The Purple Rain Coding Challenge in LÖVE2D"
publishDate: 15 July 2023
description: "Implementing the classic Purple Rain particle simulation in Lua and LÖVE2D with depth-scaled parallax drops and ambient rain audio."
tags: ["lua", "love2d", "gamedev"]
---

[`tminhvu/purplerain-lua`](https://github.com/tminhvu/purplerain-lua) is a **Lua + LÖVE2D** take on the classic Purple Rain coding challenge — simulating hundreds of raindrops falling across layered Z-depths while looping an ambient rain audio track (`rain-07.wav`).

## Use Case & Simulation Mechanics

Each raindrop carries a virtual depth (`z`) value that drives every visual and physical parameter simultaneously:

- **Speed & gravity**: Closer drops fall faster and accelerate more sharply than distant drops.
- **Length & stroke weight**: Closer drops render longer and slightly thicker, creating a natural parallax rainstorm with only basic line primitives.
- **Audio ambience**: LÖVE2D's `love.audio` loops `rain-07.wav` alongside the particle loop.

## Tech Stack & Running Locally

- **Language**: Lua (`main.lua`)
- **Framework**: LÖVE2D (`love.graphics`, `love.audio`)

```sh
git clone https://github.com/tminhvu/purplerain-lua
cd purplerain-lua
love ./
```

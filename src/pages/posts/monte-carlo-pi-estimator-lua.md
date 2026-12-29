---
layout: "@/layouts/BlogPost"
title: "monte-carlo-pi-estimator: Estimating Pi Visually in Lua and LÖVE2D"
publishDate: 10 December 2022
description: "Watching the Monte Carlo method converge toward π in real time by plotting random darts inside a unit square and inscribed circle with LÖVE2D."
tags: ["lua", "love2d", "math"]
---

[`tminhvu/monte-carlo-pi-estimator`](https://github.com/tminhvu/monte-carlo-pi-estimator) turns a classic probability exercise into a live visual simulation in **Lua** and **LÖVE2D**.

## Use Case & Math Behind It

Given a unit square with an inscribed quarter-circle (or full circle), the ratio of the circle's area to the square's area is `π / 4`. By dropping thousands of uniformly random points `(x, y)` and counting how many fall inside `x² + y² <= r²`, the live estimate `4 × (inside / total)` visibly converges toward `3.14159…` frame by frame.

## Tech Stack & Running Locally

- **Language**: Lua (`main.lua`, `.luarc.json`)
- **Framework**: LÖVE2D (`love`) with `monospace.ttf` for stable tabular readout of sample counts and the live π estimate

```sh
git clone https://github.com/tminhvu/monte-carlo-pi-estimator
cd monte-carlo-pi-estimator
love ./
```

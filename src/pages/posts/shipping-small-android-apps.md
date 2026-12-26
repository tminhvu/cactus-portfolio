---
layout: "@/layouts/BlogPost"
title: "Shipping Small, No-Gimmick Utility Apps to Google Play"
publishDate: 17 October 2026
description: "Lessons from publishing Simple Pomodoro Timer (10K+ downloads), moneyTracker, and Price Cal on Google Play."
tags: ["android", "mobile", "indie"]
---

Most everyday utility apps on the Play Store end up buried under onboarding walls, subscriptions, and features nobody asked for. Over the past few years I've published three small, focused Android apps under my [Google Play developer account](https://play.google.com/store/apps/developer?id=tminhvu) with the opposite goal: open the app, do the one thing it's built for, and get out of the way.

## The Three Apps

- **[Simple Pomodoro Timer](https://play.google.com/store/apps/details?id=com.tminhvu.pomodoro)** *(10K+ downloads)* — A straightforward Pomodoro timer with no gimmicks: start a work block, take a break, repeat.
- **[moneyTracker - Expense Tracker](https://play.google.com/store/apps/details?id=com.tminhvu.moneytracker)** — Quick daily expense recording without complex accounting screens or mandatory cloud accounts.
- **[Price Cal - Shopping tracker](https://play.google.com/store/apps/details?id=com.tminhvu.pricecal)** — A cart calculator for keeping track of item prices and totals while shopping in-store.

## What Worked

1. **Solve an annoyance you actually hit yourself.** Every one of these started because I wanted a cleaner tool on my own phone.
2. **Keep the first screen actionable.** Opening a timer or expense tracker should land directly on the timer or entry flow — not a marketing carousel.
3. **Offline-first by default.** Storing state locally makes the apps instant on cold start and reliable in supermarkets or on spotty connections.
4. **Ship small and iterate.** Publishing a minimal v1 beats polishing an unreleased side project for six months.

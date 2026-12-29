---
layout: "@/layouts/BlogPost"
title: "Kanso: Visualizing Daily Spending as Towers and Cities"
publishDate: 29 December 2026
description: "A chat-first Android & iOS spending tracker built on tminhvu/base that spreads costs across the days they cover and draws each day as a tower."
tags: ["flutter", "android", "mobile", "indie"]
---

Most expense trackers dump monthly rent, a jacket you'll wear for a year, and this morning's coffee into the same flat transaction list. **Kanso** (*currently in Google Play review*) takes a different approach: you type a cost in a chat — like `"20k breakfast"` — and Kanso spreads each expense across the days it actually covers, drawing every day as a **tower** and the whole month as a **city**.

![Kanso feature graphic](/images/kanso/feature.png)

## A Day as a Tower, a Month as a City

- **Spread costs naturally**: Monthly rent of 2,000,000 becomes ~64,516/day; a 600,000 jacket used for a year becomes ~1,644/day.
- **Today view**: Draws today's tower with each cost stacked as a floor. The dashed room above the floors up to your daily limit shows what's left for today.
- **Month view**: Places every day's tower side by side as a city skyline, tracking your **reserve** — the unused room carried from closed days.
- **Fixed costs**: Separates **Spread** items (one-time purchases amortized over months) from **Recurring** bills (daily, weekly, monthly, or yearly).

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px; margin: 1.75em 0;">
  <img src="/images/kanso/today.png" alt="Kanso Today tower view" style="margin: 0;" />
  <img src="/images/kanso/chat.png" alt="Kanso chat cost entry" style="margin: 0;" />
  <img src="/images/kanso/month.png" alt="Kanso Month city skyline view" style="margin: 0;" />
</div>

## Built for Global, Offline-First Use

- **On-device chat parsing in 17 languages**: Vietnamese, English, Spanish, Indonesian, Brazilian Portuguese, French, German, Italian, Dutch, Polish, Turkish, Russian, Hindi, Korean, Japanese, Simplified Chinese, and Thai — including no-space parsing for Chinese, Japanese, and Thai.
- **15+ currencies + custom currencies**: Supports VND, USD, GBP, EUR, IDR, BRL, MXN, JPY, CNY, KRW, INR, RUB, TRY, THB, PLN, daily exchange-rate conversion, or defining your own currency code, symbol, and format.
- **Daily rhythm**: Includes a once-a-day **Day closed** recap, an optional on-device evening reminder, and an **Android home screen widget** showing today's tower and remaining room.

## Built on `tminhvu/base`

Under the hood, Kanso is the first full production app built on top of [`tminhvu/base`](/posts/flutter-base-app-template) — using its `BaseCubit` state layer, `get_it` DI, `auto_route`, Drift local SQLite database, `Result<T>`/`Failure` boundaries, and Android API 36 / 16 KB page-size release checks.

Kanso is currently **in review on Google Play** (`com.tminhvu.aiphotracking`) — once approved, the live Play Store link will appear right on the home page.

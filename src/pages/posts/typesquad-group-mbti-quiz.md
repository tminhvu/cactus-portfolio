---
layout: "@/layouts/BlogPost"
title: "TypeSquad: A Live Group MBTI Quiz with Next.js and Firestore"
publishDate: 28 December 2026
description: "How TypeSquad lets friend groups create a shared room, take an OEJTS 1.2 personality quiz together, and watch everyone's results sync live."
tags: ["nextjs", "firebase", "web"]
---

Taking a personality quiz alone is fun, but half the point is comparing results with your friend group in chat. **[TypeSquad](https://typesquad.vercel.app)** turns that into a shared session: create a room, drop the link into your group chat, and watch everyone's MBTI type appear in real time as they finish.

![TypeSquad live group MBTI quiz web app](/images/typesquad.png)

## How It Works

1. **Instant group rooms**: Pick a group name (like *Friday Squad*) and generate a shareable room link — no sign-up required.
2. **OEJTS 1.2 scoring**: Built on the Open Extended Jungian Type Scales (OEJTS 1.2) rather than an arbitrary questionnaire.
3. **Real-time group results**: Powered by **Firebase Firestore** live listeners, each member's card updates automatically as they submit.
4. **Rich result breakdowns**: Tapping any member's card opens a detailed view covering their role in the friend group, notable patterns, strengths, blind spots, four-letter breakdown (`E/I`, `N/S`, `F/T`, `P/J`), and cognitive function stack (`Dominant`, `Auxiliary`, `Tertiary`, `Inferior`).

## Stack and UX Details

- **Next.js** deployed on **Vercel** at [`typesquad.vercel.app`](https://typesquad.vercel.app).
- **Firebase Firestore** for low-latency room state and live result sync.
- **Bilingual interface**: Instant toggle between **Vietnamese (`VI`)** and **English (`EN`)**, plus light and dark mode support.
- **Interactive landing previews**: Visitors can tap sample member cards right on the home screen before creating a room to see what the final group results look like.

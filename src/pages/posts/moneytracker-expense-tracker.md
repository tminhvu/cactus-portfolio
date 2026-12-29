---
layout: "@/layouts/BlogPost"
title: "moneyTracker: Offline-First Daily Expense Tracking with Flutter & Stacked"
publishDate: 30 September 2025
description: "Inside moneyTracker on Google Play — an offline-first expense ledger built with Flutter, Stacked MVVM, Hive, optional Firebase sync, receipt photos, and CSV export."
tags: ["flutter", "dart", "android", "firebase"]
---

**[moneyTracker](https://play.google.com/store/apps/details?id=com.tminhvu.moneytracker)** was built for a simple daily habit: recording what you spent in under five seconds right after paying, without waiting on a spinner or fighting a full accounting suite.

## Use Case

- **Fast daily capture**: Open the app, enter an amount with locale-aware currency formatting, pick a category, and save locally immediately.
- **Receipt & item photos**: Attach photos from the gallery or camera and inspect them full-screen with zoom (`photo_view`) when reviewing past expenses.
- **Data ownership**: Export your ledger to **CSV** (`csv` + `lean_file_picker`) anytime, or optionally sign in with Google to back up via Cloud Firestore.
- **Personalization**: Choose from multiple currencies, languages, and color themes (`flex_color_scheme` + custom color picker).

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | Flutter / Dart 3 (`>=3.0.3`) |
| Architecture | **Stacked MVVM** (`stacked`, `stacked_services`, `stacked_themes`, `stacked_generator`) |
| Local Storage | **Hive** (`hive`, `hive_flutter`, `hive_generator`) for instant offline reads/writes |
| Optional Cloud & Auth | Firebase (`firebase_auth`, `google_sign_in`, `cloud_firestore`, `firebase_crashlytics`) |
| Formatting & Export | `intl`, `currency_formatter`, `currency_text_input_formatter`, `csv`, `path_provider`, `lean_file_picker` |
| Media & UI | `image_picker`, `photo_view`, `flex_color_scheme`, `google_nav_bar`, `animations`, `shimmer` |

Using **Hive** as the primary store keeps cold starts and daily entry instantaneous even with no signal, while Stacked's ViewModel/Service separation keeps business logic decoupled from Flutter widgets and testable with `mockito`.

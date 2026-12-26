---
layout: "@/layouts/BlogPost"
title: "Building Price Cal: A Neubrutalist Shopping Tracker in Flutter"
publishDate: 5 July 2025
description: "Inside the architecture of Price Cal — using flutter_bloc, Hive local storage, camera photos, and neubrutalism_ui to track shopping totals."
tags: ["flutter", "dart", "android"]
---

When grocery shopping, it's easy to lose track of how much is already in your basket before reaching checkout. I built [`tminhvu/pricecal`](https://github.com/tminhvu/pricecal) (also live on [Google Play](https://play.google.com/store/apps/details?id=com.tminhvu.pricecal)) in Flutter to make tallying items and snapping quick product photos fast and offline.

## Architecture and State Management

I kept the codebase cleanly layered under `lib/`:

- **State (`lib/blocs/item_list/`)**: `flutter_bloc` handles adding, updating, deleting, and clearing cart items cleanly through explicit `ItemListEvent` and `ItemListState` classes.
- **Data (`lib/data/`)**: `Hive` (`hive` + `hive_flutter` with `hive_generator` type adapters for `Item` and `Stat`) persists items and shopping statistics locally with zero backend setup.
- **UI (`lib/pages/`, `lib/widgets/`)**: Separate views for the home cart list, item detail, zoomed photo inspection (`photo_view`), and shopping stats (`stat_detail.dart`).

## UI Choices and Practical Details

Instead of a plain default Material look, the app uses `neubrutalism_ui` combined with `flutter_animate`, `pattern_background`, and `google_fonts` for crisp borders and high-contrast cards that are easy to read while walking around a store.

A few small packages do a lot of heavy lifting:

- `currency_text_input_formatter` and `intl` for painless price entry and locale-aware formatting.
- `camera`, `image_picker`, and `photo_view` so you can attach a quick picture of a price tag or item to any entry.
- `firebase_crashlytics` for catching real-world device crashes after release.

Building from source is just:

```sh
git clone https://github.com/tminhvu/pricecal
cd pricecal
flutter pub get
flutter build apk --release && flutter install
```

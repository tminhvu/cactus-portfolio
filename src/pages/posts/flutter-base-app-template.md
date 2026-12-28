---
layout: "@/layouts/BlogPost"
title: "Building a UI-Free Flutter App Foundation with Custom CLI Tooling"
publishDate: 28 December 2026
description: "Inside tminhvu/base — a production-ready, UI-free Android & iOS Flutter foundation with flavors, strict layering tests, an in-app fake backend, store compliance checks, and Dart CLI scripts."
tags: ["flutter", "dart", "architecture"]
---

Every new Flutter app starts with the same week of repetitive plumbing: dev/prod flavors, Android and iOS Firebase wiring, dependency injection, routing, networking, local storage, crash reporting, and store compliance checks. Copy-pasting from the previous app always drags old UI widgets and leftover identifiers along with it.

[`tminhvu/base`](https://github.com/tminhvu/base) is my answer to that: a **completely UI-free Flutter foundation** (Android + iOS, MIT-licensed, pinned to Flutter `3.50.x` / Dart `3.11+`) that handles everything beneath the widgets so a new app can boot straight into feature work.

![Flutter Base App CLI tooling and layered architecture overview](/images/flutter-base.svg)

## Project Layout

Keeping infrastructure cleanly separated from features makes the template easy to navigate and enforce automatically:

```text
lib/
├── app/              # AppConfig, get_it DI graph, auto_route router, BlocObserver
├── core/             # Result/Failure, Dio interceptors, Remote Config, connectivity, boot_timeline
├── data/             # Base models, Drift database, DioFactory, FakeBackend
└── features/         # Vertical slices (domain / data / presentation)
tool/
├── rename_app.dart   # Rebrand package, Android/iOS IDs, and Remote Config prefix
├── doctor.dart       # Audit leftover template placeholders and missing Firebase files
├── new_feature.dart  # Scaffold a full feature + fakes + DI + unit test
└── check_page_size.dart  # Verify 16 KB ELF alignment on built APKs
test/
├── unit/             # Pure logic + architecture/layering_test.dart
└── integration/      # Real local HTTP server, SQLite Drift engine, full DI boot
```

## Core Architecture

Every layer is deliberately opinionated so features share one predictable shape across projects:

| Concern | Choice |
| --- | --- |
| State | Cubit (`BaseCubit` / `BaseState`) |
| Dependency Injection | `get_it` (`lib/app/di/di.dart`) |
| Routing | `auto_route` |
| Error Handling | `Result<T>` + `Failure` — repositories never throw; `showFailure` maps each failure kind to localized text |
| Networking | `dio` + `retrofit` (`DioFactory`, `BaseRepository`) with an opt-in `AuthInterceptor` for refresh tokens |
| Storage | `shared_preferences`, `flutter_secure_storage`, and `drift` (SQLite) |
| Codegen & l10n | `build_runner` (`freezed`, `retrofit`, `drift`, `auto_route`, `flutter_gen`) + ARB files via `flutter gen-l10n` |
| Firebase & Push | Core, Crashlytics, Analytics, Remote Config, Messaging (FCM + `flutter_local_notifications`), Firestore, Auth |

## Sealed `Result<T>` Instead of Throwing

Repositories and data sources never throw uncaught exceptions across layer boundaries. Instead, every fallible call returns a Dart 3 `sealed class Result<T>` with `exhaustive_cases` and `no_default_cases` enabled in the analyzer so unhandled errors fail at compile time:

```dart
final result = await _repo.fetchProfile();
switch (result) {
  case Ok(:final value):
    emit(state.copyWith(isLoading: false, profile: value));
  case Err(:final failure):
    showFailure(failure);
}
```

## Machine-Enforced Layer Boundaries

Architecture rules written only in docs always drift. `test/unit/architecture/layering_test.dart` scans every hand-written Dart file under `lib/` and fails `flutter test` with the offending file and import if `domain/` pulls in Flutter, Dio, or Firebase:

```dart
/// Packages a `domain/` folder must not import: it is pure Dart.
const _notInDomain = [
  'package:flutter/',
  'package:flutter_',
  'package:dio/',
  'package:retrofit/',
  'package:firebase_',
  'package:cloud_firestore/',
  'dart:ui',
];
```

## Four Dart CLI Scripts That Save Hours

### 1. One-Command Project Rename (`tool/rename_app.dart`)

Cloning the template and rebranding it for a new app takes one command:

```sh
git clone https://github.com/tminhvu/base.git my_app && cd my_app
rm -rf .git && git init

dart run tool/rename_app.dart \
  --package my_app \
  --name "My App" \
  --android-id com.company.myapp \
  --ios-id com.company.myapp \
  --rc-prefix app123_
```

### 2. Template Audit (`tool/doctor.dart`)

`dart run tool/doctor.dart` checks what still belongs to the template: placeholder URLs, leftover Remote Config prefixes, debug signing configs, missing dev/prod `google-services.json` and `GoogleService-Info.plist` files, `TODO(human)` markers, and the sample feature. When `doctor.dart` prints nothing, the app is clean and ready.

### 3. Feature Scaffolding (`tool/new_feature.dart`)

Running `dart run tool/new_feature.dart <name>` generates a complete vertical slice matching the template's conventions — domain repository, data layer, fake endpoints, DI registration, and starter unit tests.

### 4. 16 KB Page-Size Verification (`tool/check_page_size.dart`)

Google Play rejects updates whose 64-bit native libraries aren't aligned for 16 KB memory pages. Before uploading a release build, `dart run tool/check_page_size.dart <path/to/app.apk>` checks the built APK directly on your machine.

## Building Screens Before the Backend Exists

The `dev` flavor can run against an in-app fake server that plugs directly underneath Dio — so the real Retrofit client, repositories, and cubits execute unchanged:

```sh
flutter run --flavor dev --dart-define=FAKE_API=true
```

From a developer menu, `getIt<FakeBackend>().config` lets you adjust simulated latency (`delay`) or inject a global `FakeFailure` to test every loading spinner and error screen:

```dart
enum FakeFailure {
  offline,      // No connection -> NetworkFailure
  timeout,      // Request timed out -> NetworkFailure
  server,       // 500 -> ServerFailure
  unauthorized, // 401 -> UnauthorizedFailure
  badData,      // Wrong shape -> ParseFailure
}
```

## Real Non-UI Testing & Local Pre-Push Hooks

Instead of brittle widget smoke tests, the template focuses on fast, headless tests that exercise real components:

- **`test/unit/`**: Pure domain/cubit logic mirroring `lib/`, plus the architecture layering test.
- **`test/integration/`**: Exercises the real Dio/Retrofit client against a local HTTP server, tests token refresh over HTTP, runs Drift against a real SQLite engine, and boots the full `get_it` dependency graph against the fake backend.
- **`.githooks/pre-push`**: Runs formatting checks, `dart analyze`, and `flutter test` before every push (`git config core.hooksPath .githooks`), and debug builds log `[boot] …` step timings (`boot_timeline.dart`) so startup regressions show up immediately.

## Hard-Won Store & Platform Fixes

A lot of the value in `base` comes from real production bugs you only want to solve once:

> **Android Auto Backup vs `flutter_secure_storage`**: Restoring encrypted preferences onto a new device crashes with `Failed to unwrap key`. `base` explicitly excludes `shared_preferences` from Android backup rules.

> **Android 16 (API 36) & large screens**: Targets API 36 with edge-to-edge rendering, predictive back enabled, and layouts tested without relying on portrait locks (which Android 16 ignores on `>= 600dp` screens).

> **Firebase Remote Config throttling**: Fetching with a tiny interval on every launch gets throttled in production. Prod uses a 12-hour default and activates published changes live while running; dev fetches on every launch.

> **Observability & App Check**: Crashlytics hooks the isolate error listener and uploads R8/dSYM mappings automatically, App Check wires Play Integrity (Android) and App Attest (iOS), and a custom Dio `PerformanceInterceptor` records HTTP traces that the Firebase SDK doesn't capture by itself.

The source is MIT-licensed and open at [`github.com/tminhvu/base`](https://github.com/tminhvu/base) if you want to clone it as a starting point or borrow pieces for your own Flutter projects.

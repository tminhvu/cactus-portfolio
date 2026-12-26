---
layout: "@/layouts/BlogPost"
title: "Building an Offline .xlsx Format Normalizer with Zero Backend"
publishDate: 21 October 2026
description: "How excel-normalizer updates spreadsheet display formats directly in the browser using JSZip without altering values, formulas, or hidden sheets."
tags: ["javascript", "excel", "web"]
---

Spreadsheets exported from different tools often arrive with inconsistent date, number, percentage, or zero-padded display formats. Re-importing or rewriting them through heavy scripts risks mangling formulas, stripping hidden sheets, or silently converting text into dates.

[`tminhvu/excel-normalizer`](https://github.com/tminhvu/excel-normalizer) solves this with a single-page browser tool: open `index.html`, pick an `.xlsx` file, review format groups, and export a clean copy — no installation, no server, and no upload required.

## Why Edit Style References Only?

An `.xlsx` file is just a ZIP archive of XML parts (`xl/styles.xml`, worksheet XMLs, shared strings, etc.). Instead of parsing a workbook into plain JSON and re-serializing it from scratch, `excel-normalizer` uses a bundled copy of **JSZip** to unpack the workbook in memory and update **style references only**:

- Cell values, formulas, and raw text stay untouched.
- Hidden sheets, titles, headers, footers, and unselected cells preserve their original styles.
- Choosing **Keep original** leaves the original package contents intact.

## Range Selection Workflow

To avoid guessing where headers end and data begins, the UI lets you click directly on the first actual data row in each sheet tab:

1. Clicking the first data row automatically selects down to the last populated row and displays live format previews without an extra confirmation step.
2. Each tab remembers its selected range, format choices, and preview page independently.
3. Under **Tùy chọn khác**, you can set explicit first/last rows (**Cập nhật vùng**), add non-overlapping tables (**Thêm vùng riêng**), or remove a range (**Xóa vùng**).
4. Highlighting and range borders exist only in the browser preview and never modify workbook colors.

## Practical Guardrails

Keeping the tool predictable meant being explicit about what it does *not* do:

- Supports `.xlsx` up to **40 MB compressed / 150 MB unpacked** (no encrypted workbooks).
- Does not attempt to repair already-corrupted exports or override Excel's regional separators.
- Previews cover common date, number, percentage, and zero-padding formats, while Excel remains the final visual check for complex accounting or conditional formats.

The result is a small, self-contained HTML/JS utility that works offline anywhere and keeps sensitive spreadsheets strictly on the user's machine.

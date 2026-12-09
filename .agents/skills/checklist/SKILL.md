---
name: checklist
description: >-
  Manage and verify the PortfolioRevamp project checklist in CHECKLIST.md.
  Supports add, check/uncheck, remove, --full, --pending, and --help.
---

# PortfolioRevamp Checklist

Use this skill whenever the user types `/checklist` or asks to view, verify, or update the `PortfolioRevamp` project checklist.

## Checklist File

- **Location**: `CHECKLIST.md` in the `PortfolioRevamp` workspace root.

## Optional Arguments & Flags

Parse any text after `/checklist` in the user's message:

- **`--help`**: Print the available `/checklist` options below and stop (do not read/modify `CHECKLIST.md` or run checks):
  - `/checklist` — Read and display `CHECKLIST.md` (no codebase inspection or build).
  - `/checklist add <task>` — Add a new `- [ ] <task>` item to `CHECKLIST.md`.
  - `/checklist check <item>` — Mark a matching item as `- [x]` in `CHECKLIST.md`.
  - `/checklist uncheck <item>` — Mark a matching item as `- [ ]` in `CHECKLIST.md`.
  - `/checklist remove <item>` — Remove a matching item from `CHECKLIST.md`.
  - `/checklist --pending` — Display only unchecked (`- [ ]`) items.
  - `/checklist --inspect` — Display the checklist and inspect the codebase for missing pieces.
  - `/checklist --full` — Inspect the codebase and also run `npm run build` and `npx tsc --noEmit`.
  - `/checklist --help` — Show this help message.

> Flags like `--pending`, `--inspect`, and `--full` can be combined (e.g., `/checklist --pending --inspect`).

## Steps

1. **Handle `--help` first**:
   - If `--help` is present, display the options above and stop.

2. **Read & Update `CHECKLIST.md`**:
   - Open `CHECKLIST.md` in the `PortfolioRevamp` root.
   - Apply any requested mutation (`add <task>`, `check <item>`, `uncheck <item>`, `remove <item>`) to `CHECKLIST.md`. If a `check`/`uncheck`/`remove` target is ambiguous or not found, ask the user to clarify without modifying the file.

3. **Verify Status**:
   - **Default (neither `--inspect` nor `--full`)**: Do **not** inspect the codebase or run `npm run build` / `npx tsc --noEmit`. Only read and display `CHECKLIST.md`.
   - **With `--inspect` or `--full`**: Inspect relevant files, routes, components, or assets in `PortfolioRevamp` for each displayed item to see what is already in place and what is still missing (e.g., missing files, `TODO`/`FIXME` placeholders, empty sections, or broken references).
   - **With `--full`**: Also run `npm run build` (with `ASTRO_TELEMETRY_DISABLED=1` on Windows/sandboxed environments) and `npx tsc --noEmit` in `PortfolioRevamp`.

4. **Display Checklist & Report Gaps**:
   - If `--pending` is set, display only unchecked (`- [ ]`) items; otherwise display the full checklist (or note if it is empty).
   - If `--full` was used, report the results of `npm run build` and `npx tsc --noEmit`.
   - If `--inspect` or `--full` was used, call out **anything still missing or failing** for each displayed item so the user knows what remains before checking it off themselves, and offer to mark any fully implemented unchecked item as `[x]` in `CHECKLIST.md`.

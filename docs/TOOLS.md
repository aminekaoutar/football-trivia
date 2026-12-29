# Installed tools

| Tool | Version | Why | Source |
|---|---|---|---|
| Flutter (with Dart) | 3.50.1 | Builds the app | Homebrew cask `flutter` |
| OpenJDK 21 | 21.0.13 | Android builds; the Mac's Java 11 is too old | Homebrew `openjdk@21` (`/opt/homebrew/opt/openjdk@21`) |
| cloudflared | 2026.12.2 | Temporary public test links; its free addresses did not resolve on 2026-12-29, so not in use. Remove with `brew uninstall cloudflared` | Homebrew `cloudflared` |
| Claude skill: frontend-design | - | Visual direction | github.com/anthropics/skills |

Still needed: Android command-line tools and SDK. The owner must accept Google's SDK licences.

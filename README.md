# Mandra UI

Open source fintech components for React Native, built from the Mandra UI Figma kit. Dark and light themes, the same tokens as Figma, and five complete demo flows.

Docs: https://mandraui.com/docs

## What is included

- **Components:** 40 atoms and molecules, from Button, Input and Select to Recipient check, Lift to pay and Agent identity.
- **Patterns:** 12 organisms, including Scam alert, Agent approval card, Agent permissions, Balance header and Transaction list.
- **Templates:** the five demo flows: Basics, Connect an agent, Agent payment, Agent control and Scam prevention.
- **Theme:** 81 color tokens with dark and light values, radius, typography and icon sizes.

## Mandra UI Pro

Mandra UI Pro adds 20 more flows (sign up, identity check, send and receive, cards, history, suspicious calls, scam reports, agent cards, checkout and disputes, offline and error states) and the components behind them. Pages marked Pro in the docs are part of it: https://mandraui.com/#pricing

## Stack

- Expo SDK 56 with Expo Router
- React Native 0.85 and React 19
- NativeWind 4 with Tailwind CSS 3.4
- React Native Reusables as the component base
- Fira Sans through `@expo-google-fonts/fira-sans`

## Getting started

```bash
npm install
npm run dev
```

Press `i`, `a` or `w` in the terminal to open iOS, Android or web.

## Scripts

| Script                            | What it does                                            |
| --------------------------------- | ------------------------------------------------------- |
| `npm run dev`                     | Starts Expo with a clean cache                          |
| `npm run ios` / `android` / `web` | Starts Expo on one platform                             |
| `npm run tokens`                  | Rebuilds the theme files from `tokens/`                 |
| `npm run docs:specimens`          | Rebuilds the code samples of the docs from the examples |
| `npm run seo`                     | Rebuilds `public/sitemap.xml` and `public/robots.txt`   |
| `npm run check`                   | Runs types, lint and formatting                         |

## Structure

```
app/                   Routes (Expo Router)
components/ui/         Atoms and molecules
components/organisms/  Patterns built from atoms and molecules, data comes in through props
features/              Templates, docs site and page metadata
hooks/, lib/           Shared hooks and pure helpers
theme/, tokens/        Theme and the tokens exported from Figma
```

Each component lives in its own folder, with one file per job: render, variants, types and constants. Import from the folder, for example `@/components/ui/button`.

## License

MIT, see [LICENSE](LICENSE). Third-party notices are in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

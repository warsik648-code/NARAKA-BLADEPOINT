# NARAKA BLADEPOINT Cheats

Static, SEO-optimized website promoting **NARAKA BLADEPOINT Cheats** — built on the Combat Mastery Framework (5-Layer Combat Operations Model).

## Quick Start

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Site Structure

| Page | Intent | Path |
|------|--------|------|
| Homepage | Hub | `/index.html` |
| Buy Cheats | Transactional | `/buy-naraka-cheats.html` |
| Matari Hub | Hero cluster | `/cheats/matari-cheats.html` |
| Tarka Ji Hub | Hero cluster | `/cheats/tarka-ji-cheats.html` |
| Viper Ning Hub | Hero cluster | `/cheats/viper-ning-cheats.html` |
| Aimbot Guide | Informational | `/guides/naraka-aimbot-guide.html` |
| Status | Navigational | `/status.html` |

## CTA Redirect

All **Buy Cheat**, **Get Access**, and **Download Now** buttons redirect to:

```
https://zadeyo.com/go/ARIS?to=%2Fproducts%2Fnaraka-bladepoint-novaxware
```

Configured in `assets/js/config.js`. Tracking UTM params appended via `assets/js/main.js`.

## SEO

- Brand: **NARAKA BLADEPOINT Cheats**
- Canonical domain: `naraka-bladepoint-cheats.com`
- `sitemap.xml` + `robots.txt` + JSON-LD schema on all pages

## Deploy

Upload all files to any static host with HTTPS enabled.

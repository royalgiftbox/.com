# ROYAL GIFT BOX SA — Phone Home Screen logo fix (iPhone + Android + sob device)

Website: https://royalgiftbox.github.io/.com/
Problem: iPhone-e "Add to Home Screen" preview-te logo-r bodle holud background-e "R" letter ashe.
Mane Safari website-er logo icon ta nicche na / purono cache dhore rekheche. Niche fix ta website-er code-e korte hobe, tarpor phone-e abar add korte hobe.

## 1) Icon file gula thik format-e banao
- Real PNG file hote hobe (JPG/WebP-ke .png naam dile hobe na).
- Transparent background rakha jabe na — sada ba brand colour background dao.
- Logo majhkhane rekhe charpashe 10-15% faka jayga (padding) rakho, jate phone-er gol/rounded icon-e logo kete na jay.
- Cache bhangar jonno notun naam dao:
  - apple-touch-icon-v2.png — 180x180 (iPhone/iPad)
  - icon-192-v2.png — 192x192 (Android)
  - icon-512-v2.png — 512x512 (Android)
  - icon-maskable-512-v2.png — 512x512 (Android maskable)
  - favicon-32x32.png — 32x32
  - favicon.ico

## 2) index.html-er <head>-e ei code bosao
Purono apple-touch-icon line ta bodle ei gula dao:

```html
<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon-v2.png">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192-v2.png">
<link rel="icon" type="image/png" sizes="32x32" href="favicon-32x32.png">
<link rel="shortcut icon" href="favicon.ico">
<link rel="manifest" href="manifest.json">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Royal Gift Box">
<meta name="application-name" content="Royal Gift Box">
```

Kheyal rakho: href-er age "/" dio na. Website ta /.com/ folder-er vitore ache, tai
href="/apple-touch-icon.png" dile iPhone vul jaygay khujbe ar logo pabe na.
Uporer moto shudhu file-er naam (relative path) dite hobe.

## 3) manifest.json-e icons update koro

```json
"icons": [
  { "src": "icon-192-v2.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
  { "src": "icon-512-v2.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
  { "src": "icon-maskable-512-v2.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
]
```

## 4) Service worker thakle cache version barao
Website-e service worker (sw.js / service-worker.js) thakle tar cache naam/version
bodle dao (jemon v1 theke v2), na hole phone purono icon-ei atke thakbe.

## 5) GitHub-e upload kore deploy hote dao
Notun icon file + index.html + manifest.json upload koro. GitHub Pages update hote
1-2 minute lagte pare.

## 6) Phone-e abar setup koro

### iPhone / iPad (Safari)
1. Purono shortcut delete koro.
2. Settings-e Safari search kore Advanced > Website Data theke github.io data delete koro.
3. Safari-te https://royalgiftbox.github.io/.com/ khulo.
4. Share > Add to Home Screen.
5. Preview-te ekhon "R" na eshe logo ashar kotha. Logo dekhle Add tap koro.
   "Open as Web App" ON rekho.

### Android (Chrome)
1. Chrome-e https://royalgiftbox.github.io/.com/ khulo.
2. Uporer 3-dot menu > Install app / Add to Home screen.
3. Preview-te logo dekhle Install/Add tap koro.

### Computer (Chrome/Edge)
Address bar-er install icon, ba menu > Install ROYAL GIFT BOX SA.

## Tao logo na ashle check koro
- Preview-te "R" ashle Add koro na — mane tokhono purono cache ba vul file jacche.
- Browser-e direct khule dekho file gula khule kina:
  - https://royalgiftbox.github.io/.com/apple-touch-icon-v2.png
  - https://royalgiftbox.github.io/.com/icon-192-v2.png
- File khulleo logo na ashle icon file-er format (real PNG kina, transparent kina) check koro.

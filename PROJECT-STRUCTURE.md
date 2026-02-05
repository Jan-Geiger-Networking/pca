# 📁 Projekt-Struktur

Vollständige Übersicht aller Dateien im Phoenix Contact Arena PWA Projekt.

```
pca/
├── 📄 index.html                    # Haupt-HTML (PWA Entry Point)
├── 🎨 style.css                     # Alle Styles (Dark Theme, Responsive)
├── ⚙️ app.js                        # JavaScript-Logik (API, UI, Updates)
├── 🔄 sw.js                         # Service Worker (Auto-Update, Cache)
├── 📱 manifest.json                 # PWA-Manifest (iOS/Android)
├── 🌐 netlify.toml                  # Netlify-Config (CORS, Headers)
├── 🖼️ arena-grundriss.jpg          # Arena-Grundriss (PLATZHALTER!)
├── 🚫 .gitignore                    # Git-Ignore (Passwörter, etc.)
│
├── 📚 Dokumentation/
│   ├── README.md                    # Haupt-Dokumentation
│   ├── QUICK-START.md               # 5-Minuten Schnellstart
│   ├── IPAD-INSTALLATION.md         # iPad Setup & Kiosk-Modus
│   ├── GITHUB-SETUP.md              # GitHub Pages Deployment
│   ├── ARENA-GRUNDRISS.md           # Grundriss-Austausch Guide
│   ├── MOCKUP.md                    # UI-Design Dokumentation
│   └── PROJECT-STRUCTURE.md         # Diese Datei
│
└── 📁 icons/
    ├── README.md                    # Icon-Anleitung
    ├── icon-192.png                 # App-Icon 192x192 (TODO)
    └── icon-512.png                 # App-Icon 512x512 (TODO)
```

---

## 📄 Datei-Details

### Core-Dateien (MUST HAVE)

#### `index.html` (3.5 KB)
**Zweck:** Haupt-HTML-Struktur
**Enthält:**
- Meta-Tags für PWA (apple-mobile-web-app)
- Grundriss-Container (80%)
- Sidebar mit 3 Slidern (20%)
- 6 Raum-Kacheln (positionierbar)
- Settings-Modal
- Loading-Overlay

**Anpassungen:**
- Raum-Kacheln: Position (`top`, `left`)
- Object-IDs: `data-object-id` Attribute

#### `style.css` (8 KB)
**Zweck:** Komplettes Styling
**Enthält:**
- Dark Theme (#222, #00bcd4)
- Responsive Breakpoints (iPad Pro/Mini)
- Touch-optimierte Slider (24px Thumb)
- Animationen & Transitions
- Kiosk-Mode optimiert

**Anpassungen:**
- Farben: Zeile 10-20
- Breakpoints: Zeile 350+
- Kachel-Größen: Zeile 50-80

#### `app.js` (12 KB)
**Zweck:** Komplette JavaScript-Logik
**Enthält:**
- Gira HomeServer API-Integration
- Service Worker Registration
- Auto-Update Check (30s Intervall)
- Offline-Modus mit Sync
- Settings-Management
- Slider-Steuerung

**WICHTIG - Anpassen:**
```javascript
// Zeile 10-14: Object-IDs
this.objectIDs = {
    spielfeld: 'SPIELFELD-ID',    // ← ÄNDERN!
    tribuene: 'TRIBUENE-ID',      // ← ÄNDERN!
    sonstige: 'SONSTIGES-ID'      // ← ÄNDERN!
};
```

#### `sw.js` (3 KB)
**Zweck:** Service Worker für PWA
**Enthält:**
- Cache-Strategie (Network First)
- Auto-Update bei Git Push
- Offline-Funktionalität
- Background Sync

**Anpassungen:**
- Cache-Name: Zeile 4 (bei Breaking Changes)
- Cache-Dateien: Zeile 5-13

#### `manifest.json` (1.5 KB)
**Zweck:** PWA-Manifest für Installation
**Enthält:**
- App-Name & Beschreibung
- Icons (192x192, 512x512)
- Display-Mode: Standalone
- Theme-Color: #00bcd4
- Orientation: Landscape
- Shortcuts (Alle aus, Spielfeld 100%)

**Anpassungen:**
- Name: Zeile 2-3
- Icons: Zeile 9-18 (wenn vorhanden)

---

### Dokumentation (NICE TO HAVE)

#### `README.md` (15 KB)
**Vollständige Dokumentation:**
- Features & Übersicht
- Deployment-Anleitung
- Konfiguration (Object-IDs, Grundriss)
- iPad-Installation
- API-Endpunkte
- Troubleshooting
- Anpassungen

#### `QUICK-START.md` (2 KB)
**5-Minuten Schnellstart:**
- GitHub Setup
- Konfiguration
- iPad Installation
- Test

#### `IPAD-INSTALLATION.md` (8 KB)
**Detaillierte iPad-Anleitung:**
- PWA-Installation (Screenshots)
- Kiosk-Modus (Guided Access)
- Display-Einstellungen
- Checkliste für 4 iPads
- Troubleshooting

#### `GITHUB-SETUP.md` (10 KB)
**GitHub & Deployment:**
- Repository erstellen
- GitHub Pages aktivieren
- Workflow für Updates
- Sicherheit & Best Practices
- Rollback-Anleitung

#### `ARENA-GRUNDRISS.md` (3 KB)
**Grundriss-Austausch:**
- Anforderungen (1920x1080)
- Austausch-Anleitung
- Bildbearbeitung
- Kachel-Positionen anpassen

#### `MOCKUP.md` (5 KB)
**UI-Design Dokumentation:**
- ASCII-Mockups (Desktop/Mobile)
- Farbschema
- Interaktive Elemente
- Responsive Breakpoints
- Accessibility

---

### Assets (TODO)

#### `arena-grundriss.jpg`
**Status:** ⚠️ PLATZHALTER!
**Ersetzen mit:**
- Echtem Arena-Grundriss
- Format: JPG/PNG
- Größe: 1920x1080
- < 2 MB

**Siehe:** [ARENA-GRUNDRISS.md](ARENA-GRUNDRISS.md)

#### `icons/icon-192.png`
**Status:** ❌ FEHLT
**Erstellen:**
- 192x192 Pixel
- PNG-Format
- Lampen-Symbol 💡
- Hintergrund: #00bcd4

**Siehe:** [icons/README.md](icons/README.md)

#### `icons/icon-512.png`
**Status:** ❌ FEHLT
**Erstellen:**
- 512x512 Pixel
- PNG-Format
- Lampen-Symbol 💡
- Hintergrund: #00bcd4

---

### Config-Dateien

#### `.gitignore` (0.5 KB)
**Zweck:** Git-Ignore-Regeln
**Ignoriert:**
- Passwörter & Credentials
- Lokale Konfiguration
- Editor-Dateien
- System-Dateien (.DS_Store)
- Logs

#### `netlify.toml` (1 KB)
**Zweck:** Netlify-Konfiguration (optional)
**Enthält:**
- CORS-Headers
- Security-Headers
- Redirects
- Build-Settings

**Hinweis:** Nur für Netlify, nicht für GitHub Pages nötig!

---

## 📊 Dateigrößen

| Datei | Größe | Typ |
|-------|-------|-----|
| index.html | ~3.5 KB | HTML |
| style.css | ~8 KB | CSS |
| app.js | ~12 KB | JavaScript |
| sw.js | ~3 KB | JavaScript |
| manifest.json | ~1.5 KB | JSON |
| arena-grundriss.jpg | < 2 MB | Image |
| icons/icon-192.png | ~10 KB | Image |
| icons/icon-512.png | ~50 KB | Image |
| **GESAMT** | **< 2.1 MB** | - |

**PWA-Größe:** ~30 KB (ohne Bilder)
**Mit Bildern:** < 2.1 MB

---

## 🔄 Update-Workflow

### Welche Dateien ändern sich?

**Häufig (bei Updates):**
- ✏️ `app.js` - Object-IDs, Logik
- ✏️ `index.html` - Kacheln, Slider
- ✏️ `style.css` - Design-Anpassungen

**Selten:**
- 🔄 `sw.js` - Cache-Strategie
- 🔄 `manifest.json` - App-Metadaten
- 🔄 `arena-grundriss.jpg` - Grundriss

**Nie:**
- 🔒 `netlify.toml` - Config
- 🔒 `.gitignore` - Git-Regeln
- 🔒 Dokumentation (außer bei Fehlern)

---

## 📦 Deployment-Checklist

### Vor dem ersten Push:

- [ ] `app.js`: Object-IDs eingetragen
- [ ] `arena-grundriss.jpg`: Echter Grundriss
- [ ] `icons/`: Icons erstellt (192 + 512)
- [ ] `index.html`: Kachel-Positionen angepasst
- [ ] `.gitignore`: Passwörter NICHT committed
- [ ] `README.md`: URLs angepasst

### Nach dem Push:

- [ ] GitHub Pages aktiviert
- [ ] URL funktioniert
- [ ] Service Worker registriert
- [ ] Icons werden angezeigt
- [ ] Grundriss lädt
- [ ] iPad-Installation getestet

---

## 🔧 Entwicklung

### Lokaler Test

```bash
# Python HTTP Server
python3 -m http.server 8000

# Node.js HTTP Server
npx http-server -p 8000

# Browser öffnen
open http://localhost:8000
```

**Hinweis:** Service Worker funktioniert nur über HTTPS oder localhost!

### Live-Reload (optional)

```bash
# Live Server (VS Code Extension)
# oder
npx live-server
```

---

## 📝 Lizenz

Alle Dateien: **MIT License**

---

**📁 Projekt-Struktur komplett dokumentiert!**
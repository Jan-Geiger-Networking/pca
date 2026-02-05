# 📸 UI-Mockup der Gira Homeserver Visualisierung

## Desktop-Ansicht (1920x1080)

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│ ⚙️                                                                    ❌ Getrennt    │
│                                                                                     │
│  ┌─────────────────────────────────────────────────────┐  ┌─────────────────────┐ │
│  │                                                     │  │   🎛️ Steuerung      │ │
│  │                 Grundriss-Bereich                   │  │                     │ │
│  │                                                     │  │ 💡 Wohnzimmer       │ │
│  │     💡 Wohnzimmer    💡 Küche                       │  │ ████████░░░░ 80%    │ │
│  │                                                     │  │                     │ │
│  │                                                     │  │ 💡 Küche            │ │
│  │  🪟 Jalousie S                                      │  │ ██████░░░░░░ 60%    │ │
│  │                                                     │  │                     │ │
│  │                      💡 Flur                        │  │ 🪟 Jalousie Süd     │ │
│  │                                                     │  │ █████████░░░ 90%    │ │
│  │                                                     │  │                     │ │
│  │  🌡️ Heizung WZ                                      │  │ 🌡️ Heizung WZ       │ │
│  │                                                     │  │ ████████░░░░ 22°C   │ │
│  │                                                     │  │                     │ │
│  │     💡 Schlafzimmer   💡 Bad                        │  │                     │ │
│  │                                                     │  │                     │ │
│  │  🌡️ Heizung SZ      🪟 Jalousie W                   │  │                     │ │
│  │                                                     │  │                     │ │
│  └─────────────────────────────────────────────────────┘  └─────────────────────┘ │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

## Mobile-Ansicht (375x812)

```
┌─────────────────────────────────┐
│ ⚙️                    ❌ Getrennt │
│                                 │
│ ┌─────────────────────────────┐ │
│ │        Grundriss            │ │
│ │                             │ │
│ │  💡 WZ    💡 Küche          │ │
│ │                             │ │
│ │     🪟 Jalousie S           │ │
│ │                             │ │
│ │        💡 Flur              │ │
│ │                             │ │
│ │  💡 SZ    💡 Bad            │ │
│ │                             │ │
│ └─────────────────────────────┘ │
│                                 │
│ ┌─────────────────────────────┐ │
│ │     🎛️ Steuerung            │ │
│ │                             │ │
│ │ 💡 Wohnzimmer               │ │
│ │ ████████░░░░ 80%            │ │
│ │                             │ │
│ │ 💡 Küche                    │ │
│ │ ██████░░░░░░ 60%            │ │
│ │                             │ │
│ │ 🪟 Jalousie Süd             │ │
│ │ █████████░░░ 90%            │ │
│ │                             │ │
│ └─────────────────────────────┘ │
└─────────────────────────────────┘
```

## Farbschema

### Hauptfarben
- **Hintergrund:** `#222` (Dunkelgrau)
- **Akzentfarbe:** `#00bcd4` (Cyan)
- **Text:** `#fff` (Weiß)
- **Sidebar:** `#1a1a1a` (Sehr dunkel)

### Geräte-Kacheln
- **Normal:** Cyan-Gradient `#00bcd4 → #0097a7`
- **Aktiv:** Grün-Gradient `#4caf50 → #388e3c`
- **Hover:** Hellerer Cyan `#26c6da → #00acc1`

### Slider
- **Track:** `#444` (Dunkelgrau)
- **Progress:** Cyan-Gradient `#00bcd4 → #26c6da`
- **Thumb:** `#00bcd4` mit Glow-Effekt
- **Hover:** Skalierung + hellerer Cyan

## Interaktive Elemente

### Geräte-Kacheln
```
┌─────────────────┐     ┌─────────────────┐
│  💡 Wohnzimmer  │ →   │  💡 Wohnzimmer  │ (Aktiv)
│                 │     │                 │
│   (Cyan-Blau)   │     │    (Grün)       │
└─────────────────┘     └─────────────────┘
```

### Slider mit Progress
```
💡 Wohnzimmer Helligkeit
████████████░░░░░░░░░░░░ 60%
     ●                    (Thumb)
```

### Connection Status
```
✅ Verbunden     oder     ❌ Getrennt
```

## Settings Modal

```
┌─────────────────────────────────────┐
│           ⚙️ Einstellungen           │
│                                     │
│  Gira Homeserver IP-Adresse:       │
│  ┌─────────────────────────────────┐ │
│  │ 192.168.1.100                  │ │
│  └─────────────────────────────────┘ │
│                                     │
│  Update-Intervall (Sekunden):      │
│  ┌─────────────────────────────────┐ │
│  │ 5                               │ │
│  └─────────────────────────────────┘ │
│                                     │
│    ┌─────────────┐ ┌─────────────┐  │
│    │ 💾 Speichern│ │ ❌ Abbrechen│  │
│    └─────────────┘ └─────────────┘  │
└─────────────────────────────────────┘
```

## Responsive Breakpoints

### Desktop (> 768px)
- Grundriss: 80% Breite, links
- Sidebar: 20% Breite, rechts
- Kacheln: Normale Größe
- Slider: Vollbreite in Sidebar

### Mobile (≤ 768px)
- Grundriss: 100% Breite, oben (60vh)
- Sidebar: 100% Breite, unten (40vh)
- Kacheln: Kleinere Größe
- Slider: Kompakter

## Animationen

### Hover-Effekte
- **Kacheln:** `translateY(-2px)` + Glow
- **Slider-Thumb:** `scale(1.1)` + hellerer Farbe
- **Buttons:** Farbwechsel mit `0.3s ease`

### Loading-Animation
- **Spinner:** Rotierender Ring in Cyan
- **Progress:** Smooth width-Transition

## Touch-Optimierung

### Mindestgrößen
- **Kacheln:** 44px × 44px (Apple Guidelines)
- **Slider-Thumb:** 20px Durchmesser
- **Buttons:** 44px Höhe

### Gesten
- **Tap:** Geräte ein/ausschalten
- **Drag:** Slider-Werte ändern
- **Pinch:** Zoom auf Grundriss (optional)

## Accessibility

### Kontraste
- **Text auf Hintergrund:** 4.5:1 (WCAG AA)
- **Cyan auf Dunkel:** 7.2:1 (WCAG AAA)
- **Grün auf Dunkel:** 6.8:1 (WCAG AAA)

### Keyboard Navigation
- **Tab:** Durch alle interaktiven Elemente
- **Enter/Space:** Kacheln aktivieren
- **Arrow Keys:** Slider-Werte ändern
- **Escape:** Modal schließen

---

**🎨 Design-Prinzipien:**
- **Minimalistisch:** Fokus auf Funktionalität
- **Konsistent:** Einheitliche Farben und Abstände
- **Responsive:** Perfekt auf allen Geräten
- **Accessible:** Barrierefrei und tastaturfreundlich
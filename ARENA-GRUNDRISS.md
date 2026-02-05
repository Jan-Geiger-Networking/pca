# 🏟️ Arena-Grundriss Platzhalter

## Aktueller Status

Die Datei `arena-grundriss.jpg` ist ein **Platzhalter**.

**Bitte ersetzen Sie diese Datei mit Ihrem echten Arena-Grundriss!**

## Anforderungen

### Bildformat
- **Dateiname:** `arena-grundriss.jpg` (exakt!)
- **Format:** JPG oder PNG
- **Empfohlene Größe:** 1920x1080 Pixel (Full HD)
- **Seitenverhältnis:** 16:9 (optimal für Landscape)
- **Dateigröße:** < 2 MB (für schnelles Laden)

### Bildinhalt
- ✅ Klarer, gut lesbarer Grundriss
- ✅ Hoher Kontrast (für Sichtbarkeit der Kacheln)
- ✅ Beschriftete Bereiche (Spielfeld, Tribüne, etc.)
- ✅ Nicht zu detailliert (Kacheln müssen sichtbar bleiben)

## Grundriss ersetzen

### Option 1: Über GitHub Website

1. Gehe zu: https://github.com/Jan-Geiger-Networking/pca
2. Klicke auf `arena-grundriss.jpg`
3. Klicke **"Delete file"** (Papierkorb-Icon)
4. Commit: "Remove placeholder"
5. Klicke **"Add file"** → **"Upload files"**
6. Ziehe deinen Grundriss rein
7. **Wichtig:** Dateiname muss `arena-grundriss.jpg` sein!
8. Commit: "Add arena floor plan"

### Option 2: Über Command Line

```bash
# Alten Platzhalter löschen
rm arena-grundriss.jpg

# Neuen Grundriss kopieren
cp /pfad/zu/deinem/grundriss.jpg arena-grundriss.jpg

# Committen
git add arena-grundriss.jpg
git commit -m "Update: Echter Arena-Grundriss hinzugefügt"
git push
```

### Option 3: Über Git GUI

1. Öffne GitHub Desktop / SourceTree / etc.
2. Lösche `arena-grundriss.jpg`
3. Kopiere deinen Grundriss in den Ordner
4. Benenne um zu `arena-grundriss.jpg`
5. Commit & Push

## Bildbearbeitung (optional)

### Kontrast erhöhen

Für bessere Sichtbarkeit der Kacheln:

1. **Photoshop/GIMP:**
   - Bild → Anpassungen → Helligkeit/Kontrast
   - Kontrast: +20 bis +40
   - Helligkeit: -10 bis -20 (dunkler für bessere Kachel-Sichtbarkeit)

2. **Online-Tool:**
   - https://www.photopea.com/
   - Bild hochladen
   - Filter → Helligkeit/Kontrast
   - Exportieren als JPG

### Größe anpassen

Falls Bild zu groß:

```bash
# Mit ImageMagick (Linux/Mac)
convert arena-grundriss.jpg -resize 1920x1080 arena-grundriss.jpg

# Mit sips (Mac)
sips -Z 1920 arena-grundriss.jpg
```

**Online:**
- https://www.iloveimg.com/resize-image
- Auf 1920x1080 skalieren
- Als JPG exportieren

### Wasserzeichen entfernen (falls nötig)

**Photoshop:**
- Stempel-Werkzeug (S)
- Bereich übermalen

**GIMP:**
- Klonen-Werkzeug (C)
- Bereich übermalen

## Kachel-Positionen anpassen

Nach dem Grundriss-Austausch müssen die Kachel-Positionen angepasst werden!

**In `index.html`:**

```html
<!-- Beispiel: Raum 1 -->
<button class="room-tile" style="top: 20%; left: 15%;" data-room="1">
    💡 Raum 1
</button>
```

**Anpassen:**
- `top: 20%` → Vertikale Position (0-100%)
- `left: 15%` → Horizontale Position (0-100%)

**Tipp:** 
1. App im Browser öffnen
2. Browser-Entwicklertools (F12)
3. Element auswählen
4. Live-Editing der Position
5. Werte in `index.html` übertragen

## Beispiel-Grundrisse

Falls Sie noch keinen Grundriss haben:

### Temporäre Lösung

1. **Screenshot** von Google Maps (Satellitenansicht)
2. **CAD-Zeichnung** exportieren als JPG
3. **Handskizze** fotografieren und hochladen
4. **Platzhalter-Grafik** mit Bereichen beschriften

### Grundriss erstellen

**Online-Tools:**
- https://www.floorplanner.com/
- https://www.roomsketcher.com/
- https://www.homestyler.com/

**Desktop-Software:**
- AutoCAD
- SketchUp
- Sweet Home 3D (kostenlos)

## Prüfen

Nach dem Austausch:

1. **GitHub Pages** öffnen: https://jan-geiger-networking.github.io/pca/
2. **Grundriss** sollte sichtbar sein
3. **Kacheln** sollten an richtigen Positionen sein
4. **Responsive** testen (iPad Portrait/Landscape)

## Support

Falls Probleme beim Grundriss-Austausch:

1. **Dateiname prüfen:** Exakt `arena-grundriss.jpg`?
2. **Dateigröße:** < 2 MB?
3. **Format:** JPG oder PNG?
4. **Cache leeren:** Browser Hard-Refresh (Cmd+Shift+R)

---

**📸 Viel Erfolg beim Grundriss-Austausch!**
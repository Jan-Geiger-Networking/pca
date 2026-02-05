# ✅ Deployment Checklist

**Phoenix Contact Arena - Lichtsteuerung PWA**

Vollständige Checkliste für das Deployment auf 4 iPads.

---

## 📋 Phase 1: Vorbereitung (15 Min)

### GitHub Repository

- [ ] Repository erstellt: `https://github.com/Jan-Geiger-Networking/pca`
- [ ] Alle Dateien committed und gepusht
- [ ] GitHub Pages aktiviert (Settings → Pages)
- [ ] URL funktioniert: `https://jan-geiger-networking.github.io/pca/`
- [ ] Service Worker lädt (Browser-Konsole prüfen)

### Konfiguration

- [ ] **Object-IDs** in `app.js` eingetragen:
  ```javascript
  spielfeld: '12345',    // ← Echte ID
  tribuene: '12346',     // ← Echte ID
  sonstige: '12347'      // ← Echte ID
  ```

- [ ] **Grundriss** ersetzt: `arena-grundriss.jpg` (1920x1080)
- [ ] **Kachel-Positionen** angepasst in `index.html`
- [ ] **Icons** erstellt: `icons/icon-192.png` + `icons/icon-512.png`
- [ ] **.gitignore** prüfen: Keine Passwörter committed!

### Gira HomeServer

- [ ] **IP-Adresse** notiert: `192.168.1.___`
- [ ] **Benutzername** notiert: `admin`
- [ ] **Passwort** bereit (NICHT in Git!)
- [ ] **HTTPS** aktiviert (Port 443)
- [ ] **Zertifikat** akzeptiert (Safari-Test)
- [ ] **API-Endpunkte** getestet:
  ```bash
  curl -X POST https://[IP]:443/api/objects/[ID]/value \
    -u admin:[PASS] \
    -H "Content-Type: application/json" \
    -d '{"value": 50}'
  ```

---

## 📱 Phase 2: iPad 1 Setup (12 Min)

### Installation

- [ ] **Safari öffnen**: `https://jan-geiger-networking.github.io/pca/`
- [ ] **Seite lädt** vollständig
- [ ] **Teilen** → **"Zum Home-Bildschirm"**
- [ ] **Name**: "Arena Licht - iPad 1"
- [ ] **Icon** auf Home-Bildschirm sichtbar

### Konfiguration

- [ ] **App öffnen** vom Home-Bildschirm
- [ ] **⚙️ Settings** tippen
- [ ] **Homeserver IP** eingeben: `192.168.1.___`
- [ ] **Benutzername** eingeben: `admin`
- [ ] **Passwort** eingeben
- [ ] **💾 Speichern** tippen
- [ ] **Status**: ✅ Verbunden (grüner Punkt)

### Funktionstest

- [ ] **Spielfeld-Slider** bewegen → Licht ändert sich?
- [ ] **Tribüne-Slider** bewegen → Licht ändert sich?
- [ ] **Sonstige-Slider** bewegen → Licht ändert sich?
- [ ] **Raum-Kachel** tippen → Toggle funktioniert?
- [ ] **Werte** werden angezeigt (0-100%)

### Kiosk-Modus

- [ ] **Einstellungen** → **Bedienungshilfen** → **Geführter Zugriff**
- [ ] **Aktivieren** (grüner Schalter)
- [ ] **Code festlegen**: `1234` (oder eigener)
- [ ] **Arena-App öffnen**
- [ ] **Home-Button 3x** drücken
- [ ] **Geführter Zugriff starten**
- [ ] **Test**: Versuch App zu verlassen → Blockiert?

### Display-Einstellungen

- [ ] **Helligkeit**: 80-100%
- [ ] **Automatische Sperre**: Nie
- [ ] **Ausrichtungssperre**: Landscape
- [ ] **True Tone**: Nach Präferenz
- [ ] **Night Shift**: Aus

### Final-Check

- [ ] App läuft im Vollbild
- [ ] Grundriss sichtbar
- [ ] Kacheln an richtigen Positionen
- [ ] Slider reagieren auf Touch
- [ ] Verbindung stabil
- [ ] Kiosk-Modus aktiv

---

## 📱 Phase 3: iPad 2 Setup (12 Min)

**Wiederhole Phase 2 mit:**
- [ ] Name: "Arena Licht - iPad 2"
- [ ] Gleiche Konfiguration
- [ ] Gleicher Kiosk-Code (oder unterschiedlich)
- [ ] Final-Check bestanden

---

## 📱 Phase 4: iPad 3 Setup (12 Min)

**Wiederhole Phase 2 mit:**
- [ ] Name: "Arena Licht - iPad 3"
- [ ] Gleiche Konfiguration
- [ ] Gleicher Kiosk-Code (oder unterschiedlich)
- [ ] Final-Check bestanden

---

## 📱 Phase 4: iPad 4 Setup (12 Min)

**Wiederhole Phase 2 mit:**
- [ ] Name: "Arena Licht - iPad 4"
- [ ] Gleiche Konfiguration
- [ ] Gleicher Kiosk-Code (oder unterschiedlich)
- [ ] Final-Check bestanden

---

## 🔄 Phase 5: Auto-Update Test (5 Min)

### Update vorbereiten

- [ ] **Änderung machen** (z.B. in `app.js`):
  ```javascript
  // Test-Kommentar hinzufügen
  console.log('Update-Test');
  ```

- [ ] **Committen & Pushen**:
  ```bash
  git add app.js
  git commit -m "Test: Auto-Update"
  git push
  ```

- [ ] **Warten**: 30 Sekunden (GitHub Pages Build)

### Update auf iPads testen

**iPad 1:**
- [ ] **App schließen** (nach oben wischen)
- [ ] **Guided Access beenden** (Home 3x → Code)
- [ ] **App neu öffnen**
- [ ] **Update-Meldung**: "🔄 Update verfügbar"?
- [ ] **Auto-Reload**: Nach 2 Sekunden?
- [ ] **Änderung sichtbar**: Browser-Konsole prüfen
- [ ] **Guided Access neu starten**

**iPad 2-4:**
- [ ] Gleicher Test wie iPad 1
- [ ] Alle Updates erfolgreich?

---

## 🎯 Phase 6: Produktiv-Test (10 Min)

### Alle iPads gleichzeitig

- [ ] **Alle 4 iPads** nebeneinander
- [ ] **Spielfeld-Slider** auf iPad 1 bewegen
- [ ] **Prüfen**: Licht in Arena ändert sich?
- [ ] **Prüfen**: Andere iPads zeigen gleichen Wert? (nach 5s)
- [ ] **Tribüne-Slider** auf iPad 2 bewegen
- [ ] **Prüfen**: Synchronisation funktioniert?
- [ ] **Raum-Kachel** auf iPad 3 tippen
- [ ] **Prüfen**: Toggle funktioniert?

### Stress-Test

- [ ] **Mehrere Slider** schnell hintereinander bewegen
- [ ] **Keine Fehler** in Browser-Konsole?
- [ ] **Verbindung** bleibt stabil?
- [ ] **Loading-Overlay** erscheint kurz?

### Offline-Test

- [ ] **WLAN deaktivieren** auf iPad 1
- [ ] **Slider bewegen** → Funktioniert lokal?
- [ ] **Status**: "Offline-Modus"?
- [ ] **WLAN aktivieren**
- [ ] **Prüfen**: Werte werden synchronisiert?

---

## 📊 Phase 7: Monitoring Setup (5 Min)

### GitHub Actions (optional)

- [ ] **Workflow erstellen**: `.github/workflows/test.yml`
- [ ] **HTML-Validierung** aktiviert
- [ ] **JavaScript-Syntax-Check** aktiviert
- [ ] **Badge** in README.md eingefügt

### Logging

- [ ] **Browser-Konsole** auf iPad 1 öffnen:
  - Safari → Entwickler → iPad → Konsole
- [ ] **Fehler-Logging** funktioniert?
- [ ] **API-Requests** sichtbar?

---

## 🔒 Phase 8: Sicherheit (5 Min)

### Passwort-Schutz

- [ ] **Passwort** NICHT in Git committed
- [ ] **.gitignore** enthält `passwords.txt`, `credentials.json`
- [ ] **localStorage** auf iPads verschlüsselt? (iOS-Standard)

### Netzwerk

- [ ] **HTTPS** aktiviert (nicht HTTP!)
- [ ] **Zertifikat** gültig oder akzeptiert
- [ ] **Firewall** erlaubt Port 443
- [ ] **VPN** (falls nötig) konfiguriert

### Zugriff

- [ ] **Guided Access** verhindert App-Verlassen
- [ ] **Code** nur autorisierte Personen kennen
- [ ] **iPad-Passcode** gesetzt (Backup)

---

## 📝 Phase 9: Dokumentation (5 Min)

### Für Betreiber

- [ ] **Kiosk-Code** dokumentiert (sicher aufbewahren!)
- [ ] **Homeserver-Passwort** dokumentiert
- [ ] **Guided Access beenden**: Anleitung erstellt
- [ ] **Troubleshooting**: Kontakte notiert

### Für Entwickler

- [ ] **Object-IDs** dokumentiert (welche ID = welches Licht?)
- [ ] **Grundriss-Quelle** dokumentiert
- [ ] **Kachel-Positionen** dokumentiert
- [ ] **Git-Repository** Zugriff geregelt

---

## 🎉 Phase 10: Go-Live! (1 Min)

### Final-Check

- [ ] **Alle 4 iPads** funktionieren
- [ ] **Kiosk-Modus** aktiv
- [ ] **Auto-Update** getestet
- [ ] **Verbindung** stabil
- [ ] **Dokumentation** vollständig

### Übergabe

- [ ] **Betreiber** eingewiesen
- [ ] **Notfall-Kontakte** übergeben
- [ ] **Wartungsplan** besprochen
- [ ] **Feedback-Kanal** eingerichtet

---

## 🔧 Wartung (Wöchentlich)

### Routine-Checks

- [ ] **iPads** neu starten (1x pro Woche)
- [ ] **Verbindung** prüfen (alle grün?)
- [ ] **Updates** verfügbar? (GitHub prüfen)
- [ ] **Logs** prüfen (Fehler?)

### Monatlich

- [ ] **iOS-Updates** installieren
- [ ] **Cache leeren** (Safari)
- [ ] **Batterie-Gesundheit** prüfen
- [ ] **Backup** der Konfiguration

---

## 📞 Support-Kontakte

**Bei Problemen:**

1. **GitHub Issues**: https://github.com/Jan-Geiger-Networking/pca/issues
2. **Gira Support**: Für Homeserver-Fragen
3. **Apple Support**: Für iPad-Hardware
4. **Entwickler**: [KONTAKT EINTRAGEN]

---

## ✅ Deployment abgeschlossen!

**Datum**: _______________
**Durchgeführt von**: _______________
**Unterschrift**: _______________

**🎉 Alle 4 iPads sind einsatzbereit!**

---

## 📊 Statistik

- **Gesamt-Zeit**: ~75 Minuten
- **iPads konfiguriert**: 4/4
- **Auto-Update**: ✅ Funktioniert
- **Kiosk-Modus**: ✅ Aktiv
- **Verbindung**: ✅ Stabil

**Status**: 🟢 PRODUKTIV
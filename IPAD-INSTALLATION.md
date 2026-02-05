# 📱 iPad Installation & Kiosk-Modus Guide

Schritt-für-Schritt Anleitung für die Installation der Arena-Lichtsteuerung auf 4 iPads.

## 🎯 Übersicht

1. **PWA installieren** (5 Min pro iPad)
2. **Konfigurieren** (2 Min)
3. **Kiosk-Modus** aktivieren (3 Min)
4. **Testen** (2 Min)

**Gesamt:** ~12 Minuten pro iPad

---

## 📱 Teil 1: PWA Installation

### Schritt 1: Safari öffnen

1. **Safari-App** auf dem iPad öffnen
2. **URL eingeben:** 
   ```
   https://jan-geiger-networking.github.io/pca/
   ```
3. **Enter** drücken
4. **Warten** bis Seite vollständig geladen ist

### Schritt 2: Zum Home-Bildschirm hinzufügen

1. **Teilen-Button** tippen (Quadrat mit Pfeil nach oben)
   - Befindet sich in der oberen rechten Ecke
   
2. **Scrollen** bis "Zum Home-Bildschirm"
   
3. **"Zum Home-Bildschirm"** antippen
   
4. **Name bearbeiten:**
   - Standard: "Arena Licht"
   - Optional: "Arena Licht - iPad 1" (für Identifikation)
   
5. **"Hinzufügen"** tippen (oben rechts)

### Schritt 3: App-Icon prüfen

- **Home-Bildschirm** öffnen
- **Icon** sollte sichtbar sein (Lampen-Symbol)
- **Antippen** zum Öffnen

---

## ⚙️ Teil 2: Konfiguration

### Schritt 1: Settings öffnen

1. **App öffnen** vom Home-Bildschirm
2. **⚙️ Button** tippen (oben links)
3. **Settings-Modal** öffnet sich

### Schritt 2: Homeserver-Daten eingeben

**Homeserver IP:**
```
192.168.1.100
```
*(Ihre echte IP-Adresse eintragen)*

**Benutzername:**
```
admin
```

**Passwort:**
```
[IHR-GIRA-PASSWORT]
```

### Schritt 3: Speichern

1. **💾 Speichern** Button tippen
2. **Verbindungsstatus** prüfen:
   - ✅ Grüner Punkt = Verbunden
   - ❌ Roter Punkt = Fehler (Settings nochmal prüfen)

### Schritt 4: Funktionstest

1. **Slider bewegen** (z.B. Spielfeld)
2. **Prüfen:** Licht in der Arena ändert sich?
3. **Raum-Kachel** antippen → Toggle funktioniert?

---

## 🔒 Teil 3: Kiosk-Modus (Guided Access)

**Zweck:** Verhindert versehentliches Verlassen der App

### Schritt 1: Guided Access aktivieren

1. **Einstellungen-App** öffnen
2. **Bedienungshilfen** → **Geführter Zugriff**
3. **Schalter aktivieren** (grün)

### Schritt 2: Code festlegen

1. **"Code-Einstellungen"** tippen
2. **"Geführten Zugriff-Code festlegen"** wählen
3. **Code eingeben** (z.B. `1234`)
4. **Code wiederholen**
5. **Optional:** Face ID/Touch ID aktivieren

### Schritt 3: Optionen konfigurieren

**Empfohlene Einstellungen:**
- ✅ **Zeitlimit:** Aus
- ✅ **Automatische Sperre:** Nie
- ✅ **Ton:** An (für Feedback)
- ✅ **Touch:** An
- ❌ **Bewegung:** Aus
- ❌ **Tastaturen:** Aus

### Schritt 4: Guided Access starten

1. **Arena-App öffnen**
2. **Home-Button 3x schnell drücken**
   - Bei iPad ohne Home-Button: **Seitentaste 3x drücken**
3. **"Geführter Zugriff"** erscheint
4. **Optionen** (unten links):
   - ❌ Touch deaktivieren: Aus
   - ❌ Seitentaste: Aus
   - ❌ Lautstärketasten: Aus
   - ❌ Bewegung: Aus
   - ❌ Tastaturen: Aus
5. **"Starten"** tippen (oben rechts)

### Schritt 5: Guided Access beenden

**Wenn nötig (z.B. für Updates):**

1. **Home-Button 3x drücken**
2. **Code eingeben** (z.B. `1234`)
3. **"Beenden"** tippen

---

## 🎨 Teil 4: Display-Einstellungen

### Helligkeit optimieren

1. **Einstellungen** → **Anzeige & Helligkeit**
2. **Helligkeit:** 80-100% (für gute Sichtbarkeit)
3. **True Tone:** Nach Präferenz
4. **Night Shift:** Aus (für konsistente Farben)

### Auto-Sperre deaktivieren

1. **Einstellungen** → **Anzeige & Helligkeit**
2. **Automatische Sperre:** **Nie**
   - Wichtig für Dauerbetrieb!

### Ausrichtungssperre

1. **Kontrollzentrum** öffnen (von oben rechts wischen)
2. **Ausrichtungssperre** aktivieren (Schloss-Symbol)
3. **Landscape-Modus** einstellen

---

## 🔄 Teil 5: Auto-Update testen

### Update simulieren

1. **Entwickler:** Git Push machen
2. **iPad:** App schließen (nach oben wischen)
3. **Warten:** 30 Sekunden
4. **App neu öffnen**
5. **Prüfen:** "🔄 Update verfügbar" Meldung?
6. **Auto-Reload:** Nach 2 Sekunden

### Manuelles Update

Falls Auto-Update nicht funktioniert:

1. **App komplett schließen**
2. **Safari öffnen**
3. **Einstellungen** → **Safari** → **Verlauf und Websitedaten löschen**
4. **App neu installieren** (Teil 1 wiederholen)

---

## 📋 Checkliste für alle 4 iPads

### iPad 1
- [ ] PWA installiert
- [ ] Homeserver konfiguriert
- [ ] Verbindung erfolgreich
- [ ] Guided Access aktiviert
- [ ] Auto-Sperre: Nie
- [ ] Ausrichtungssperre: Landscape
- [ ] Funktionstest bestanden

### iPad 2
- [ ] PWA installiert
- [ ] Homeserver konfiguriert
- [ ] Verbindung erfolgreich
- [ ] Guided Access aktiviert
- [ ] Auto-Sperre: Nie
- [ ] Ausrichtungssperre: Landscape
- [ ] Funktionstest bestanden

### iPad 3
- [ ] PWA installiert
- [ ] Homeserver konfiguriert
- [ ] Verbindung erfolgreich
- [ ] Guided Access aktiviert
- [ ] Auto-Sperre: Nie
- [ ] Ausrichtungssperre: Landscape
- [ ] Funktionstest bestanden

### iPad 4
- [ ] PWA installiert
- [ ] Homeserver konfiguriert
- [ ] Verbindung erfolgreich
- [ ] Guided Access aktiviert
- [ ] Auto-Sperre: Nie
- [ ] Ausrichtungssperre: Landscape
- [ ] Funktionstest bestanden

---

## 🐛 Troubleshooting

### Problem: "Zum Home-Bildschirm" fehlt

**Lösung:**
- Safari-Einstellungen prüfen
- Private-Modus deaktivieren
- Seite neu laden

### Problem: Verbindung fehlgeschlagen

**Prüfen:**
1. ✅ iPad im gleichen Netzwerk wie Homeserver?
2. ✅ IP-Adresse korrekt?
3. ✅ HTTPS-Zertifikat akzeptiert?

**Lösung:**
- Safari öffnen: `https://[HS-IP]:443`
- Zertifikat manuell akzeptieren
- App neu starten

### Problem: Slider reagiert nicht

**Prüfen:**
1. ✅ Verbindungsstatus grün?
2. ✅ Object-IDs korrekt in `app.js`?
3. ✅ Homeserver erreichbar?

**Lösung:**
- Settings öffnen → Neu verbinden
- Browser-Konsole prüfen (Safari → Entwickler)

### Problem: Guided Access lässt sich nicht starten

**Lösung:**
1. Einstellungen → Bedienungshilfen → Geführter Zugriff
2. Aus- und wieder einschalten
3. Code neu festlegen
4. iPad neu starten

### Problem: Display schaltet sich aus

**Lösung:**
1. Einstellungen → Anzeige & Helligkeit
2. Automatische Sperre: **Nie**
3. Stromversorgung prüfen (Netzteil angeschlossen?)

---

## 💡 Best Practices

### Für Dauerbetrieb

1. **Stromversorgung:** Immer angeschlossen
2. **Helligkeit:** 80% (nicht 100% → Hitze)
3. **Hintergrund-Apps:** Schließen (Speicher freigeben)
4. **iOS-Updates:** Regelmäßig installieren
5. **Neustart:** 1x pro Woche empfohlen

### Für Updates

1. **Guided Access beenden** vor Update
2. **App schließen** (komplett)
3. **30 Sekunden warten**
4. **App neu öffnen** → Auto-Update
5. **Guided Access neu starten**

### Für Wartung

1. **Wöchentlich:** iPad neu starten
2. **Monatlich:** Cache leeren (Safari)
3. **Quartalsweise:** iOS-Update prüfen
4. **Jährlich:** Batterie-Gesundheit prüfen

---

## 📞 Support-Kontakte

**Bei technischen Problemen:**

1. **GitHub Issues:** https://github.com/Jan-Geiger-Networking/pca/issues
2. **Gira Support:** Für Homeserver-Fragen
3. **Apple Support:** Für iPad-Hardware

---

## ✅ Fertig!

Alle 4 iPads sind jetzt:
- ✅ Als Kiosk-App konfiguriert
- ✅ Mit Homeserver verbunden
- ✅ Auto-Update aktiviert
- ✅ Einsatzbereit für die Arena

**🎉 Viel Erfolg mit der Lichtsteuerung!**
# ⚡ Quick Start Guide

**Phoenix Contact Arena - Lichtsteuerung PWA**

Schnellstart in 5 Minuten!

---

## 🎯 Schritt 1: GitHub Repository (2 Min)

```bash
# Repository klonen
git clone https://github.com/Jan-Geiger-Networking/pca.git
cd pca

# GitHub Pages aktivieren
# → GitHub.com → Settings → Pages → Source: main branch
```

**URL:** https://jan-geiger-networking.github.io/pca/

---

## 🔧 Schritt 2: Konfiguration (2 Min)

### Object-IDs eintragen

**Datei:** `app.js` (Zeile 10-14)

```javascript
this.objectIDs = {
    spielfeld: '12345',    // ← Deine Object-ID
    tribuene: '12346',     // ← Deine Object-ID
    sonstige: '12347'      // ← Deine Object-ID
};
```

### Grundriss ersetzen

**Datei:** `arena-grundriss.jpg`
- Ersetze mit deinem Grundriss (1920x1080)
- Dateiname muss exakt sein!

### Pushen

```bash
git add .
git commit -m "Config: Object-IDs und Grundriss"
git push
```

---

## 📱 Schritt 3: iPad Installation (1 Min)

1. **Safari öffnen:** https://jan-geiger-networking.github.io/pca/
2. **Teilen** → **"Zum Home-Bildschirm"**
3. **App öffnen** → **⚙️ Settings**
4. **Eingeben:**
   - IP: `192.168.1.100`
   - User: `admin`
   - Pass: `[DEIN-PASSWORT]`
5. **💾 Speichern**

---

## ✅ Fertig!

**Testen:**
- ✅ Slider bewegen → Licht ändert sich?
- ✅ Kachel klicken → Toggle funktioniert?
- ✅ Status: Verbunden (grüner Punkt)?

**Update-Test:**
```bash
# Änderung machen
echo "// Test" >> app.js

# Pushen
git add app.js
git commit -m "Test"
git push

# iPad: App schließen → Neu öffnen → Update!
```

---

## 📚 Weitere Dokumentation

- **Vollständige Anleitung:** [README.md](README.md)
- **iPad Setup:** [IPAD-INSTALLATION.md](IPAD-INSTALLATION.md)
- **GitHub Setup:** [GITHUB-SETUP.md](GITHUB-SETUP.md)
- **Grundriss:** [ARENA-GRUNDRISS.md](ARENA-GRUNDRISS.md)

---

## 🐛 Probleme?

**Verbindung fehlgeschlagen:**
- IP-Adresse korrekt?
- HTTPS-Zertifikat akzeptiert?
- Safari: `https://[IP]:443` → Zertifikat OK

**Slider reagiert nicht:**
- Object-IDs korrekt in `app.js`?
- Verbindungsstatus grün?

**Update funktioniert nicht:**
- App komplett schließen
- 30 Sekunden warten
- Neu öffnen

---

**🚀 Viel Erfolg!**
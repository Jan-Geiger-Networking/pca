# 🚀 GitHub Setup & Deployment Guide

Komplette Anleitung für das Einrichten des GitHub-Repositories und GitHub Pages.

## 📋 Voraussetzungen

- ✅ GitHub Account
- ✅ Git installiert
- ✅ Terminal/Command Line Zugriff

---

## 🔧 Teil 1: Repository Setup

### Schritt 1: Repository erstellen (falls noch nicht vorhanden)

**Option A: Über GitHub Website**

1. Gehe zu: https://github.com/Jan-Geiger-Networking
2. Klicke **"New"** (grüner Button)
3. **Repository Name:** `pca`
4. **Description:** "Phoenix Contact Arena - Lichtsteuerung PWA"
5. **Public** oder **Private** wählen
6. ❌ **NICHT** "Initialize with README" ankreuzen
7. Klicke **"Create repository"**

**Option B: Über Command Line**

```bash
# Neues Repository auf GitHub erstellen (via GitHub CLI)
gh repo create Jan-Geiger-Networking/pca --public --description "Phoenix Contact Arena PWA"
```

### Schritt 2: Lokales Repository initialisieren

```bash
# In Projekt-Ordner navigieren
cd /pfad/zu/pca

# Git initialisieren
git init

# Alle Dateien hinzufügen
git add .

# Erster Commit
git commit -m "Initial commit: Arena PWA setup"

# Remote hinzufügen
git remote add origin https://github.com/Jan-Geiger-Networking/pca.git

# Branch umbenennen (falls nötig)
git branch -M main

# Pushen
git push -u origin main
```

---

## 🌐 Teil 2: GitHub Pages aktivieren

### Schritt 1: Settings öffnen

1. Gehe zu: https://github.com/Jan-Geiger-Networking/pca
2. Klicke **"Settings"** (oben rechts)
3. Scrolle zu **"Pages"** (linke Sidebar)

### Schritt 2: Source konfigurieren

**Build and deployment:**
- **Source:** Deploy from a branch
- **Branch:** `main`
- **Folder:** `/ (root)`
- Klicke **"Save"**

### Schritt 3: Deployment warten

- **Status:** "Your site is being built..."
- **Dauer:** 30-60 Sekunden
- **Fertig:** "Your site is published at..."

### Schritt 4: URL testen

**Deine URL:**
```
https://jan-geiger-networking.github.io/pca/
```

**Testen:**
1. URL im Browser öffnen
2. Seite sollte laden
3. Settings öffnen (⚙️)
4. Homeserver konfigurieren

---

## 🔄 Teil 3: Workflow für Updates

### Standard-Workflow

```bash
# 1. Änderungen machen (z.B. in app.js)
nano app.js  # oder Editor deiner Wahl

# 2. Status prüfen
git status

# 3. Änderungen hinzufügen
git add .

# 4. Commit mit Beschreibung
git commit -m "Update: Object-IDs angepasst"

# 5. Pushen
git push origin main

# 6. Warten (30 Sekunden)
# GitHub Pages baut automatisch neu

# 7. iPads aktualisieren sich automatisch
```

### Schnell-Update (eine Datei)

```bash
# Datei bearbeiten
nano app.js

# Direkt committen und pushen
git add app.js
git commit -m "Fix: Spielfeld Object-ID korrigiert"
git push
```

### Mehrere Änderungen

```bash
# Alle Änderungen anzeigen
git diff

# Einzelne Dateien hinzufügen
git add app.js
git add style.css
git add index.html

# Oder alle auf einmal
git add .

# Commit mit detaillierter Nachricht
git commit -m "Update: 
- Object-IDs angepasst
- Neue Raum-Kachel hinzugefügt
- Slider-Design verbessert"

# Pushen
git push
```

---

## 🔐 Teil 4: Sicherheit & Best Practices

### .gitignore erstellen

**Wichtig:** Passwörter NICHT committen!

```bash
# .gitignore Datei erstellen
cat > .gitignore << EOF
# Lokale Konfiguration
config.local.js

# Passwörter
passwords.txt
credentials.json

# macOS
.DS_Store

# Windows
Thumbs.db

# Editor
.vscode/
.idea/

# Logs
*.log
EOF

# Committen
git add .gitignore
git commit -m "Add .gitignore"
git push
```

### Secrets für Passwörter

**Für CI/CD (optional):**

1. Repository → **Settings** → **Secrets and variables** → **Actions**
2. **New repository secret**
3. **Name:** `HOMESERVER_PASSWORD`
4. **Value:** `[IHR-PASSWORT]`
5. **Add secret**

**In Code verwenden:**
```javascript
// Nur für Build-Prozesse, nicht für Client-Side!
const password = process.env.HOMESERVER_PASSWORD;
```

### Branch Protection (optional)

**Für Team-Arbeit:**

1. Settings → **Branches**
2. **Add branch protection rule**
3. **Branch name pattern:** `main`
4. Aktivieren:
   - ✅ Require pull request reviews
   - ✅ Require status checks to pass
5. **Create**

---

## 📊 Teil 5: Monitoring & Analytics

### GitHub Actions (optional)

**Automatische Tests bei jedem Push:**

```yaml
# .github/workflows/test.yml
name: Test PWA

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Validate HTML
        run: |
          npm install -g html-validator-cli
          html-validator index.html
      - name: Check Service Worker
        run: |
          node -c sw.js
```

### Deployment Status Badge

**In README.md einfügen:**

```markdown
![Deploy Status](https://github.com/Jan-Geiger-Networking/pca/actions/workflows/pages/pages-build-deployment/badge.svg)
```

---

## 🐛 Teil 6: Troubleshooting

### Problem: Push wird abgelehnt

**Fehler:**
```
! [rejected]        main -> main (fetch first)
```

**Lösung:**
```bash
# Remote-Änderungen holen
git pull origin main --rebase

# Erneut pushen
git push origin main
```

### Problem: GitHub Pages zeigt 404

**Prüfen:**
1. ✅ Pages aktiviert? (Settings → Pages)
2. ✅ Branch `main` ausgewählt?
3. ✅ Folder `/ (root)` ausgewählt?
4. ✅ `index.html` im Root-Verzeichnis?

**Lösung:**
```bash
# Dateistruktur prüfen
ls -la

# index.html muss im Root sein
# Nicht in Unterordner!
```

### Problem: Änderungen werden nicht angezeigt

**Ursachen:**
1. Browser-Cache
2. Service Worker cached alte Version
3. GitHub Pages noch nicht fertig

**Lösung:**
```bash
# 1. Deployment-Status prüfen
# GitHub → Actions → Letzter Workflow

# 2. Hard-Refresh im Browser
# Chrome/Safari: Cmd+Shift+R (Mac) oder Ctrl+Shift+R (Windows)

# 3. Service Worker neu registrieren
# Browser-Konsole: 
navigator.serviceWorker.getRegistrations().then(r => r.forEach(reg => reg.unregister()))
```

### Problem: Merge-Konflikt

**Fehler:**
```
CONFLICT (content): Merge conflict in app.js
```

**Lösung:**
```bash
# 1. Konflikt-Datei öffnen
nano app.js

# 2. Konflikt-Marker finden
<<<<<<< HEAD
// Deine Änderungen
=======
// Remote-Änderungen
>>>>>>> origin/main

# 3. Manuell auflösen (eine Version wählen)

# 4. Marker entfernen und speichern

# 5. Committen
git add app.js
git commit -m "Resolve merge conflict"
git push
```

---

## 📝 Teil 7: Commit-Nachrichten Best Practices

### Gute Commit-Nachrichten

```bash
# ✅ Gut: Klar und beschreibend
git commit -m "Fix: Spielfeld-Slider reagiert nicht auf Touch"
git commit -m "Add: Neue Raum-Kachel für VIP-Bereich"
git commit -m "Update: Object-IDs für alle Dimmer"
git commit -m "Refactor: Service Worker Cache-Strategie verbessert"

# ❌ Schlecht: Zu vage
git commit -m "Fix"
git commit -m "Update"
git commit -m "Changes"
```

### Commit-Typen

- **Fix:** Bugfix
- **Add:** Neue Funktion
- **Update:** Bestehende Funktion verbessert
- **Remove:** Code entfernt
- **Refactor:** Code umstrukturiert (keine Funktionsänderung)
- **Docs:** Dokumentation
- **Style:** Formatierung, keine Code-Änderung

---

## 🔄 Teil 8: Rollback (Änderungen rückgängig)

### Letzten Commit rückgängig

```bash
# Commit rückgängig, Änderungen behalten
git reset --soft HEAD~1

# Commit UND Änderungen rückgängig
git reset --hard HEAD~1

# Force-Push (Vorsicht!)
git push --force origin main
```

### Zu bestimmtem Commit zurück

```bash
# Commit-Historie anzeigen
git log --oneline

# Zu Commit zurück (z.B. abc1234)
git reset --hard abc1234

# Force-Push
git push --force origin main
```

### Einzelne Datei wiederherstellen

```bash
# Datei aus letztem Commit
git checkout HEAD -- app.js

# Datei aus bestimmtem Commit
git checkout abc1234 -- app.js

# Committen
git add app.js
git commit -m "Revert: app.js auf vorherige Version"
git push
```

---

## ✅ Checkliste: Repository Setup

- [ ] Repository erstellt
- [ ] Lokales Git initialisiert
- [ ] Alle Dateien committed
- [ ] Remote hinzugefügt
- [ ] Gepusht zu GitHub
- [ ] GitHub Pages aktiviert
- [ ] URL funktioniert
- [ ] .gitignore erstellt
- [ ] Erste Änderung getestet
- [ ] iPads können updaten

---

## 🎯 Fertig!

Dein Repository ist jetzt:
- ✅ Auf GitHub gehostet
- ✅ GitHub Pages aktiviert
- ✅ Auto-Deployment konfiguriert
- ✅ Bereit für Updates

**Workflow:**
```
Änderung machen → git add → git commit → git push → 30s warten → iPads updaten
```

**🚀 Viel Erfolg!**
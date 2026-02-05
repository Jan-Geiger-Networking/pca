// Phoenix Contact Arena - Lichtsteuerung PWA
// GitHub: https://github.com/Jan-Geiger-Networking/pca.git

class ArenaLightControl {
    constructor() {
        this.config = {
            hsIP: '',
            hsUser: 'admin',
            hsPass: '',
            hsPort: 443,
            hsProtocol: 'https'
        };
        
        this.objectIDs = {
            spielfeld: 'SPIELFELD-ID',
            tribuene: 'TRIBUENE-ID',
            sonstige: 'SONSTIGES-ID'
        };
        
        this.isConnected = false;
        this.updateInterval = null;
        this.requestInProgress = false;
        
        this.init();
    }

    init() {
        this.loadSettings();
        this.initializeUI();
        this.registerServiceWorker();
        this.checkForUpdates();
        this.startConnection();
    }

    // Service Worker registrieren
    async registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            try {
                const registration = await navigator.serviceWorker.register('sw.js');
                console.log('✅ Service Worker registriert:', registration);
                
                // Update-Check
                registration.addEventListener('updatefound', () => {
                    const newWorker = registration.installing;
                    newWorker.addEventListener('statechange', () => {
                        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                            this.showUpdateNotification();
                        }
                    });
                });
            } catch (error) {
                console.error('❌ Service Worker Fehler:', error);
            }
        }
    }

    // Update-Benachrichtigung
    showUpdateNotification() {
        const updateStatus = document.getElementById('updateStatus');
        updateStatus.innerHTML = '🔄 Update verfügbar! Seite neu laden...';
        updateStatus.style.background = 'rgba(76, 175, 80, 0.3)';
        updateStatus.style.padding = '10px';
        updateStatus.style.borderRadius = '8px';
        
        setTimeout(() => {
            window.location.reload();
        }, 2000);
    }

    // Auto-Update Check (alle 30 Sekunden)
    checkForUpdates() {
        setInterval(async () => {
            if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
                const registration = await navigator.serviceWorker.getRegistration();
                if (registration) {
                    registration.update();
                }
            }
        }, 30000);
    }

    // Einstellungen laden
    loadSettings() {
        const savedIP = localStorage.getItem('arena-hs-ip');
        const savedUser = localStorage.getItem('arena-hs-user');
        const savedPass = localStorage.getItem('arena-hs-pass');
        
        if (savedIP) {
            this.config.hsIP = savedIP;
            document.getElementById('hsIP').value = savedIP;
        }
        if (savedUser) {
            this.config.hsUser = savedUser;
            document.getElementById('hsUser').value = savedUser;
        }
        if (savedPass) {
            this.config.hsPass = savedPass;
            document.getElementById('hsPass').value = savedPass;
        }
    }

    // Einstellungen speichern
    saveSettings() {
        this.config.hsIP = document.getElementById('hsIP').value;
        this.config.hsUser = document.getElementById('hsUser').value;
        this.config.hsPass = document.getElementById('hsPass').value;
        
        localStorage.setItem('arena-hs-ip', this.config.hsIP);
        localStorage.setItem('arena-hs-user', this.config.hsUser);
        localStorage.setItem('arena-hs-pass', this.config.hsPass);
        
        this.closeModal();
        this.startConnection();
    }

    // UI initialisieren
    initializeUI() {
        // Settings Modal
        document.getElementById('settingsBtn').addEventListener('click', () => {
            document.getElementById('settingsModal').classList.add('active');
        });

        document.getElementById('saveSettings').addEventListener('click', () => {
            this.saveSettings();
        });

        document.getElementById('cancelSettings').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('settingsModal').addEventListener('click', (e) => {
            if (e.target.id === 'settingsModal') {
                this.closeModal();
            }
        });

        // Raum-Kacheln
        document.querySelectorAll('.room-tile').forEach(tile => {
            tile.addEventListener('click', (e) => {
                const room = e.target.dataset.room;
                this.toggleRoom(room, tile);
            });
        });

        // Sliders
        document.querySelectorAll('.slider').forEach(slider => {
            slider.addEventListener('input', (e) => {
                this.updateSliderDisplay(e.target);
            });

            slider.addEventListener('change', (e) => {
                const objectId = e.target.dataset.objectId;
                const value = parseInt(e.target.value);
                this.setLightValue(objectId, value);
            });

            // Initial display
            this.updateSliderDisplay(slider);
        });

        // Keyboard Shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    // Slider-Anzeige aktualisieren
    updateSliderDisplay(slider) {
        const value = slider.value;
        const percentage = value;
        
        const id = slider.id.replace('slider-', '');
        const progressBar = document.getElementById(`progress-${id}`);
        const valueDisplay = document.getElementById(`value-${id}`);
        
        if (progressBar) {
            progressBar.style.width = percentage + '%';
        }
        
        if (valueDisplay) {
            valueDisplay.textContent = value + '%';
        }
    }

    // Modal schließen
    closeModal() {
        document.getElementById('settingsModal').classList.remove('active');
    }

    // Loading anzeigen/verstecken
    showLoading(show) {
        const overlay = document.getElementById('loadingOverlay');
        if (show) {
            overlay.classList.add('active');
        } else {
            overlay.classList.remove('active');
        }
    }

    // Verbindung starten
    async startConnection() {
        if (!this.config.hsIP || !this.config.hsPass) {
            this.updateConnectionStatus(false, 'Keine Konfiguration');
            return;
        }

        this.updateConnectionStatus(false, 'Verbinde...');
        
        try {
            await this.testConnection();
            this.isConnected = true;
            this.updateConnectionStatus(true, 'Verbunden');
            this.startUpdateTimer();
        } catch (error) {
            this.isConnected = false;
            this.updateConnectionStatus(false, 'Verbindung fehlgeschlagen');
            console.error('Connection error:', error);
        }
    }

    // Verbindung testen
    async testConnection() {
        const url = `${this.config.hsProtocol}://${this.config.hsIP}:${this.config.hsPort}/api/status`;
        const auth = btoa(`${this.config.hsUser}:${this.config.hsPass}`);
        
        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Authorization': `Basic ${auth}`,
                'Accept': 'application/json'
            }
        });
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        
        return response.json();
    }

    // Lichtwert setzen
    async setLightValue(objectId, value) {
        if (!this.isConnected || this.requestInProgress) return;
        
        this.requestInProgress = true;
        this.showLoading(true);
        
        try {
            const url = `${this.config.hsProtocol}://${this.config.hsIP}:${this.config.hsPort}/api/objects/${objectId}/value`;
            const auth = btoa(`${this.config.hsUser}:${this.config.hsPass}`);
            
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Authorization': `Basic ${auth}`,
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({ value: value })
            });
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            
            console.log(`✅ Wert gesetzt: ${objectId} = ${value}%`);
            
        } catch (error) {
            console.error('❌ Fehler beim Setzen:', error);
            this.updateConnectionStatus(false, 'Fehler beim Senden');
            
            // Offline-Modus: Wert lokal speichern
            this.saveOfflineValue(objectId, value);
        } finally {
            this.requestInProgress = false;
            this.showLoading(false);
        }
    }

    // Raum togglen
    async toggleRoom(room, tileElement) {
        const isActive = tileElement.classList.contains('active');
        const newState = !isActive;
        
        tileElement.classList.toggle('active');
        
        // Hier würde die echte API-Anfrage kommen
        console.log(`Raum ${room}: ${newState ? 'AN' : 'AUS'}`);
        
        // Beispiel: Raum-spezifische Object-ID verwenden
        // await this.setLightValue(`RAUM-${room}-ID`, newState ? 100 : 0);
    }

    // Lichtwert abrufen
    async getLightValue(objectId) {
        if (!this.isConnected) return null;
        
        try {
            const url = `${this.config.hsProtocol}://${this.config.hsIP}:${this.config.hsPort}/api/objects/${objectId}/value`;
            const auth = btoa(`${this.config.hsUser}:${this.config.hsPass}`);
            
            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Authorization': `Basic ${auth}`,
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                const data = await response.json();
                return data.value;
            }
        } catch (error) {
            console.error(`Fehler beim Abrufen von ${objectId}:`, error);
        }
        
        return null;
    }

    // Update-Timer starten
    startUpdateTimer() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
        }

        // Alle 5 Sekunden aktualisieren
        this.updateInterval = setInterval(() => {
            this.updateAllValues();
        }, 5000);
    }

    // Alle Werte aktualisieren
    async updateAllValues() {
        if (!this.isConnected || this.requestInProgress) return;

        try {
            // Spielfeld
            const spielfeldValue = await this.getLightValue(this.objectIDs.spielfeld);
            if (spielfeldValue !== null) {
                const slider = document.getElementById('slider-spielfeld');
                slider.value = spielfeldValue;
                this.updateSliderDisplay(slider);
            }

            // Tribüne
            const tribueneValue = await this.getLightValue(this.objectIDs.tribuene);
            if (tribueneValue !== null) {
                const slider = document.getElementById('slider-tribuene');
                slider.value = tribueneValue;
                this.updateSliderDisplay(slider);
            }

            // Sonstige
            const sonstigeValue = await this.getLightValue(this.objectIDs.sonstige);
            if (sonstigeValue !== null) {
                const slider = document.getElementById('slider-sonstige');
                slider.value = sonstigeValue;
                this.updateSliderDisplay(slider);
            }
        } catch (error) {
            console.error('Update-Fehler:', error);
        }
    }

    // Verbindungsstatus aktualisieren
    updateConnectionStatus(connected, message) {
        const statusElement = document.getElementById('connectionStatus');
        const dot = statusElement.querySelector('.status-dot');
        const text = statusElement.querySelector('.status-text');
        
        if (connected) {
            dot.classList.add('connected');
            text.textContent = message;
        } else {
            dot.classList.remove('connected');
            text.textContent = message;
        }
    }

    // Offline-Wert speichern
    saveOfflineValue(objectId, value) {
        const offlineData = JSON.parse(localStorage.getItem('arena-offline-data') || '{}');
        offlineData[objectId] = {
            value: value,
            timestamp: Date.now()
        };
        localStorage.setItem('arena-offline-data', JSON.stringify(offlineData));
        console.log('💾 Offline gespeichert:', objectId, value);
    }

    // Offline-Werte synchronisieren
    async syncOfflineValues() {
        const offlineData = JSON.parse(localStorage.getItem('arena-offline-data') || '{}');
        
        for (const [objectId, data] of Object.entries(offlineData)) {
            try {
                await this.setLightValue(objectId, data.value);
                delete offlineData[objectId];
            } catch (error) {
                console.error('Sync-Fehler:', objectId, error);
            }
        }
        
        localStorage.setItem('arena-offline-data', JSON.stringify(offlineData));
    }
}

// App starten
document.addEventListener('DOMContentLoaded', () => {
    window.arenaControl = new ArenaLightControl();
});

// Online/Offline Events
window.addEventListener('online', () => {
    console.log('🌐 Online');
    if (window.arenaControl) {
        window.arenaControl.startConnection();
        window.arenaControl.syncOfflineValues();
    }
});

window.addEventListener('offline', () => {
    console.log('📴 Offline');
    if (window.arenaControl) {
        window.arenaControl.updateConnectionStatus(false, 'Offline-Modus');
    }
});
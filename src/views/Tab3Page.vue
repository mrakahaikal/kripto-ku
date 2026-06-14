<script setup lang="ts">
import { 
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonList, IonItem, IonLabel, 
  IonIcon, IonToggle, IonSelect, IonSelectOption, IonButton, IonAlert, IonListHeader
} from '@ionic/vue';
import { ref } from 'vue';
import { 
  refreshCircleOutline, 
  layersOutline, 
  trashOutline, 
  refreshOutline, 
  informationCircleOutline,
  logoGithub,
  codeSlashOutline,
  walletOutline,
  starOutline,
  globeOutline
} from 'ionicons/icons';
import { useSettings } from '@/composables/useSettings';
import { useCoin } from '@/composables/useCoin';

const { settings, updateSettings, resetToDefaults } = useSettings();
const { clearWatchlist, resetPortfolio, wipeAllData } = useCoin();

const showAlert = ref(false);
const alertHeader = ref('');
const alertMessage = ref('');
const alertHandler = ref<() => void>(() => {});

const triggerAlert = (header: string, message: string, handler: () => void) => {
  alertHeader.value = header;
  alertMessage.value = message;
  alertHandler.value = handler;
  showAlert.value = true;
};

const handleWipeData = () => {
  wipeAllData();
  resetToDefaults();
  window.location.reload();
};

const appVersion = 'v1.2.0 Pulse Edition';
</script>

<template>
  <ion-page>
    <ion-header :translucent="true" class="cyber-header">
      <ion-toolbar>
        <ion-title>App <span class="accent">Settings</span></ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-list lines="full" class="settings-list">
        <ion-list-header>
          <ion-label>Appearance & Display</ion-label>
        </ion-list-header>

        <ion-item class="glass-item">
          <ion-icon slot="start" :icon="globeOutline"></ion-icon>
          <ion-label>Currency</ion-label>
          <ion-select v-model="settings.currency" interface="popover">
            <ion-select-option value="USD">USD ($)</ion-select-option>
            <ion-select-option value="IDR">IDR (Rp)</ion-select-option>
            <ion-select-option value="EUR">EUR (€)</ion-select-option>
          </ion-select>
        </ion-item>

        <ion-item class="glass-item">
          <ion-icon slot="start" :icon="layersOutline"></ion-icon>
          <ion-label>Compact Mode</ion-label>
          <ion-toggle 
            :checked="settings.compactMode" 
            @ionChange="settings.compactMode = $event.detail.checked"
          ></ion-toggle>
        </ion-item>

        <ion-item class="glass-item">
          <ion-icon slot="start" :icon="refreshCircleOutline"></ion-icon>
          <ion-label>Default Timeframe</ion-label>
          <ion-select v-model="settings.defaultTimeframe" interface="popover">
            <ion-select-option value="1h">1 Hour</ion-select-option>
            <ion-select-option value="24h">24 Hours</ion-select-option>
            <ion-select-option value="7d">7 Days</ion-select-option>
          </ion-select>
        </ion-item>
      </ion-list>

      <ion-list lines="full" class="settings-list">
        <ion-list-header>
          <ion-label>App Preferences</ion-label>
        </ion-list-header>

        <ion-item class="glass-item">
          <ion-icon slot="start" :icon="refreshOutline"></ion-icon>
          <ion-label>Auto-Refresh Rate</ion-label>
          <ion-select v-model="settings.refreshRate" interface="popover">
            <ion-select-option :value="15000">15 Seconds</ion-select-option>
            <ion-select-option :value="30000">30 Seconds</ion-select-option>
            <ion-select-option :value="60000">1 Minute</ion-select-option>
            <ion-select-option :value="0">Manual Only</ion-select-option>
          </ion-select>
        </ion-item>
      </ion-list>

      <ion-list lines="full" class="settings-list">
        <ion-list-header>
          <ion-label>Data Management</ion-label>
        </ion-list-header>

        <ion-item class="glass-item" button @click="triggerAlert('Clear Watchlist', 'Are you sure you want to remove all favorite coins?', clearWatchlist)">
          <ion-icon slot="start" :icon="starOutline" color="warning"></ion-icon>
          <ion-label>Clear Watchlist</ion-label>
        </ion-item>

        <ion-item class="glass-item" button @click="triggerAlert('Reset Portfolio', 'This will delete all your tracked holdings. Continue?', resetPortfolio)">
          <ion-icon slot="start" :icon="walletOutline" color="primary"></ion-icon>
          <ion-label>Reset Portfolio</ion-label>
        </ion-item>

        <ion-item class="glass-item" button @click="triggerAlert('Wipe All Data', 'DANGER: This will delete everything and reset the app. Reload required.', handleWipeData)">
          <ion-icon slot="start" :icon="trashOutline" color="danger"></ion-icon>
          <ion-label color="danger">Wipe All App Data</ion-label>
        </ion-item>
      </ion-list>

      <ion-list lines="full" class="settings-list">
        <ion-list-header>
          <ion-label>About KriptoKu</ion-label>
        </ion-list-header>

        <ion-item class="glass-item">
          <ion-icon slot="start" :icon="informationCircleOutline"></ion-icon>
          <ion-label>
            <h3>Version</h3>
            <p>{{ appVersion }}</p>
          </ion-label>
        </ion-item>

        <ion-item class="glass-item" href="https://api.coinlore.net/" target="_blank">
          <ion-icon slot="start" :icon="codeSlashOutline"></ion-icon>
          <ion-label>
            <h3>Data Provider</h3>
            <p>Powered by CoinLore API</p>
          </ion-label>
        </ion-item>

        <ion-item class="glass-item" href="https://github.com" target="_blank">
          <ion-icon slot="start" :icon="logoGithub"></ion-icon>
          <ion-label>Developer Profile</ion-label>
        </ion-item>
      </ion-list>

      <div class="footer-note">
        <p>Stay Pulsed with KriptoKu</p>
      </div>

      <ion-alert
        :is-open="showAlert"
        :header="alertHeader"
        :message="alertMessage"
        :buttons="[
          { text: 'Cancel', role: 'cancel' },
          { text: 'Confirm', handler: alertHandler }
        ]"
        @didDismiss="showAlert = false"
      ></ion-alert>
    </ion-content>
  </ion-page>
</template>

<style scoped>
ion-content { --background: var(--cyber-bg); }

.cyber-header ion-toolbar { 
  --background: rgba(10, 11, 13, 0.8); 
  --border-color: var(--glass-border); 
  backdrop-filter: var(--glass-blur); 
}

.accent { 
  color: var(--cyber-accent); 
  text-shadow: 0 0 15px var(--cyber-accent-glow); 
}

.settings-list {
  background: transparent;
  margin-top: 8px;
  margin-bottom: 16px;
}

ion-list-header {
  --color: var(--cyber-accent);
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  padding-bottom: 8px;
}

.glass-item {
  --background: var(--glass-bg);
  --color: var(--text-primary);
  --border-color: var(--glass-border);
  margin-bottom: 1px;
}

.glass-item:hover {
  --background: var(--glass-bg-hover);
}

.glass-item ion-icon {
  font-size: 1.2rem;
}

ion-select {
  --placeholder-color: var(--text-muted);
  color: var(--cyber-accent);
  font-weight: 600;
}

ion-toggle {
  --handle-background-checked: var(--cyber-accent);
  --track-background-checked: var(--cyber-accent-glow);
}

h3 { font-size: 0.95rem; font-weight: 600; margin: 0; }
p { font-size: 0.8rem; color: var(--text-secondary); margin: 2px 0 0; }

.footer-note {
  margin: 40px 0;
  text-align: center;
  color: var(--text-muted);
  font-size: 0.75rem;
  letter-spacing: 2px;
  text-transform: uppercase;
}
</style>

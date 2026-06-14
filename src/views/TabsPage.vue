<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet></ion-router-outlet>
      <ion-tab-bar slot="bottom" class="cyber-tab-bar">
        <ion-tab-button tab="tab1" href="/tabs/tab1">
          <ion-icon aria-hidden="true" :icon="statsChartOutline" />
          <ion-label>Markets</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab2" href="/tabs/tab2">
          <ion-icon aria-hidden="true" :icon="starOutline" />
          <ion-label>Watchlist</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab3" href="/tabs/tab3">
          <ion-icon aria-hidden="true" :icon="settingsOutline" />
          <ion-label>Settings</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-page>
</template>

<script setup lang="ts">
import { IonTabBar, IonTabButton, IonTabs, IonLabel, IonIcon, IonPage, IonRouterOutlet } from '@ionic/vue';
import { statsChartOutline, starOutline, settingsOutline } from 'ionicons/icons';
</script>

<style scoped>
.cyber-tab-bar {
  --background: var(--cyber-bg);
  --border-color: var(--glass-border);
  border-top: 1px solid var(--border-color);
  backdrop-filter: var(--glass-blur);
}

ion-tab-button {
  --color: var(--text-muted);
  --color-selected: var(--cyber-accent);
  transition: var(--transition-smooth);
}

ion-label {
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
</style>

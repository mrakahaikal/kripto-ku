<script setup lang="ts">
import { 
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonRefresher, IonRefresherContent,
  IonList, IonIcon, IonButton, IonModal, onIonViewWillEnter, onIonViewWillLeave
} from '@ionic/vue';
import { ref, computed } from 'vue';
import { starOutline } from 'ionicons/icons';
import { useCoin } from "@/composables/useCoin";
import { useSettings } from "@/composables/useSettings";
import type { CoinTicker } from '@/types/coin';
import CoinCard from '@/components/CoinCard.vue';
import CoinDetail from '@/components/CoinDetail.vue';

const { 
  fetchCoins, toggleWatchlist, updatePortfolio, startAutoRefresh, stopAutoRefresh,
  coins, watchlist, portfolio 
} = useCoin();

const { settings } = useSettings();

// Detail Modal State
const selectedCoin = ref<CoinTicker | null>(null);
const isModalOpen = ref(false);

const favoriteCoins = computed(() => {
  return coins.value.filter(c => watchlist.value.includes(c.id));
});

const handleRefresh = async (event: any) => {
  await fetchCoins(0, 500, false); 
  event.target.complete();
};

const openDetail = (coin: CoinTicker) => {
  selectedCoin.value = coin;
  isModalOpen.value = true;
};

onIonViewWillEnter(() => {
  fetchCoins(0, 500, false);
  if (settings.value.refreshRate > 0) {
    startAutoRefresh(settings.value.refreshRate);
  }
});

onIonViewWillLeave(() => {
  stopAutoRefresh();
});
</script>

<template>
  <ion-page>
    <ion-header :translucent="true" class="cyber-header">
      <ion-toolbar>
        <ion-title>My <span class="accent">Watchlist</span></ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-refresher slot="fixed" @ionRefresh="handleRefresh"><ion-refresherContent></ion-refresherContent></ion-refresher>

      <div v-if="favoriteCoins.length === 0" class="placeholder-container">
        <ion-icon :icon="starOutline" class="placeholder-icon"></ion-icon>
        <h2>Your Watchlist is Empty</h2>
        <p>Start following coins from the Market tab to track them here.</p>
        <ion-button fill="outline" color="primary" router-link="/tabs/tab1">Explore Markets</ion-button>
      </div>

      <ion-list v-else class="coin-list">
        <CoinCard 
          v-for="coin in favoriteCoins" 
          :key="coin.id" 
          :coin="coin" 
          :timeframe="settings.defaultTimeframe"
          :class="{ 'compact': settings.compactMode }"
          @click="openDetail"
        />
      </ion-list>
    </ion-content>

    <ion-modal :is-open="isModalOpen" @didDismiss="isModalOpen = false" :initial-breakpoint="0.85" :breakpoints="[0, 0.85]" class="cyber-modal">
      <CoinDetail v-if="selectedCoin" :coin="selectedCoin" :isFavorite="watchlist.includes(selectedCoin.id)" :holding="portfolio[selectedCoin.id] || 0" @toggleFavorite="toggleWatchlist" @updateHolding="updatePortfolio" />
    </ion-modal>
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

.coin-list { background: transparent; padding: 16px; }

.compact {
  transform: scale(0.92);
  margin-bottom: 4px !important;
}

.placeholder-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 80%;
  text-align: center;
  padding: 24px;
  color: var(--text-primary);
}

.placeholder-icon {
  font-size: 5rem;
  color: var(--cyber-accent);
  margin-bottom: 24px;
  opacity: 0.2;
}

h2 { font-weight: 700; margin-bottom: 8px; }
p { color: var(--text-secondary); margin-bottom: 32px; font-size: 0.9rem; }

.cyber-modal { --background: var(--cyber-bg); --border-radius: 32px 32px 0 0; }
</style>

<script setup lang="ts">
import { 
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonRefresher, IonRefresherContent,
  IonList, IonItem, IonSkeletonText, IonIcon, IonButtons, IonButton, IonSearchbar,
  IonSegment, IonSegmentButton, IonLabel, IonPopover, IonRadioGroup, IonRadio, IonInfiniteScroll,
  IonInfiniteScrollContent, IonModal, onIonViewWillEnter, onIonViewWillLeave
} from '@ionic/vue';
import { ref, computed, watch } from 'vue';
import { refreshOutline, statsChartOutline, filterOutline, walletOutline, trendingUpOutline, trendingDownOutline } from 'ionicons/icons';
import { useCoin } from "@/composables/useCoin";
import { useSettings } from "@/composables/useSettings";
import type { CoinTicker } from '@/types/coin';
import CoinCard from '@/components/CoinCard.vue';
import CoinDetail from '@/components/CoinDetail.vue';

const { 
  fetchCoins, fetchGlobalStats, toggleWatchlist, updatePortfolio, 
  startAutoRefresh, stopAutoRefresh, coins, globalStats, loading, error, watchlist, portfolio 
} = useCoin();

const { settings } = useSettings();

const searchQuery = ref('');
const selectedTimeframe = ref<'1h' | '24h' | '7d'>(settings.value.defaultTimeframe);
const sortBy = ref<'rank' | 'gainers' | 'losers'>('rank');

const selectedCoin = ref<CoinTicker | null>(null);
const isModalOpen = ref(false);

const handleRefresh = async (event: any) => {
  await Promise.all([fetchCoins(0, 100, false), fetchGlobalStats()]);
  event.target.complete();
};

const handleLoadMore = async (event: any) => {
  if (coins.value.length >= (globalStats.value?.coins_count || 10000)) {
    event.target.disabled = true;
    return;
  }
  await fetchCoins(coins.value.length, 100, true);
  event.target.complete();
};

const openDetail = (coin: CoinTicker) => {
  selectedCoin.value = coin;
  isModalOpen.value = true;
};

const processedCoins = computed(() => {
  let result = [...coins.value];
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(c => c.name.toLowerCase().includes(query) || c.symbol.toLowerCase().includes(query));
  }
  result.sort((a, b) => {
    const getVal = (c: any) => {
      if (selectedTimeframe.value === '1h') return parseFloat(c.percent_change_1h);
      if (selectedTimeframe.value === '7d') return parseFloat(c.percent_change_7d);
      return parseFloat(c.percent_change_24h);
    };
    if (sortBy.value === 'gainers') return getVal(b) - getVal(a);
    if (sortBy.value === 'losers') return getVal(a) - getVal(b);
    return a.rank - b.rank;
  });
  return result;
});

const portfolioTotal = computed(() => {
  return Object.entries(portfolio.value).reduce((total, [id, amount]) => {
    const coin = coins.value.find(c => c.id === id);
    return total + (coin ? amount * parseFloat(coin.price_usd) : 0);
  }, 0);
});

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('en-US', { 
    style: 'currency', 
    currency: settings.value.currency, 
    notation: 'compact' 
  }).format(val);
};

watch(() => settings.value.refreshRate, (newRate) => {
  if (newRate > 0) startAutoRefresh(newRate);
  else stopAutoRefresh();
});

onIonViewWillEnter(() => {
  fetchCoins();
  fetchGlobalStats();
  if (settings.value.refreshRate > 0) startAutoRefresh(settings.value.refreshRate);
});

onIonViewWillLeave(() => {
  stopAutoRefresh();
});
</script>

<template>
  <ion-page>
    <ion-header :translucent="true" class="cyber-header">
      <ion-toolbar>
        <ion-title>KriptoKu <span class="accent">Pulse</span></ion-title>
        <ion-buttons slot="end">
          <ion-button id="sort-trigger"><ion-icon :icon="filterOutline" :color="sortBy !== 'rank' ? 'primary' : ''"></ion-icon></ion-button>
          <ion-button @click="fetchCoins(0, 100, false)"><ion-icon :icon="refreshOutline" :class="{ 'spinning': loading }"></ion-icon></ion-button>
        </ion-buttons>

        <ion-popover trigger="sort-trigger" trigger-action="click" class="cyber-popover">
          <ion-content>
            <ion-list lines="none" class="popover-list">
              <ion-radio-group v-model="sortBy">
                <ion-item button @click="sortBy = 'rank'"><ion-label>Rank</ion-label><ion-radio slot="end" value="rank"></ion-radio></ion-item>
                <ion-item button @click="sortBy = 'gainers'"><ion-label>Top Gainers</ion-label><ion-radio slot="end" value="gainers"></ion-radio></ion-item>
                <ion-item button @click="sortBy = 'losers'"><ion-label>Top Losers</ion-label><ion-radio slot="end" value="losers"></ion-radio></ion-item>
              </ion-radio-group>
            </ion-list>
          </ion-content>
        </ion-popover>
      </ion-toolbar>
      
      <ion-toolbar class="search-toolbar">
        <ion-searchbar v-model="searchQuery" placeholder="Search coin..." class="cyber-searchbar" animated></ion-searchbar>
      </ion-toolbar>

      <ion-toolbar class="timeframe-toolbar">
        <ion-segment v-model="selectedTimeframe" class="cyber-segment">
          <ion-segment-button value="1h"><ion-label>1H</ion-label></ion-segment-button>
          <ion-segment-button value="24h"><ion-label>24H</ion-label></ion-segment-button>
          <ion-segment-button value="7d"><ion-label>7D</ion-label></ion-segment-button>
        </ion-segment>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-refresher slot="fixed" @ionRefresh="handleRefresh"><ion-refresherContent></ion-refresherContent></ion-refresher>

      <div class="dashboard-grid">
        <div class="dash-card portfolio-card">
          <div class="card-label"><ion-icon :icon="walletOutline"></ion-icon> Portfolio Balance</div>
          <div class="card-value">{{ formatCurrency(portfolioTotal) }}</div>
          <div class="card-footer" v-if="portfolioTotal > 0">Live market valuation</div>
        </div>
        <div class="dash-card global-card" v-if="globalStats">
          <div class="card-label">Global Market Cap</div>
          <div class="card-value">{{ formatCurrency(globalStats.total_mcap) }}</div>
          <div class="card-footer" :class="parseFloat(globalStats.mcap_change) >= 0 ? 'up' : 'down'">
            <ion-icon :icon="parseFloat(globalStats.mcap_change) >= 0 ? trendingUpOutline : trendingDownOutline"></ion-icon>
            {{ globalStats.mcap_change }}% (24h)
          </div>
        </div>
      </div>

      <div class="market-mini-stats" v-if="globalStats">
        <div class="mini-stat"><span>BTC Dom:</span> <strong>{{ globalStats.btc_d }}%</strong></div>
        <div class="mini-stat"><span>Active Markets:</span> <strong>{{ globalStats.active_markets.toLocaleString() }}</strong></div>
      </div>

      <div v-if="error" class="error-container">
        <ion-icon :icon="statsChartOutline" class="error-icon"></ion-icon>
        <h2>Connection Lost</h2>
        <p>{{ error }}</p>
        <ion-button fill="outline" color="light" @click="fetchCoins(0, 100, false)">Retry</ion-button>
      </div>

      <ion-list v-else class="coin-list">
        <template v-if="loading && coins.length === 0">
          <div v-for="i in 10" :key="i" class="coin-card-skeleton">
            <ion-item lines="none" class="glass-item-skeleton">
              <ion-skeleton-text animated style="width: 40px; height: 40px; border-radius: 12px; margin-right: 16px;"></ion-skeleton-text>
              <div style="flex: 1"><ion-skeleton-text animated style="width: 60%; height: 20px;"></ion-skeleton-text></div>
              <div slot="end" style="text-align: right"><ion-skeleton-text animated style="width: 80px; height: 20px;"></ion-skeleton-text></div>
            </ion-item>
          </div>
        </template>
        <template v-else>
          <div v-if="processedCoins.length === 0 && searchQuery" class="no-results"><p>No results found</p></div>
          <CoinCard 
            v-for="coin in processedCoins" 
            :key="coin.id" 
            :coin="coin" 
            :timeframe="selectedTimeframe" 
            :class="{ 'compact': settings.compactMode }"
            @click="openDetail" 
          />
        </template>
      </ion-list>

      <ion-infinite-scroll v-if="!searchQuery && sortBy === 'rank' && !error" @ionInfinite="handleLoadMore">
        <ion-infinite-scroll-content loading-spinner="dots"></ion-infinite-scroll-content>
      </ion-infinite-scroll>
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

.search-toolbar { --min-height: 48px; }
.timeframe-toolbar { --min-height: 44px; padding-bottom: 8px; }

.cyber-searchbar { 
  --background: var(--glass-bg); 
  --border-radius: 12px; 
  --color: var(--text-primary); 
  padding: 0 16px; 
  height: 40px; 
}

.cyber-segment { 
  background: var(--glass-bg); 
  margin: 0 16px; 
  border-radius: 12px; 
}

ion-segment-button { 
  --color-checked: var(--cyber-accent); 
  font-size: 0.7rem; 
  font-weight: 700; 
}

.dashboard-grid { display: flex; gap: 12px; padding: 16px; }
.dash-card { 
  flex: 1; 
  background: var(--glass-bg); 
  border: 1px solid var(--glass-border); 
  border-radius: 20px; 
  padding: 16px; 
  transition: var(--transition-smooth);
}

.dash-card:hover {
  background: var(--glass-bg-hover);
  border-color: var(--cyber-accent-glow);
}

.portfolio-card { 
  border-color: var(--cyber-accent-glow); 
  background: linear-gradient(135deg, rgba(0, 255, 163, 0.05) 0%, var(--cyber-bg) 100%); 
}

.card-label { 
  font-size: 0.6rem; 
  color: var(--text-secondary); 
  text-transform: uppercase; 
  letter-spacing: 1px; 
  display: flex; 
  align-items: center; 
  gap: 6px; 
}

.card-value { font-size: 1.2rem; font-weight: 800; color: var(--text-primary); margin: 8px 0; }
.card-footer { font-size: 0.65rem; font-weight: 600; display: flex; align-items: center; gap: 4px; }
.card-footer.up { color: var(--cyber-accent); }
.card-footer.down { color: var(--cyber-danger); }

.market-mini-stats { display: flex; justify-content: space-around; padding: 0 16px 16px; color: var(--text-muted); font-size: 0.7rem; }
.mini-stat strong { color: var(--text-primary); }

.coin-list { background: transparent; padding: 0 16px 16px; }

.compact {
  transform: scale(0.92);
  margin-bottom: 4px !important;
}

.glass-item-skeleton { 
  --background: var(--glass-bg); 
  --border-radius: 20px; 
  margin-bottom: 12px; 
}

.error-container { padding: 60px 20px; text-align: center; color: var(--text-primary); }
.error-icon { font-size: 3rem; color: var(--cyber-danger); margin-bottom: 16px; opacity: 0.5; }
.cyber-modal { --background: var(--cyber-bg); --border-radius: 32px 32px 0 0; }

.popover-list { background: transparent; }
.popover-list ion-item { --background: transparent; --color: var(--text-primary); }
</style>

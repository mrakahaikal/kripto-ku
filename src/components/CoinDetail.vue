<script setup lang="ts">
import { 
  IonIcon, IonGrid, IonRow, IonCol, IonProgressBar, 
  IonButton, IonInput, IonItem, IonLabel 
} from '@ionic/vue';
import { 
  trendingUpOutline, trendingDownOutline, analyticsOutline, 
  layersOutline, waterOutline, star, starOutline, walletOutline
} from 'ionicons/icons';
import { computed, ref } from 'vue';
import type { CoinTicker } from '@/types/coin';

const props = defineProps<{
  coin: CoinTicker;
  isFavorite: boolean;
  holding: number;
}>();

const emit = defineEmits<{
  (e: 'toggleFavorite', id: string): void;
  (e: 'updateHolding', id: string, amount: number): void;
}>();

const amountInput = ref(props.holding > 0 ? props.holding.toString() : '');
const showPortfolioInput = ref(false);

const formatCurrency = (value: string | number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: parseFloat(value.toString()) > 1000000 ? 'compact' : 'standard',
    maximumFractionDigits: 2
  }).format(parseFloat(value.toString()));
};

const formatNumber = (value: string | number) => {
  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 2
  }).format(parseFloat(value.toString()));
};

const supplyProgress = computed(() => {
  if (!props.coin.msupply || !props.coin.csupply) return 0;
  return parseFloat(props.coin.csupply) / parseFloat(props.coin.msupply);
});

const saveHolding = () => {
  const amount = parseFloat(amountInput.value);
  emit('updateHolding', props.coin.id, isNaN(amount) ? 0 : amount);
  showPortfolioInput.value = false;
};

const getChangeClass = (val: string) => parseFloat(val) >= 0 ? 'up' : 'down';
const getChangeIcon = (val: string) => parseFloat(val) >= 0 ? trendingUpOutline : trendingDownOutline;
</script>

<template>
  <div class="detail-container">
    <div class="detail-header">
      <div class="coin-id">
        <span class="rank">#{{ coin.rank }}</span>
        <h1>{{ coin.name }} <span>{{ coin.symbol }}</span></h1>
      </div>
      <div class="actions">
        <ion-button fill="clear" @click="emit('toggleFavorite', coin.id)">
          <ion-icon :icon="isFavorite ? star : starOutline" :color="isFavorite ? 'warning' : 'light'"></ion-icon>
        </ion-button>
        <div class="main-price">
          <div class="usd">{{ formatCurrency(coin.price_usd) }}</div>
          <div class="btc">{{ coin.price_btc }} BTC</div>
        </div>
      </div>
    </div>

    <!-- Portfolio Section -->
    <div class="portfolio-box" :class="{ 'has-holding': holding > 0 }">
      <div class="portfolio-info" v-if="!showPortfolioInput">
        <div class="holding-stats">
          <ion-icon :icon="walletOutline"></ion-icon>
          <div v-if="holding > 0">
            <span class="label">Your Holding</span>
            <span class="value">{{ holding }} {{ coin.symbol }} ({{ formatCurrency(holding * parseFloat(coin.price_usd)) }})</span>
          </div>
          <div v-else>
            <span class="label">No holdings tracked</span>
          </div>
        </div>
        <ion-button fill="clear" size="small" @click="showPortfolioInput = true">
          {{ holding > 0 ? 'Edit' : 'Add' }}
        </ion-button>
      </div>
      <div class="portfolio-edit" v-else>
        <ion-item lines="none" class="glass-input">
          <ion-label position="stacked">Amount of {{ coin.symbol }}</ion-label>
          <ion-input type="number" v-model="amountInput" placeholder="0.00"></ion-input>
        </ion-item>
        <div class="edit-actions">
          <ion-button fill="clear" color="light" size="small" @click="showPortfolioInput = false">Cancel</ion-button>
          <ion-button fill="solid" color="primary" size="small" @click="saveHolding">Save</ion-button>
        </div>
      </div>
    </div>

    <div class="stats-grid">
      <ion-grid>
        <ion-row>
          <ion-col size="6">
            <div class="stat-box">
              <ion-icon :icon="analyticsOutline" class="box-icon"></ion-icon>
              <span class="label">Market Cap</span>
              <span class="value">{{ formatCurrency(coin.market_cap_usd) }}</span>
            </div>
          </ion-col>
          <ion-col size="6">
            <div class="stat-box">
              <ion-icon :icon="waterOutline" class="box-icon"></ion-icon>
              <span class="label">24h Volume</span>
              <span class="value">{{ formatCurrency(coin.volume24) }}</span>
            </div>
          </ion-col>
        </ion-row>
      </ion-grid>
    </div>

    <div class="timeframe-performance">
      <h3>Performance</h3>
      <div class="perf-row">
        <div class="perf-item" v-for="tf in [{l:'1H',v:coin.percent_change_1h},{l:'24H',v:coin.percent_change_24h},{l:'7D',v:coin.percent_change_7d}]" :key="tf.l" :class="getChangeClass(tf.v)">
          <span class="label">{{ tf.l }}</span>
          <div class="val">
            <ion-icon :icon="getChangeIcon(tf.v)"></ion-icon>
            {{ tf.v }}%
          </div>
        </div>
      </div>
    </div>

    <div class="supply-section">
      <div class="supply-header">
        <div class="title"><ion-icon :icon="layersOutline"></ion-icon> Circulating Supply</div>
        <div class="percentage" v-if="coin.msupply">{{ (supplyProgress * 100).toFixed(1) }}%</div>
      </div>
      <ion-progress-bar :value="supplyProgress" class="cyber-progress"></ion-progress-bar>
      <div class="supply-details">
        <div class="detail-item"><span>Circulating</span><strong>{{ formatNumber(coin.csupply) }}</strong></div>
        <div class="detail-item" v-if="coin.msupply"><span>Max Supply</span><strong>{{ formatNumber(coin.msupply) }}</strong></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.detail-container { 
  padding: 24px; 
  background: var(--cyber-bg); 
  color: var(--text-primary); 
  height: 100%; 
  overflow-y: auto; 
}

.detail-header { 
  display: flex; 
  justify-content: space-between; 
  align-items: flex-start; 
  margin-bottom: 24px; 
}

.actions { display: flex; flex-direction: column; align-items: flex-end; }

.coin-id .rank { 
  background: var(--cyber-accent-glow); 
  color: var(--cyber-accent); 
  padding: 2px 8px; 
  border-radius: 6px; 
  font-size: 0.75rem; 
  font-weight: 700; 
}

.coin-id h1 { margin: 8px 0 0; font-size: 1.8rem; font-weight: 800; }
.coin-id h1 span { font-size: 1rem; color: var(--text-muted); text-transform: uppercase; }
.main-price .usd { font-size: 1.5rem; font-weight: 800; font-family: monospace; }
.main-price .btc { font-size: 0.85rem; color: var(--text-secondary); margin-top: 4px; }

.portfolio-box { 
  background: var(--glass-bg); 
  border: 1px solid var(--glass-border); 
  border-radius: 20px; 
  padding: 16px; 
  margin-bottom: 24px; 
}

.portfolio-box.has-holding { 
  border-color: var(--cyber-accent-glow); 
  background: linear-gradient(to right, rgba(0, 255, 163, 0.05), transparent); 
}

.portfolio-info { display: flex; justify-content: space-between; align-items: center; }
.holding-stats { display: flex; align-items: center; gap: 12px; }
.holding-stats ion-icon { font-size: 1.5rem; color: var(--cyber-accent); opacity: 0.5; }
.label { font-size: 0.65rem; color: var(--text-secondary); text-transform: uppercase; display: block; }
.value { font-size: 0.9rem; font-weight: 700; color: var(--text-primary); }

.glass-input { --background: var(--glass-bg-hover); --border-radius: 12px; --color: var(--text-primary); margin-bottom: 12px; }
.edit-actions { display: flex; justify-content: flex-end; gap: 8px; }

.stat-box { 
  background: var(--glass-bg); 
  border: 1px solid var(--glass-border); 
  padding: 16px; 
  border-radius: 20px; 
  display: flex; 
  flex-direction: column; 
  gap: 8px; 
}

.box-icon { font-size: 1.2rem; color: var(--cyber-accent); opacity: 0.8; }
.stat-box .label { font-size: 0.7rem; color: var(--text-secondary); }
.stat-box .value { font-size: 1rem; font-weight: 700; }

.perf-row { display: flex; gap: 12px; margin-top: 12px; }
.perf-item { 
  flex: 1; 
  background: var(--glass-bg); 
  padding: 12px; 
  border-radius: 16px; 
  text-align: center; 
  border: 1px solid var(--glass-border);
}

.perf-item.up .val { color: var(--cyber-accent); }
.perf-item.down .val { color: var(--cyber-danger); }

.supply-section { 
  margin-top: 32px; 
  background: var(--glass-bg); 
  padding: 20px; 
  border-radius: 24px; 
  border: 1px solid var(--glass-border);
}

.supply-header { display: flex; justify-content: space-between; margin-bottom: 12px; }
.cyber-progress { height: 8px; --progress-background: var(--cyber-accent); border-radius: 4px; }
.supply-details { display: flex; justify-content: space-between; margin-top: 16px; }
</style>

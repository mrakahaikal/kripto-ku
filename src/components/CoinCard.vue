<script setup lang="ts">
import { IonItem, IonLabel, IonIcon } from '@ionic/vue';
import { trendingUpOutline, trendingDownOutline } from 'ionicons/icons';
import { computed } from 'vue';
import type { CoinTicker } from '@/types/coin';

const props = defineProps<{
  coin: CoinTicker;
  timeframe: '1h' | '24h' | '7d';
}>();

const emit = defineEmits<{
  (e: 'click', coin: CoinTicker): void;
}>();

const formatCurrency = (value: string) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 6
  }).format(parseFloat(value));
};

const currentChange = computed(() => {
  switch (props.timeframe) {
    case '1h': return props.coin.percent_change_1h;
    case '7d': return props.coin.percent_change_7d;
    case '24h':
    default: return props.coin.percent_change_24h;
  }
});

const formatPercent = (value: string) => {
  const num = parseFloat(value);
  const prefix = num > 0 ? '+' : '';
  return `${prefix}${num.toFixed(2)}%`;
};
</script>

<template>
  <div class="coin-card" @click="emit('click', coin)">
    <ion-item lines="none" class="glass-item" button>
      <div class="rank-badge">{{ coin.rank }}</div>
      <ion-label>
        <h3 class="coin-name">{{ coin.name }}</h3>
        <p class="coin-symbol">{{ coin.symbol }}</p>
      </ion-label>
      <div slot="end" class="price-container">
        <div class="price">{{ formatCurrency(coin.price_usd) }}</div>
        <div 
          class="change" 
          :class="parseFloat(currentChange) >= 0 ? 'up' : 'down'"
        >
          <ion-icon :icon="parseFloat(currentChange) >= 0 ? trendingUpOutline : trendingDownOutline"></ion-icon>
          {{ formatPercent(currentChange) }}
          <span class="tf-label">{{ timeframe }}</span>
        </div>
      </div>
    </ion-item>
  </div>
</template>

<style scoped>
.coin-card {
  margin-bottom: 12px;
  transition: var(--transition-smooth);
}

.coin-card:active {
  transform: scale(0.96);
}

.glass-item {
  --background: var(--glass-bg);
  --border-radius: 20px;
  --padding-start: 12px;
  --padding-end: 12px;
  --inner-padding-end: 0;
  border: 1px solid var(--glass-border);
  box-shadow: var(--card-shadow);
  transition: var(--transition-smooth);
}

.glass-item:hover {
  --background: var(--glass-bg-hover);
  border-color: var(--cyber-accent-glow);
}

.rank-badge {
  width: 32px;
  height: 32px;
  background: var(--glass-border);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--text-secondary);
  margin-right: 16px;
}

.coin-name {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.coin-symbol {
  font-size: 0.75rem;
  color: var(--text-muted);
  margin: 2px 0 0;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.price-container {
  text-align: right;
}

.price {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text-primary);
  font-family: 'JetBrains Mono', monospace;
}

.change {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  font-size: 0.7rem;
  font-weight: 600;
  margin-top: 4px;
  gap: 4px;
}

.tf-label {
  font-size: 0.55rem;
  text-transform: uppercase;
  background: var(--glass-border);
  padding: 1px 4px;
  border-radius: 4px;
  color: var(--text-muted);
  margin-left: 2px;
}

.change.up { color: var(--cyber-accent); }
.change.down { color: var(--cyber-danger); }
</style>

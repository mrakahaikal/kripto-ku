<script setup lang="ts">
import type { TickersInfo } from '@/types/coin';

defineProps<{
  info: TickersInfo;
}>();
</script>

<template>
  <div class="stats-banner">
    <div class="stat-item">
      <span class="label">Total Coins</span>
      <span class="value">{{ info.coins_num.toLocaleString() }}</span>
    </div>
    <div class="stat-item">
      <span class="label">Market Update</span>
      <span class="value">{{ new Date(info.time * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }}</span>
    </div>
  </div>
</template>

<style scoped>
.stats-banner {
  display: flex;
  gap: 12px;
  padding: 16px;
  margin-bottom: 8px;
}

.stat-item {
  flex: 1;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  padding: 12px;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  transition: var(--transition-smooth);
}

.stat-item:hover {
  background: var(--glass-bg-hover);
  border-color: var(--cyber-accent-glow);
}

.stat-item .label {
  font-size: 0.65rem;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.stat-item .value {
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-top: 4px;
}
</style>

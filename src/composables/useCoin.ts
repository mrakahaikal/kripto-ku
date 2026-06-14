import { ref } from 'vue';
import type { CoinTicker, CoinloreTickersResponse, TickersInfo } from '@/types/coin';

const API_URL = 'https://api.coinlore.net/api/tickers/';
const GLOBAL_URL = 'https://api.coinlore.net/api/global/';

export interface GlobalStats {
    coins_count: number;
    active_markets: number;
    total_mcap: number;
    total_volume: number;
    btc_d: string;
    eth_d: string;
    mcap_change: string;
    volume_change: string;
}

export function useCoin() {
    const coins = ref<CoinTicker[]>([]);
    const info = ref<TickersInfo | null>(null);
    const globalStats = ref<GlobalStats | null>(null);
    const loading = ref<boolean>(false);
    const error = ref<string | null>(null);
    
    // Watchlist state (Persistent)
    const watchlist = ref<string[]>(JSON.parse(localStorage.getItem('kriptoku_watchlist') || '[]'));
    
    // Portfolio state (Persistent)
    const portfolio = ref<Record<string, number>>(JSON.parse(localStorage.getItem('kriptoku_portfolio') || '{}'));

    const saveWatchlist = () => localStorage.setItem('kriptoku_watchlist', JSON.stringify(watchlist.value));
    const savePortfolio = () => localStorage.setItem('kriptoku_portfolio', JSON.stringify(portfolio.value));

    const toggleWatchlist = (coinId: string) => {
        const index = watchlist.value.indexOf(coinId);
        if (index > -1) watchlist.value.splice(index, 1);
        else watchlist.value.push(coinId);
        saveWatchlist();
    };

    const updatePortfolio = (coinId: string, amount: number) => {
        if (amount <= 0) delete portfolio.value[coinId];
        else portfolio.value[coinId] = amount;
        savePortfolio();
    };

    // Data Management
    const clearWatchlist = () => {
        watchlist.value = [];
        saveWatchlist();
    };

    const resetPortfolio = () => {
        portfolio.value = {};
        savePortfolio();
    };

    const wipeAllData = () => {
        localStorage.clear();
        watchlist.value = [];
        portfolio.value = {};
        // Note: useSettings will handle its own reset via resetToDefaults
    };

    async function fetchGlobalStats() {
        try {
            const response = await fetch(GLOBAL_URL);
            const result = await response.json();
            globalStats.value = result[0];
        } catch (e) {
            console.error('Global stats fetch failed');
        }
    }

    async function fetchCoins(start: number = 0, limit: number = 100, append: boolean = false) {
        if (!append) loading.value = true;
        error.value = null;
        
        try {
            const url = new URL(API_URL);
            url.searchParams.append('start', start.toString());
            url.searchParams.append('limit', limit.toString());

            const response = await fetch(url.toString());
            if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

            const result: CoinloreTickersResponse = await response.json();
            
            if (append) {
                const newCoins = result.data.filter(newCoin => 
                    !coins.value.some(existingCoin => existingCoin.id === newCoin.id)
                );
                coins.value = [...coins.value, ...newCoins];
            } else {
                coins.value = result.data;
            }
            info.value = result.info;
        } catch (e) {
            error.value = e instanceof Error ? e.message : 'Gagal memuat data kripto';
        } finally {
            if (!append) loading.value = false;
        }
    }

    // Auto-refresh logic
    let refreshInterval: any = null;
    const startAutoRefresh = (ms: number = 60000) => {
        if (refreshInterval) clearInterval(refreshInterval);
        refreshInterval = setInterval(() => {
            fetchCoins(0, Math.max(100, coins.value.length), false);
            fetchGlobalStats();
        }, ms);
    };

    const stopAutoRefresh = () => {
        if (refreshInterval) clearInterval(refreshInterval);
    };

    return { 
        fetchCoins, 
        fetchGlobalStats,
        toggleWatchlist,
        updatePortfolio,
        clearWatchlist,
        resetPortfolio,
        wipeAllData,
        startAutoRefresh,
        stopAutoRefresh,
        error, 
        coins, 
        info, 
        globalStats,
        loading,
        watchlist,
        portfolio
    };
}

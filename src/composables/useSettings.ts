import { ref, watch } from 'vue';

export interface AppSettings {
    currency: string;
    refreshRate: number;
    compactMode: boolean;
    defaultTimeframe: '1h' | '24h' | '7d';
}

const DEFAULT_SETTINGS: AppSettings = {
    currency: 'USD',
    refreshRate: 30000,
    compactMode: false,
    defaultTimeframe: '24h'
};

export function useSettings() {
    const settings = ref<AppSettings>(JSON.parse(localStorage.getItem('kriptoku_settings') || JSON.stringify(DEFAULT_SETTINGS)));

    watch(settings, (newSettings) => {
        localStorage.setItem('kriptoku_settings', JSON.stringify(newSettings));
    }, { deep: true });

    const updateSettings = (newSettings: Partial<AppSettings>) => {
        settings.value = { ...settings.value, ...newSettings };
    };

    const resetToDefaults = () => {
        settings.value = { ...DEFAULT_SETTINGS };
    };

    return {
        settings,
        updateSettings,
        resetToDefaults
    };
}

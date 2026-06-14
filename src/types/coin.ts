export interface CoinTicker {
    id: string;
    symbol: string;
    name: string;
    nameid: string;
    rank: number;
    price_usd: string;
    percent_change_24h: string;
    percent_change_1h: string;
    percent_change_7d: string;
    price_btc: string;
    market_cap_usd: string;
    volume24: number;
    volume24a: number;
    csupply: string;
    tsupply: string | null;
    msupply: string | null;
}

export interface TickersInfo {
    coins_num: number;
    time: number;
}

export interface CoinloreTickersResponse {
    data: CoinTicker[];
    info: TickersInfo;
}
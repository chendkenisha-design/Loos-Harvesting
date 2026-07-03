export interface GainData {
  balance: number;
  gain: number;
}

export interface Holding {
  coin: string;
  coinName: string;
  logo: string;
  currentPrice: number;
  totalHolding: number;
  averageBuyPrice: number;
  stcg: GainData;
  ltcg: GainData;
}

export interface CapitalGainsSplit {
  profits: number;
  losses: number;
}

export interface CapitalGainsData {
  stcg: CapitalGainsSplit;
  ltcg: CapitalGainsSplit;
}

export interface CapitalGainsApiResponse {
  capitalGains: CapitalGainsData;
}

export interface ComputedGains {
  stcg: CapitalGainsSplit;
  ltcg: CapitalGainsSplit;
  netStcg: number;
  netLtcg: number;
  realisedGains: number;
}

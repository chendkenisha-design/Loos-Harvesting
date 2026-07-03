import type { CapitalGainsApiResponse } from '../types';

const capitalGainsData: CapitalGainsApiResponse = {
  capitalGains: {
    stcg: {
      profits: 70200.88,
      losses: 1548.53,
    },
    ltcg: {
      profits: 5020,
      losses: 3050,
    },
  },
};

export function fetchCapitalGains(): Promise<CapitalGainsApiResponse> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(capitalGainsData), 400);
  });
}

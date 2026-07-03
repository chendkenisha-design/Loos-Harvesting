import { useState, useEffect, useCallback } from 'react';
import { fetchHoldings } from '../api/holdings';
import { fetchCapitalGains } from '../api/capitalGains';
import type {
  Holding,
  CapitalGainsData,
  ComputedGains,
} from '../types';

function computeGains(base: CapitalGainsData, selected: Holding[]): ComputedGains {
  let addedStcgProfits = 0;
  let addedStcgLosses = 0;
  let addedLtcgProfits = 0;
  let addedLtcgLosses = 0;

  for (const holding of selected) {
    if (holding.stcg.gain > 0) {
      addedStcgProfits += holding.stcg.gain;
    } else if (holding.stcg.gain < 0) {
      addedStcgLosses += Math.abs(holding.stcg.gain);
    }

    if (holding.ltcg.gain > 0) {
      addedLtcgProfits += holding.ltcg.gain;
    } else if (holding.ltcg.gain < 0) {
      addedLtcgLosses += Math.abs(holding.ltcg.gain);
    }
  }

  const stcg = {
    profits: base.stcg.profits + addedStcgProfits,
    losses: base.stcg.losses + addedStcgLosses,
  };
  const ltcg = {
    profits: base.ltcg.profits + addedLtcgProfits,
    losses: base.ltcg.losses + addedLtcgLosses,
  };

  const netStcg = stcg.profits - stcg.losses;
  const netLtcg = ltcg.profits - ltcg.losses;
  const realisedGains = netStcg + netLtcg;

  return { stcg, ltcg, netStcg, netLtcg, realisedGains };
}

export function useTaxHarvesting() {
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [baseCapitalGains, setBaseCapitalGains] = useState<CapitalGainsData | null>(null);
  const [selectedIndices, setSelectedIndices] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchHoldings(), fetchCapitalGains()])
      .then(([h, cg]) => {
        // Sort by total absolute gain impact descending
        const sorted = [...h].sort(
          (a, b) =>
            Math.abs(b.stcg.gain) +
            Math.abs(b.ltcg.gain) -
            (Math.abs(a.stcg.gain) + Math.abs(a.ltcg.gain))
        );
        setHoldings(sorted);
        setBaseCapitalGains(cg.capitalGains);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load data. Please try again.');
        setLoading(false);
      });
  }, []);

  const preHarvesting = useCallback((): ComputedGains | null => {
    if (!baseCapitalGains) return null;
    const netStcg = baseCapitalGains.stcg.profits - baseCapitalGains.stcg.losses;
    const netLtcg = baseCapitalGains.ltcg.profits - baseCapitalGains.ltcg.losses;
    return {
      stcg: baseCapitalGains.stcg,
      ltcg: baseCapitalGains.ltcg,
      netStcg,
      netLtcg,
      realisedGains: netStcg + netLtcg,
    };
  }, [baseCapitalGains]);

  const afterHarvesting = useCallback((): ComputedGains | null => {
    if (!baseCapitalGains) return null;
    const selected = [...selectedIndices].map((i) => holdings[i]);
    return computeGains(baseCapitalGains, selected);
  }, [baseCapitalGains, holdings, selectedIndices]);

  const toggleSelection = useCallback((index: number) => {
    setSelectedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }, []);

  const selectAll = useCallback(() => {
    setSelectedIndices(new Set(holdings.map((_, i) => i)));
  }, [holdings]);

  const deselectAll = useCallback(() => {
    setSelectedIndices(new Set());
  }, []);

  const isAllSelected = holdings.length > 0 && selectedIndices.size === holdings.length;
  const isSomeSelected = selectedIndices.size > 0 && !isAllSelected;

  const pre = preHarvesting();
  const after = afterHarvesting();

  const savings =
    pre && after && pre.realisedGains > after.realisedGains
      ? pre.realisedGains - after.realisedGains
      : null;

  return {
    holdings,
    loading,
    error,
    selectedIndices,
    toggleSelection,
    selectAll,
    deselectAll,
    isAllSelected,
    isSomeSelected,
    preHarvesting: pre,
    afterHarvesting: after,
    savings,
  };
}

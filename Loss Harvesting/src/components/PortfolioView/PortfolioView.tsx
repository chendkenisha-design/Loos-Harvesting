import { useState } from 'react';
import { Search } from 'lucide-react';
import './PortfolioView.css';

export function PortfolioView() {
  const [search, setSearch] = useState('');

  const portfolioItems = [
    { coin: 'ETH', name: 'Ethereum', value: '₹1,10,623.68', balance: '0.512 ETH', logo: 'https://coin-images.coingecko.com/coins/images/279/large/ethereum.png?1696501628', allocation: '45%', pnl: '+₹14,500', isGain: true },
    { coin: 'MATIC', name: 'Polygon', value: '₹61,457.60', balance: '2,765 MATIC', logo: 'https://coin-images.coingecko.com/coins/images/4713/large/polygon.png?1698233745', allocation: '25%', pnl: '+₹3,200', isGain: true },
    { coin: 'SOL', name: 'Solana', value: '₹36,874.50', balance: '2.5 SOL', logo: 'https://coin-images.coingecko.com/coins/images/22876/large/SOL_wh_small.png?1696522175', allocation: '15%', pnl: '-₹1,400', isGain: false },
    { coin: 'USDC', name: 'USD Coin', value: '₹24,583.04', balance: '287 USDC', logo: 'https://coin-images.coingecko.com/coins/images/6319/large/usdc.png?1696506694', allocation: '10%', pnl: '—', isGain: true },
    { coin: 'GONE', name: 'Gone Token', value: '₹12,291.52', balance: '84,000 GONE', logo: 'https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg', allocation: '5%', pnl: '-₹450', isGain: false },
  ];

  const filteredItems = portfolioItems.filter(
    (item) =>
      item.coin.toLowerCase().includes(search.toLowerCase()) ||
      item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="portfolio-view">
      {/* Search Header */}
      <div className="portfolio-view__search">
        <Search size={14} className="portfolio-view__search-icon" />
        <input
          type="text"
          placeholder="Search by asset name or symbol..."
          className="portfolio-view__search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Grid of Portfolio Cards */}
      <div className="portfolio-view__grid">
        {filteredItems.map((item) => (
          <div key={item.coin} className="portfolio-card">
            <div className="portfolio-card__top">
              <div className="portfolio-card__asset">
                <img src={item.logo} alt={item.coin} className="portfolio-card__logo" />
                <span className="portfolio-card__symbol">{item.coin}</span>
              </div>
              <span className="portfolio-card__allocation">{item.allocation}</span>
            </div>

            <div className="portfolio-card__mid">
              <span className="portfolio-card__label">Current Balance</span>
              <span className="portfolio-card__value">{item.value}</span>
            </div>

            <div className="portfolio-card__stats">
              <div className="portfolio-card__stat-item">
                <span className="portfolio-card__stat-label">Quantity</span>
                <span className="portfolio-card__stat-val">{item.balance}</span>
              </div>
              <div className="portfolio-card__stat-item" style={{ alignItems: 'flex-end' }}>
                <span className="portfolio-card__stat-label">PNL (Unrealised)</span>
                <span className={`portfolio-card__stat-val ${item.pnl !== '—' ? (item.isGain ? 'gain' : 'loss') : 'muted'}`}>
                  {item.pnl}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

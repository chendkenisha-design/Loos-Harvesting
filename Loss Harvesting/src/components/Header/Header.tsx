import './Header.css';

interface Props {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Header({ activeTab, onTabChange }: Props) {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'reports', label: 'Tax Reports' },
    { id: 'harvesting', label: 'Tax Loss Harvesting' },
  ];

  return (
    <header className="header">
      <div className="header__inner">
        <button
          onClick={() => onTabChange('dashboard')}
          className="header__logo"
          style={{ cursor: 'pointer' }}
        >
          <div className="header__logo-icon">K</div>
          <span className="header__logo-text">
            Koin<span>X</span>
          </span>
        </button>
        <nav className="header__nav">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`header__nav-link ${
                activeTab === tab.id ? 'header__nav-link--active' : ''
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}


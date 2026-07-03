import { useState } from 'react';
import { Info } from 'lucide-react';
import './App.css';
import { Header } from './components/Header/Header';
import { CapitalGainsCard } from './components/CapitalGainsCard/CapitalGainsCard';
import { HoldingsTable } from './components/HoldingsTable/HoldingsTable';
import { HarvestModal } from './components/HarvestModal/HarvestModal';
import { Toast, type ToastMessage } from './components/Toast/Toast';
import { DashboardView } from './components/DashboardView/DashboardView';
import { PortfolioView } from './components/PortfolioView/PortfolioView';
import { TaxReportsView } from './components/TaxReportsView/TaxReportsView';
import { useTaxHarvesting } from './hooks/useTaxHarvesting';
import { formatCurrency } from './utils/formatters';

function App() {
  const {
    holdings,
    loading,
    error,
    selectedIndices,
    toggleSelection,
    selectAll,
    deselectAll,
    isAllSelected,
    isSomeSelected,
    preHarvesting,
    afterHarvesting,
    savings,
  } = useTaxHarvesting();

  const [activeTab, setActiveTab] = useState('harvesting');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToast = (type: 'success' | 'info', title: string, description: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, title, description }]);
  };

  const handleExecuteHarvest = () => {
    setIsModalOpen(true);
  };

  const handleConfirmHarvest = () => {
    setIsModalOpen(false);
    const selectedCount = selectedIndices.size;
    const savedAmount = savings != null && savings > 0 ? formatCurrency(savings) : '₹0.00';

    // Clear selection
    deselectAll();

    // Show success message
    addToast(
      'success',
      'Harvesting Strategy Executed',
      `Successfully generated orders for ${selectedCount} asset${
        selectedCount > 1 ? 's' : ''
      }. Estimated tax savings: ${savedAmount}.`
    );
  };

  const selectedHoldings = [...selectedIndices].map((i) => holdings[i]);

  if (error) {
    return (
      <div className="app">
        <Header activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="app__main">
          <div className="app__error">
            <div className="app__error-icon">⚠️</div>
            <p className="app__error-text">{error}</p>
            <button className="app__error-btn" onClick={() => window.location.reload()}>
              Try Again
            </button>
          </div>
        </main>
      </div>
    );
  }

  // View Router
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardView
            onNavigateToHarvesting={() => setActiveTab('harvesting')}
          />
        );
      case 'portfolio':
        return <PortfolioView />;
      case 'reports':
        return <TaxReportsView onAddToast={addToast} />;
      case 'harvesting':
      default:
        return (
          <>
            {/* Page Header */}
            <div className="app__page-header">
              <h1 className="app__page-title">Tax Loss Harvesting</h1>
              <p className="app__page-subtitle">
                Optimise your tax liability by strategically realising losses to offset capital gains.
                Select holdings below to see the real-time impact.
              </p>
            </div>

            {/* Info Banner */}
            <div className="app__info-banner">
              <div className="app__info-banner-icon">
                <Info size={16} />
              </div>
              <p className="app__info-banner-text">
                <strong>How it works:</strong> Select assets in the holdings table to simulate selling
                them. The "After Harvesting" card will update in real-time to show your projected tax
                savings. Assets with losses reduce your taxable gains.
              </p>
            </div>

            {/* Capital Gains Cards */}
            <div className="gains-section">
              <CapitalGainsCard
                variant="dark"
                data={preHarvesting ?? {
                  stcg: { profits: 0, losses: 0 },
                  ltcg: { profits: 0, losses: 0 },
                  netStcg: 0,
                  netLtcg: 0,
                  realisedGains: 0,
                }}
                loading={loading}
              />
              <CapitalGainsCard
                variant="blue"
                data={afterHarvesting ?? {
                  stcg: { profits: 0, losses: 0 },
                  ltcg: { profits: 0, losses: 0 },
                  netStcg: 0,
                  netLtcg: 0,
                  realisedGains: 0,
                }}
                savings={savings}
                loading={loading}
                onExecuteHarvest={handleExecuteHarvest}
                selectedCount={selectedIndices.size}
              />
            </div>

            {/* Holdings Table */}
            <HoldingsTable
              holdings={holdings}
              selectedIndices={selectedIndices}
              isAllSelected={isAllSelected}
              isSomeSelected={isSomeSelected}
              loading={loading}
              onToggle={toggleSelection}
              onSelectAll={selectAll}
              onDeselectAll={deselectAll}
            />
          </>
        );
    }
  };

  return (
    <div className="app">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="app__main">
        {renderContent()}
      </main>

      {/* Confirmation Modal */}
      <HarvestModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmHarvest}
        selectedHoldings={selectedHoldings}
        savings={savings}
      />

      {/* Toast System */}
      <Toast messages={toasts} onDismiss={handleDismissToast} />
    </div>
  );
}

export default App;



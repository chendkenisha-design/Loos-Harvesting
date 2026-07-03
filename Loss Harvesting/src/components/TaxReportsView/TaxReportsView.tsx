import { useState } from 'react';
import { FileText, Download, RotateCw } from 'lucide-react';
import './TaxReportsView.css';

interface Props {
  onAddToast: (type: 'success' | 'info', title: string, description: string) => void;
}

export function TaxReportsView({ onAddToast }: Props) {
  const [assessmentYear, setAssessmentYear] = useState('AY 2026-27');
  const [generating, setGenerating] = useState(false);

  const reports = [
    { type: 'Capital Gains Report', period: 'FY 2025-26 (AY 2026-27)', format: 'PDF', date: 'Jul 01, 2026' },
    { type: 'Capital Gains Report', period: 'FY 2024-25 (AY 2025-26)', format: 'PDF', date: 'Jul 15, 2025' },
    { type: 'Transaction History', period: 'FY 2024-25 (AY 2025-26)', format: 'CSV', date: 'Jul 15, 2025' },
  ];

  const handleGenerateReport = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      onAddToast(
        'success',
        'Tax Report Generated',
        `Capital gains report for ${assessmentYear} is ready for download.`
      );
    }, 2000);
  };

  const handleDownload = (reportType: string, year: string) => {
    onAddToast(
      'info',
      'Download Started',
      `Downloading ${reportType} for ${year}...`
    );
  };

  return (
    <div className="reports-view">
      {/* Header controls */}
      <div className="reports-view__header">
        <div className="reports-view__filters">
          <select
            className="reports-view__select"
            value={assessmentYear}
            onChange={(e) => setAssessmentYear(e.target.value)}
          >
            <option>AY 2026-27</option>
            <option>AY 2025-26</option>
            <option>AY 2024-25</option>
          </select>
        </div>

        <button
          className="reports-view__btn-generate"
          onClick={handleGenerateReport}
          disabled={generating}
        >
          {generating ? (
            <>
              <RotateCw size={14} className="animate-spin" style={{ animation: 'shimmer 1.5s infinite linear' }} />
              Generating...
            </>
          ) : (
            'Generate Report'
          )}
        </button>
      </div>

      {/* Reports Table/List */}
      <div className="reports-list">
        {reports.map((report, idx) => (
          <div key={idx} className="reports-list__item">
            <div className="reports-list__info">
              <div className="reports-list__icon">
                <FileText size={20} />
              </div>
              <div className="reports-list__meta">
                <span className="reports-list__title">{report.type}</span>
                <span className="reports-list__subtitle">
                  {report.period} · {report.format} · Generated on {report.date}
                </span>
              </div>
            </div>
            <div className="reports-list__actions">
              <button
                className="reports-list__btn-download"
                onClick={() => handleDownload(report.type, report.period)}
              >
                <Download size={14} style={{ marginRight: 6, display: 'inline-block', verticalAlign: 'middle' }} />
                Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

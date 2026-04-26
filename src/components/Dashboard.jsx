import { useState, useMemo } from 'react';
import { calculateHealthScore, getHealthScoreLabel, identifyPatterns, getVitalTrend } from '../utils/healthAnalysis';

function getRecentSymptoms(symptoms, referenceTime) {
  return symptoms.filter((s) => {
    const daysDiff = (referenceTime - new Date(s.date).getTime()) / (1000 * 60 * 60 * 24);
    return daysDiff <= 7;
  });
}

export default function Dashboard({ vitals, symptoms, medications }) {
  const [referenceTime] = useState(() => Date.now());
  const healthScore = calculateHealthScore(vitals, symptoms);
  const scoreInfo = getHealthScoreLabel(healthScore);
  const patterns = identifyPatterns(symptoms);
  const latestVitals = vitals.length > 0 ? vitals[vitals.length - 1] : null;

  const recentSymptoms = useMemo(
    () => getRecentSymptoms(symptoms, referenceTime),
    [symptoms, referenceTime],
  );

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Health Dashboard</h2>
        <p className="subtitle">Your health at a glance</p>
      </div>

      <div className="score-card">
        <div className="score-circle" style={{ borderColor: scoreInfo.color }}>
          <span className="score-value">{healthScore}</span>
          <span className="score-max">/100</span>
        </div>
        <div className="score-info">
          <span className="score-label" style={{ color: scoreInfo.color }}>{scoreInfo.label}</span>
          <span className="score-description">Health Score</span>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon heart-icon">&#9829;</div>
          <div className="stat-content">
            <span className="stat-value">{latestVitals?.heartRate || '--'}</span>
            <span className="stat-label">Heart Rate (bpm)</span>
            {vitals.length >= 2 && (
              <span className={`trend trend-${getVitalTrend(vitals, 'heartRate')}`}>
                {getVitalTrend(vitals, 'heartRate')}
              </span>
            )}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon sleep-icon">&#9790;</div>
          <div className="stat-content">
            <span className="stat-value">{latestVitals?.sleep || '--'}</span>
            <span className="stat-label">Sleep (hours)</span>
            {vitals.length >= 2 && (
              <span className={`trend trend-${getVitalTrend(vitals, 'sleep')}`}>
                {getVitalTrend(vitals, 'sleep')}
              </span>
            )}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon stress-icon">&#9888;</div>
          <div className="stat-content">
            <span className="stat-value">{latestVitals?.stress || '--'}</span>
            <span className="stat-label">Stress (1-10)</span>
            {vitals.length >= 2 && (
              <span className={`trend trend-${getVitalTrend(vitals, 'stress')}`}>
                {getVitalTrend(vitals, 'stress')}
              </span>
            )}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon symptom-icon">&#9878;</div>
          <div className="stat-content">
            <span className="stat-value">{recentSymptoms.length}</span>
            <span className="stat-label">Active Symptoms</span>
          </div>
        </div>
      </div>

      {patterns.length > 0 && (
        <div className="patterns-section">
          <h3>Recurring Patterns</h3>
          <div className="pattern-list">
            {patterns.map((p) => (
              <div key={p.name} className="pattern-item">
                <span className="pattern-name">{p.name}</span>
                <span className="pattern-count">{p.count} occurrences</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {medications.length > 0 && (
        <div className="medications-section">
          <h3>Current Medications</h3>
          <div className="medication-list">
            {medications.map((m) => (
              <div key={m.id} className="medication-item">
                <span className="med-name">{m.name}</span>
                <span className="med-detail">{m.dose} - {m.frequency}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {vitals.length > 1 && (
        <div className="vitals-history">
          <h3>Recent Vitals History</h3>
          <div className="vitals-table-wrapper">
            <table className="vitals-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Heart Rate</th>
                  <th>Sleep</th>
                  <th>Stress</th>
                  <th>Exercise</th>
                </tr>
              </thead>
              <tbody>
                {vitals.slice(-7).reverse().map((v) => (
                  <tr key={v.id}>
                    <td>{new Date(v.timestamp).toLocaleDateString()}</td>
                    <td>{v.heartRate} bpm</td>
                    <td>{v.sleep}h</td>
                    <td>{v.stress}/10</td>
                    <td>{v.exercise || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

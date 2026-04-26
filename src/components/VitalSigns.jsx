import { useState } from 'react';

export default function VitalSigns({ vitals, addVitals }) {
  const [heartRate, setHeartRate] = useState('');
  const [sleep, setSleep] = useState('');
  const [stress, setStress] = useState('5');
  const [exercise, setExercise] = useState('none');
  const [water, setWater] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!heartRate && !sleep) return;

    addVitals({
      heartRate: heartRate ? Number(heartRate) : null,
      sleep: sleep ? Number(sleep) : null,
      stress: Number(stress),
      exercise,
      water: water ? Number(water) : null,
      notes: notes.trim(),
    });

    setHeartRate('');
    setSleep('');
    setStress('5');
    setExercise('none');
    setWater('');
    setNotes('');
  };

  const quickLog = (type) => {
    const defaults = {
      heartRate: { heartRate: 72, sleep: null, stress: 5, exercise: 'none', water: null, notes: 'Quick log' },
      sleep: { heartRate: null, sleep: 7, stress: 5, exercise: 'none', water: null, notes: 'Quick log' },
      exercise: { heartRate: null, sleep: null, stress: 4, exercise: 'moderate', water: null, notes: 'Exercise session' },
      stress: { heartRate: null, sleep: null, stress: 8, exercise: 'none', water: null, notes: 'High stress check-in' },
    };
    addVitals(defaults[type]);
  };

  const latestVitals = vitals.length > 0 ? vitals[vitals.length - 1] : null;

  return (
    <div className="vital-signs">
      <div className="section-header">
        <h2>Vital Signs</h2>
      </div>

      <div className="quick-log-section">
        <h3>Quick Log</h3>
        <div className="quick-log-grid">
          <button className="quick-log-btn heart" onClick={() => quickLog('heartRate')}>
            <span className="ql-icon">&#9829;</span>
            <span className="ql-label">Heart Rate</span>
            <span className="ql-value">72 bpm</span>
          </button>
          <button className="quick-log-btn sleep" onClick={() => quickLog('sleep')}>
            <span className="ql-icon">&#9790;</span>
            <span className="ql-label">Sleep</span>
            <span className="ql-value">7 hours</span>
          </button>
          <button className="quick-log-btn exercise" onClick={() => quickLog('exercise')}>
            <span className="ql-icon">&#9917;</span>
            <span className="ql-label">Exercise</span>
            <span className="ql-value">Moderate</span>
          </button>
          <button className="quick-log-btn stress" onClick={() => quickLog('stress')}>
            <span className="ql-icon">&#9888;</span>
            <span className="ql-label">Stress</span>
            <span className="ql-value">High</span>
          </button>
        </div>
      </div>

      {latestVitals && (
        <div className="current-vitals">
          <h3>Latest Reading</h3>
          <div className="current-vitals-grid">
            {latestVitals.heartRate && (
              <div className="cv-item">
                <span className="cv-label">Heart Rate</span>
                <span className="cv-value">{latestVitals.heartRate} bpm</span>
              </div>
            )}
            {latestVitals.sleep && (
              <div className="cv-item">
                <span className="cv-label">Sleep</span>
                <span className="cv-value">{latestVitals.sleep} hours</span>
              </div>
            )}
            <div className="cv-item">
              <span className="cv-label">Stress</span>
              <span className="cv-value">{latestVitals.stress}/10</span>
            </div>
            {latestVitals.exercise && latestVitals.exercise !== 'none' && (
              <div className="cv-item">
                <span className="cv-label">Exercise</span>
                <span className="cv-value">{latestVitals.exercise}</span>
              </div>
            )}
            <div className="cv-item cv-time">
              <span className="cv-label">Recorded</span>
              <span className="cv-value">{new Date(latestVitals.timestamp).toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}

      <form className="vitals-form" onSubmit={handleSubmit}>
        <h3>Log Detailed Vitals</h3>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="heart-rate">Heart Rate (bpm)</label>
            <input
              id="heart-rate"
              type="number"
              value={heartRate}
              onChange={(e) => setHeartRate(e.target.value)}
              placeholder="e.g., 72"
              min="30"
              max="220"
            />
          </div>

          <div className="form-group">
            <label htmlFor="sleep-hours">Sleep (hours)</label>
            <input
              id="sleep-hours"
              type="number"
              value={sleep}
              onChange={(e) => setSleep(e.target.value)}
              placeholder="e.g., 7.5"
              min="0"
              max="24"
              step="0.5"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="stress-level">Stress Level: {stress}/10</label>
          <input
            id="stress-level"
            type="range"
            value={stress}
            onChange={(e) => setStress(e.target.value)}
            min="1"
            max="10"
            className="stress-slider"
          />
          <div className="slider-labels">
            <span>Low</span>
            <span>Moderate</span>
            <span>High</span>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="exercise-level">Exercise</label>
            <select id="exercise-level" value={exercise} onChange={(e) => setExercise(e.target.value)}>
              <option value="none">None</option>
              <option value="light">Light (walking, stretching)</option>
              <option value="moderate">Moderate (jogging, cycling)</option>
              <option value="intense">Intense (HIIT, heavy lifting)</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="water-intake">Water (glasses)</label>
            <input
              id="water-intake"
              type="number"
              value={water}
              onChange={(e) => setWater(e.target.value)}
              placeholder="e.g., 8"
              min="0"
              max="30"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="vitals-notes">Notes</label>
          <textarea
            id="vitals-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="How are you feeling today?"
            rows={2}
          />
        </div>

        <button type="submit" className="btn-primary btn-full">Log Vitals</button>
      </form>
    </div>
  );
}

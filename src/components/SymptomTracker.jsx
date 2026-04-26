import { useState } from 'react';

const COMMON_SYMPTOMS = [
  'Headache', 'Fatigue', 'Fever', 'Cough', 'Sore throat',
  'Nausea', 'Dizziness', 'Back pain', 'Joint pain', 'Insomnia',
  'Anxiety', 'Brain fog', 'Chest tightness', 'Shortness of breath',
  'Stomach ache', 'Muscle pain',
];

const SEVERITY_LEVELS = ['mild', 'moderate', 'severe'];

export default function SymptomTracker({ symptoms, addSymptom, removeSymptom }) {
  const [name, setName] = useState('');
  const [severity, setSeverity] = useState('moderate');
  const [duration, setDuration] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    addSymptom({
      name: name.trim(),
      severity,
      duration: duration.trim(),
      date,
      notes: notes.trim(),
    });

    setName('');
    setSeverity('moderate');
    setDuration('');
    setNotes('');
    setShowForm(false);
  };

  const handleQuickAdd = (symptomName) => {
    addSymptom({
      name: symptomName,
      severity: 'moderate',
      duration: '',
      date: new Date().toISOString().split('T')[0],
      notes: '',
    });
  };

  const recentSymptoms = [...symptoms].reverse().slice(0, 20);

  return (
    <div className="symptom-tracker">
      <div className="section-header">
        <h2>Symptom Tracker</h2>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Log Symptom'}
        </button>
      </div>

      <div className="quick-add-section">
        <h3>Quick Add</h3>
        <div className="quick-add-grid">
          {COMMON_SYMPTOMS.map((s) => (
            <button key={s} className="quick-add-btn" onClick={() => handleQuickAdd(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {showForm && (
        <form className="symptom-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="symptom-name">Symptom</label>
            <input
              id="symptom-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter symptom name"
              list="symptom-suggestions"
              required
            />
            <datalist id="symptom-suggestions">
              {COMMON_SYMPTOMS.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="symptom-severity">Severity</label>
              <select id="symptom-severity" value={severity} onChange={(e) => setSeverity(e.target.value)}>
                {SEVERITY_LEVELS.map((level) => (
                  <option key={level} value={level}>{level.charAt(0).toUpperCase() + level.slice(1)}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="symptom-duration">Duration</label>
              <input
                id="symptom-duration"
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g., 3 hours"
              />
            </div>

            <div className="form-group">
              <label htmlFor="symptom-date">Date</label>
              <input
                id="symptom-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="symptom-notes">Notes</label>
            <textarea
              id="symptom-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any additional context..."
              rows={2}
            />
          </div>

          <button type="submit" className="btn-primary btn-full">Log Symptom</button>
        </form>
      )}

      <div className="symptom-list">
        <h3>Recent Symptoms ({symptoms.length} total)</h3>
        {recentSymptoms.length === 0 ? (
          <p className="empty-state">No symptoms logged yet. Start tracking to identify patterns.</p>
        ) : (
          recentSymptoms.map((s) => (
            <div key={s.id} className={`symptom-card severity-${s.severity}`}>
              <div className="symptom-main">
                <span className="symptom-name">{s.name}</span>
                <span className={`severity-badge ${s.severity}`}>{s.severity}</span>
              </div>
              <div className="symptom-details">
                <span className="symptom-date">{s.date}</span>
                {s.duration && <span className="symptom-duration">{s.duration}</span>}
                {s.notes && <span className="symptom-notes">{s.notes}</span>}
              </div>
              <button className="btn-remove" onClick={() => removeSymptom(s.id)} aria-label="Remove symptom">
                &times;
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

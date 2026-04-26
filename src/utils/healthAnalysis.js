const EMERGENCY_TRIGGERS = [
  'chest pain',
  'shortness of breath',
  'difficulty breathing',
  'severe headache',
  'loss of consciousness',
  'severe bleeding',
  'sudden vision loss',
  'severe allergic reaction',
  'suicidal thoughts',
];

export function checkEmergency(text) {
  const lower = text.toLowerCase();
  return EMERGENCY_TRIGGERS.filter((trigger) => lower.includes(trigger));
}

export function calculateHealthScore(vitals, symptoms) {
  let score = 100;

  if (vitals.length > 0) {
    const latest = vitals[vitals.length - 1];
    if (latest.heartRate > 100 || latest.heartRate < 50) score -= 15;
    if (latest.sleep < 6) score -= 15;
    if (latest.sleep < 5) score -= 10;
    if (latest.stress > 7) score -= 15;
    if (latest.stress > 9) score -= 10;
  }

  const recentSymptoms = symptoms.filter((s) => {
    const daysDiff = (Date.now() - new Date(s.date).getTime()) / (1000 * 60 * 60 * 24);
    return daysDiff <= 7;
  });
  score -= recentSymptoms.length * 5;

  return Math.max(0, Math.min(100, score));
}

export function getHealthScoreLabel(score) {
  if (score >= 80) return { label: 'Excellent', color: '#10b981' };
  if (score >= 60) return { label: 'Good', color: '#3b82f6' };
  if (score >= 40) return { label: 'Fair', color: '#f59e0b' };
  return { label: 'Needs Attention', color: '#ef4444' };
}

export function identifyPatterns(symptoms) {
  const symptomCounts = {};
  symptoms.forEach((s) => {
    symptomCounts[s.name] = (symptomCounts[s.name] || 0) + 1;
  });

  const recurring = Object.entries(symptomCounts)
    .filter(([, count]) => count >= 3)
    .map(([name, count]) => ({ name, count }));

  return recurring;
}

export function getVitalTrend(vitals, key) {
  if (vitals.length < 2) return 'stable';
  const recent = vitals.slice(-5);
  const values = recent.map((v) => v[key]).filter(Boolean);
  if (values.length < 2) return 'stable';

  const avg1 = values.slice(0, Math.floor(values.length / 2)).reduce((a, b) => a + b, 0) / Math.floor(values.length / 2);
  const avg2 = values.slice(Math.floor(values.length / 2)).reduce((a, b) => a + b, 0) / (values.length - Math.floor(values.length / 2));

  const diff = avg2 - avg1;
  if (Math.abs(diff) < 2) return 'stable';
  return diff > 0 ? 'increasing' : 'decreasing';
}

export function buildHealthContext(vitals, symptoms, medications) {
  const latestVitals = vitals.length > 0 ? vitals[vitals.length - 1] : null;
  const recentSymptoms = symptoms.slice(-10);
  const patterns = identifyPatterns(symptoms);

  let context = 'Current health profile:\n';

  if (latestVitals) {
    context += `\nVitals: Heart Rate ${latestVitals.heartRate} bpm, Sleep ${latestVitals.sleep}h, Stress ${latestVitals.stress}/10`;
    if (latestVitals.exercise) context += `, Exercise: ${latestVitals.exercise}`;
  }

  if (recentSymptoms.length > 0) {
    context += `\n\nRecent symptoms: ${recentSymptoms.map((s) => `${s.name} (${s.severity}, ${s.date})`).join(', ')}`;
  }

  if (patterns.length > 0) {
    context += `\n\nRecurring patterns: ${patterns.map((p) => `${p.name} (${p.count} occurrences)`).join(', ')}`;
  }

  if (medications.length > 0) {
    context += `\n\nMedications: ${medications.map((m) => `${m.name} ${m.dose} ${m.frequency}`).join(', ')}`;
  }

  return context;
}

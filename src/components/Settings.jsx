import { useState } from 'react';
import { exportAllData, clearAllData } from '../utils/storage';

export default function Settings({ apiKey, setApiKey }) {
  const [keyInput, setKeyInput] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSaveKey = () => {
    setApiKey(keyInput.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleExport = () => {
    const data = exportAllData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `healthai-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to delete all health data? This cannot be undone.')) {
      clearAllData();
      window.location.reload();
    }
  };

  return (
    <div className="settings">
      <h2>Settings</h2>

      <div className="settings-section">
        <h3>AI Integration</h3>
        <p className="settings-description">
          Connect your Anthropic API key to enable AI-powered health analysis by Claude.
          Without an API key, the app will provide general health guidance.
        </p>

        <div className="api-key-form">
          <div className="form-group">
            <label htmlFor="api-key">Anthropic API Key</label>
            <div className="api-key-input-group">
              <input
                id="api-key"
                type={showKey ? 'text' : 'password'}
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder="sk-ant-..."
              />
              <button
                className="btn-toggle-key"
                onClick={() => setShowKey(!showKey)}
                type="button"
              >
                {showKey ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
          <button className="btn-primary" onClick={handleSaveKey}>
            {saved ? 'Saved!' : 'Save API Key'}
          </button>
        </div>

        <div className="api-info">
          <p>Your API key is stored locally in your browser and never sent to any server other than Anthropic&apos;s API.</p>
          <p>
            Get your API key at{' '}
            <a href="https://console.anthropic.com/" target="_blank" rel="noopener noreferrer">
              console.anthropic.com
            </a>
          </p>
        </div>
      </div>

      <div className="settings-section">
        <h3>Data Management</h3>

        <div className="data-actions">
          <button className="btn-secondary" onClick={handleExport}>
            Export All Data (JSON)
          </button>
          <button className="btn-danger" onClick={handleClearData}>
            Delete All Data
          </button>
        </div>
      </div>

      <div className="settings-section">
        <h3>About HealthAI</h3>
        <div className="about-info">
          <p><strong>Version:</strong> 1.0.0</p>
          <p><strong>Purpose:</strong> Personal health tracking and AI-powered wellness guidance</p>
          <p className="disclaimer">
            HealthAI is designed for personal health tracking and general wellness guidance.
            It is not a medical device and should not be used for diagnosis, treatment, or
            as a substitute for professional medical advice. Always consult qualified healthcare
            providers for medical concerns.
          </p>
        </div>
      </div>
    </div>
  );
}

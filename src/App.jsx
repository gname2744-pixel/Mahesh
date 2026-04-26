import { useState } from 'react';
import { useHealthData } from './hooks/useHealthData';
import Dashboard from './components/Dashboard';
import ChatAssistant from './components/ChatAssistant';
import SymptomTracker from './components/SymptomTracker';
import VitalSigns from './components/VitalSigns';
import Settings from './components/Settings';
import './App.css';

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: '\u2302' },
  { id: 'chat', label: 'AI Assistant', icon: '\u2661' },
  { id: 'symptoms', label: 'Symptoms', icon: '\u2295' },
  { id: 'vitals', label: 'Vitals', icon: '\u2665' },
  { id: 'settings', label: 'Settings', icon: '\u2699' },
];

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [apiKey, setApiKey] = useState(() => {
    try {
      return localStorage.getItem('healthai_api_key') || '';
    } catch {
      return '';
    }
  });

  const handleSetApiKey = (key) => {
    setApiKey(key);
    try {
      localStorage.setItem('healthai_api_key', key);
    } catch {
      // localStorage unavailable
    }
  };

  const {
    symptoms, addSymptom, removeSymptom,
    vitals, addVitals,
    chatHistory, addChatMessage, clearChat,
    medications,
  } = useHealthData();

  const renderTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard vitals={vitals} symptoms={symptoms} medications={medications} />;
      case 'chat':
        return (
          <ChatAssistant
            chatHistory={chatHistory}
            addChatMessage={addChatMessage}
            clearChat={clearChat}
            vitals={vitals}
            symptoms={symptoms}
            medications={medications}
            apiKey={apiKey}
          />
        );
      case 'symptoms':
        return <SymptomTracker symptoms={symptoms} addSymptom={addSymptom} removeSymptom={removeSymptom} />;
      case 'vitals':
        return <VitalSigns vitals={vitals} addVitals={addVitals} />;
      case 'settings':
        return <Settings apiKey={apiKey} setApiKey={handleSetApiKey} />;
      default:
        return <Dashboard vitals={vitals} symptoms={symptoms} medications={medications} />;
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-brand">
          <span className="header-logo">{'\u2665'}</span>
          <h1>HealthAI</h1>
        </div>
        <p className="header-tagline">AI-Powered Health Management</p>
      </header>

      <nav className="app-nav">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="nav-icon">{tab.icon}</span>
            <span className="nav-label">{tab.label}</span>
          </button>
        ))}
      </nav>

      <main className="app-main">
        {renderTab()}
      </main>

      <footer className="app-footer">
        <p>HealthAI v1.0 &mdash; For educational and personal use only. Not a substitute for professional medical advice.</p>
      </footer>
    </div>
  );
}

export default App;

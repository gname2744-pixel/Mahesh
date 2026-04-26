import { useState, useRef, useEffect } from 'react';
import { sendHealthQuery } from '../utils/api';
import { checkEmergency, buildHealthContext } from '../utils/healthAnalysis';

export default function ChatAssistant({ chatHistory, addChatMessage, clearChat, vitals, symptoms, medications, apiKey }) {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const emergencyFlags = checkEmergency(trimmed);
    if (emergencyFlags.length > 0) {
      addChatMessage({
        role: 'system',
        content: `EMERGENCY ALERT: Your message mentions "${emergencyFlags.join(', ')}". If you are experiencing a medical emergency, please call 911 (US) or your local emergency number immediately. Do not rely on this app for emergency medical situations.`,
      });
    }

    addChatMessage({ role: 'user', content: trimmed });
    setInput('');
    setIsLoading(true);

    try {
      const healthContext = buildHealthContext(vitals, symptoms, medications);
      const response = await sendHealthQuery(trimmed, healthContext, apiKey);
      addChatMessage({ role: 'assistant', content: response });
    } catch {
      addChatMessage({
        role: 'assistant',
        content: 'I apologize, but I encountered an error processing your request. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickPrompts = [
    'How can I improve my sleep quality?',
    'What could be causing my headaches?',
    'Tips for managing stress naturally',
    'How to improve my energy levels?',
  ];

  return (
    <div className="chat-assistant">
      <div className="chat-header">
        <h2>Health Assistant</h2>
        <div className="chat-actions">
          {!apiKey && <span className="api-badge">Offline Mode</span>}
          {apiKey && <span className="api-badge api-connected">AI Connected</span>}
          {chatHistory.length > 0 && (
            <button className="btn-clear" onClick={clearChat}>Clear Chat</button>
          )}
        </div>
      </div>

      <div className="chat-messages">
        {chatHistory.length === 0 && (
          <div className="chat-welcome">
            <div className="welcome-icon">&#9829;</div>
            <h3>Welcome to HealthAI</h3>
            <p>Describe your symptoms, ask health questions, or get personalized recommendations.</p>
            <div className="quick-prompts">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  className="quick-prompt-btn"
                  onClick={() => setInput(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {chatHistory.map((msg) => (
          <div key={msg.id} className={`chat-message ${msg.role}`}>
            <div className="message-avatar">
              {msg.role === 'user' ? '&#128100;' : msg.role === 'system' ? '&#9888;' : '&#9829;'}
            </div>
            <div className="message-content">
              <div className="message-role">
                {msg.role === 'user' ? 'You' : msg.role === 'system' ? 'Alert' : 'HealthAI'}
              </div>
              <div className="message-text">{msg.content}</div>
              <div className="message-time">
                {new Date(msg.timestamp).toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="chat-message assistant">
            <div className="message-avatar">&#9829;</div>
            <div className="message-content">
              <div className="message-role">HealthAI</div>
              <div className="typing-indicator">
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe your symptoms or ask a health question..."
          rows={2}
          disabled={isLoading}
        />
        <button
          className="btn-send"
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
        >
          {isLoading ? '...' : 'Send'}
        </button>
      </div>

      <div className="chat-disclaimer">
        This AI assistant provides general health guidance only. Always consult a healthcare professional for medical advice.
      </div>
    </div>
  );
}

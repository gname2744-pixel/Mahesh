import { useState, useCallback } from 'react';
import {
  loadSymptoms, saveSymptoms,
  loadVitals, saveVitals,
  loadChatHistory, saveChatHistory,
  loadMedications, saveMedications,
} from '../utils/storage';

export function useHealthData() {
  const [symptoms, setSymptoms] = useState(() => loadSymptoms());
  const [vitals, setVitals] = useState(() => loadVitals());
  const [chatHistory, setChatHistory] = useState(() => loadChatHistory());
  const [medications, setMedications] = useState(() => loadMedications());

  const addSymptom = useCallback((symptom) => {
    setSymptoms((prev) => {
      const updated = [...prev, { ...symptom, id: Date.now(), date: symptom.date || new Date().toISOString().split('T')[0] }];
      saveSymptoms(updated);
      return updated;
    });
  }, []);

  const removeSymptom = useCallback((id) => {
    setSymptoms((prev) => {
      const updated = prev.filter((s) => s.id !== id);
      saveSymptoms(updated);
      return updated;
    });
  }, []);

  const addVitals = useCallback((vital) => {
    setVitals((prev) => {
      const updated = [...prev, { ...vital, id: Date.now(), timestamp: new Date().toISOString() }];
      saveVitals(updated);
      return updated;
    });
  }, []);

  const addChatMessage = useCallback((message) => {
    setChatHistory((prev) => {
      const updated = [...prev, { ...message, id: Date.now(), timestamp: new Date().toISOString() }];
      saveChatHistory(updated);
      return updated;
    });
  }, []);

  const clearChat = useCallback(() => {
    setChatHistory([]);
    saveChatHistory([]);
  }, []);

  const addMedication = useCallback((medication) => {
    setMedications((prev) => {
      const updated = [...prev, { ...medication, id: Date.now(), since: new Date().toISOString().split('T')[0] }];
      saveMedications(updated);
      return updated;
    });
  }, []);

  const removeMedication = useCallback((id) => {
    setMedications((prev) => {
      const updated = prev.filter((m) => m.id !== id);
      saveMedications(updated);
      return updated;
    });
  }, []);

  return {
    symptoms, addSymptom, removeSymptom,
    vitals, addVitals,
    chatHistory, addChatMessage, clearChat,
    medications, addMedication, removeMedication,
  };
}

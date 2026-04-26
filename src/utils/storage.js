const STORAGE_KEYS = {
  SYMPTOMS: 'healthai_symptoms',
  VITALS: 'healthai_vitals',
  CHAT_HISTORY: 'healthai_chat_history',
  MEDICATIONS: 'healthai_medications',
  PROFILE: 'healthai_profile',
};

export function loadData(key) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function saveData(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    console.error('Failed to save data to localStorage');
  }
}

export function loadSymptoms() {
  return loadData(STORAGE_KEYS.SYMPTOMS) || [];
}

export function saveSymptoms(symptoms) {
  saveData(STORAGE_KEYS.SYMPTOMS, symptoms);
}

export function loadVitals() {
  return loadData(STORAGE_KEYS.VITALS) || [];
}

export function saveVitals(vitals) {
  saveData(STORAGE_KEYS.VITALS, vitals);
}

export function loadChatHistory() {
  return loadData(STORAGE_KEYS.CHAT_HISTORY) || [];
}

export function saveChatHistory(history) {
  saveData(STORAGE_KEYS.CHAT_HISTORY, history);
}

export function loadMedications() {
  return loadData(STORAGE_KEYS.MEDICATIONS) || [];
}

export function saveMedications(medications) {
  saveData(STORAGE_KEYS.MEDICATIONS, medications);
}

export function loadProfile() {
  return loadData(STORAGE_KEYS.PROFILE) || {
    name: '',
    age: '',
    familyHistory: [],
    allergies: [],
  };
}

export function saveProfile(profile) {
  saveData(STORAGE_KEYS.PROFILE, profile);
}

export function exportAllData() {
  return {
    symptoms: loadSymptoms(),
    vitals: loadVitals(),
    chatHistory: loadChatHistory(),
    medications: loadMedications(),
    profile: loadProfile(),
    exportDate: new Date().toISOString(),
  };
}

export function clearAllData() {
  Object.values(STORAGE_KEYS).forEach((key) => {
    localStorage.removeItem(key);
  });
}

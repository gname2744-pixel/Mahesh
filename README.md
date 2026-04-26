# HealthAI - Advanced Health Management Software

AI-powered personal health management system combining real-time symptom tracking, Claude AI integration, interactive health dashboard, and conversational health assistant.

## Features

- **AI-Powered Chat Analysis** — Describe symptoms in natural language and get AI-powered insights (requires Anthropic API key, works offline with built-in guidance)
- **Health Dashboard** — Real-time visualization of vitals, health score, symptom count, and trends
- **Symptom Tracking** — Date-stamped entries with severity, duration, and pattern recognition
- **Vital Sign Logging** — Quick-log buttons for heart rate, sleep, stress, and exercise
- **Data Privacy** — All health data stored locally in your browser (localStorage)
- **Data Export** — Export all health data as JSON

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## AI Integration

To enable AI-powered health analysis:

1. Get an API key from [console.anthropic.com](https://console.anthropic.com/)
2. Go to **Settings** tab in the app
3. Enter your API key (stored locally, never sent anywhere except Anthropic's API)

Without an API key, the app provides built-in general health guidance.

## Tech Stack

- React 19 + Vite
- Pure CSS (no external UI libraries)
- localStorage for data persistence
- Anthropic Claude API for AI analysis

## Privacy & Security

- All health data is stored locally in your browser
- API key is stored in localStorage (never transmitted to any server other than Anthropic)
- No third-party tracking or analytics
- Export or delete your data at any time

## Disclaimer

HealthAI is for educational and personal health tracking only. It is not a medical device and should not be used for diagnosis or treatment. Always consult qualified healthcare providers for medical concerns.

## License

For educational and personal use.

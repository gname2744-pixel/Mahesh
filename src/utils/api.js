const SYSTEM_PROMPT = `You are HealthAI, an advanced health assistant. Analyze the user's health information and provide:
1. Key health patterns and observations
2. Personalized recommendations
3. When to seek professional help
4. Preventive measures

Be empathetic, specific, and actionable. Never diagnose, but help identify patterns and suggest lifestyle improvements.
Always remind users that you are an AI assistant and not a replacement for professional medical advice.`;

export async function sendHealthQuery(userMessage, healthContext, apiKey) {
  if (!apiKey) {
    return getFallbackResponse(userMessage);
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: 'user',
            content: healthContext
              ? `${healthContext}\n\nUser question: ${userMessage}`
              : userMessage,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data.content[0].text;
  } catch (error) {
    console.error('API call failed:', error);
    return getFallbackResponse(userMessage);
  }
}

function getFallbackResponse(message) {
  const lower = message.toLowerCase();

  if (lower.includes('headache')) {
    return `Based on your mention of headaches, here are some observations:

**Possible Contributing Factors:**
- Sleep quality and duration
- Stress levels and tension
- Hydration status
- Screen time and eye strain

**Recommendations:**
1. Track when headaches occur and what you were doing beforehand
2. Ensure you're getting 7-9 hours of quality sleep
3. Stay hydrated (aim for 8 glasses of water daily)
4. Take regular breaks from screens (20-20-20 rule)

**When to seek help:** If headaches are severe, sudden, or accompanied by vision changes, fever, or stiff neck, please consult a healthcare provider immediately.

*Note: I'm providing general wellness guidance. For a personalized AI analysis, please add your Anthropic API key in Settings.*`;
  }

  if (lower.includes('sleep') || lower.includes('tired') || lower.includes('fatigue')) {
    return `Regarding your sleep/energy concerns:

**Key Factors to Consider:**
- Current sleep duration and consistency
- Caffeine intake timing
- Evening screen exposure
- Exercise timing and intensity

**Recommendations:**
1. Maintain a consistent sleep schedule (same bedtime/wake time)
2. Avoid caffeine after 2 PM
3. Create a wind-down routine 1 hour before bed
4. Keep your bedroom cool (65-68F) and dark
5. Consider limiting screen time 30 minutes before bed

**Track These Metrics:**
- Log your sleep hours using the vital signs tracker
- Rate your energy levels throughout the day
- Note any correlation with meals or activities

*Note: Persistent fatigue lasting more than 2 weeks should be discussed with your doctor.*`;
  }

  if (lower.includes('stress') || lower.includes('anxiety') || lower.includes('anxious')) {
    return `Addressing your stress/anxiety concerns:

**Immediate Relief Strategies:**
1. Deep breathing: 4-7-8 technique (inhale 4s, hold 7s, exhale 8s)
2. Progressive muscle relaxation
3. Brief walk outdoors (even 10 minutes helps)

**Long-term Management:**
1. Regular exercise (150 min/week moderate intensity)
2. Mindfulness or meditation practice (start with 5 min/day)
3. Social connection and support
4. Adequate sleep (7-9 hours)

**When to seek help:** If anxiety interferes with daily activities, causes panic attacks, or persists for more than 2 weeks, please consult a mental health professional.

*This is general wellness guidance. Connect your API key for personalized AI analysis.*`;
  }

  return `Thank you for sharing your health concern. Here's what I can suggest:

**General Health Tips:**
1. Track your symptoms using the symptom tracker to identify patterns
2. Log your vitals regularly for trend analysis
3. Maintain consistent sleep, exercise, and nutrition habits
4. Stay hydrated and manage stress levels

**For Personalized AI Analysis:**
To get AI-powered health insights tailored to your specific situation, add your Anthropic API key in the Settings tab. This enables real-time analysis by Claude AI.

**Important Reminder:**
This tool is for health tracking and general wellness guidance only. Always consult a qualified healthcare provider for medical advice, diagnosis, or treatment.

*Log your symptoms and vitals regularly to help identify patterns over time.*`;
}

const API_URL = import.meta.env.VITE_API_URL || 'https://api.groq.com/openai/v1/chat/completions'
const MODEL = import.meta.env.VITE_MODEL || 'llama-3.3-70b-versatile'

export async function sendMessage(messages: { role: string; content: string }[]) {
  const apiKey = import.meta.env.VITE_API_KEY

  if (!apiKey) {
    throw new Error('API key not found. Set VITE_API_KEY in .env')
  }

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
      temperature: 0.7,
    }),
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({}))
    throw new Error(error.error?.message || `Error ${res.status}`)
  }

  const data = await res.json()
  return data.choices[0].message.content as string
}

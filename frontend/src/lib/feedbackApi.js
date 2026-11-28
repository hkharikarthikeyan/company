export const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxeiWb9zwWRH47k6dcVSJy5qc5twvqCpzSPjZdR9tVK_3IoAQ7pGB04UXLJV6uCyG2HIg/exec';

const isConfigured = () => (
  GOOGLE_SCRIPT_URL.startsWith('https://script.google.com/macros/s/')
  && GOOGLE_SCRIPT_URL.endsWith('/exec')
);

export async function getPublicFeedback(options = {}) {
  if (!isConfigured()) return [];

  const response = await fetch(GOOGLE_SCRIPT_URL, options);
  if (!response.ok) throw new Error('Unable to load public feedback.');

  const result = await response.json();
  if (!Array.isArray(result)) throw new Error('Unexpected feedback response.');

  return result.filter((item) => (
    Number.isInteger(Number(item.rating))
    && Number(item.rating) >= 1
    && Number(item.rating) <= 5
    && typeof item.feedback === 'string'
  )).map((item) => ({
    rating: Number(item.rating),
    feedback: item.feedback,
    date: typeof item.date === 'string' ? item.date : '',
    name: typeof item.name === 'string' ? item.name : '',
    role: typeof item.role === 'string' ? item.role : '',
  }));
}

export async function submitFeedback(payload) {
  if (!isConfigured()) throw new Error('Feedback service is not configured.');

  const response = await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error('Feedback submission failed.');

  const result = await response.json();
  if (!result.success) throw new Error('Feedback submission failed.');
}

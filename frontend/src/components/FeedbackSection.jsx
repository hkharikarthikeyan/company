import { useEffect, useState } from 'react';
import './FeedbackSection.css';

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxeiWb9zwWRH47k6dcVSJy5qc5twvqCpzSPjZdR9tVK_3IoAQ7pGB04UXLJV6uCyG2HIg/exec';
const MAX_FEEDBACK_LENGTH = 1000;
const MAX_VISIBLE_FEEDBACK = 6;

function isConfigured() {
  return GOOGLE_SCRIPT_URL.startsWith('https://script.google.com/macros/s/')
    && GOOGLE_SCRIPT_URL.endsWith('/exec');
}

function StarDisplay({ rating }) {
  return (
    <span className="public-feedback-stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} aria-hidden="true" className={index < rating ? 'is-filled' : ''}>★</span>
      ))}
    </span>
  );
}

export default function FeedbackSection() {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (!isConfigured()) {
      setIsLoading(false);
      return undefined;
    }

    const controller = new AbortController();
    fetch(GOOGLE_SCRIPT_URL, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Feedback request failed.');
        const result = await response.json();
        if (!Array.isArray(result)) throw new Error('Unexpected feedback response.');

        setFeedback(result.filter((item) => (
          Number.isInteger(Number(item.rating))
          && Number(item.rating) >= 1
          && Number(item.rating) <= 5
          && typeof item.feedback === 'string'
        )).map((item) => ({
          rating: Number(item.rating),
          feedback: item.feedback,
          date: typeof item.date === 'string' ? item.date : '',
        })));
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setLoadError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, []);

  const averageRating = feedback.length
    ? feedback.reduce((total, item) => total + item.rating, 0) / feedback.length
    : 0;

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedMessage = message.trim();

    if (!rating) {
      setFormStatus({ type: 'error', text: 'Please select a star rating.' });
      return;
    }
    if (!trimmedMessage) {
      setFormStatus({ type: 'error', text: 'Please enter your feedback.' });
      return;
    }
    if (trimmedMessage.length > MAX_FEEDBACK_LENGTH) {
      setFormStatus({ type: 'error', text: `Feedback must be ${MAX_FEEDBACK_LENGTH} characters or fewer.` });
      return;
    }
    if (!isConfigured()) {
      setFormStatus({ type: 'error', text: 'Unable to submit feedback. Please try again later.' });
      return;
    }

    setIsSubmitting(true);
    setFormStatus(null);
    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ rating, feedback: trimmedMessage }),
      });
      if (!response.ok) throw new Error('Feedback submission failed.');

      const result = await response.json();
      if (!result.success) throw new Error('Feedback submission failed.');

      setMessage('');
      setRating(0);
      setHoveredRating(0);
      setFormStatus({ type: 'success', text: 'Thank you! Your feedback has been submitted.' });
    } catch {
      setFormStatus({ type: 'error', text: 'Unable to submit feedback. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="section-tight public-feedback-section" aria-labelledby="public-feedback-title">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Your Voice Matters</span>
          <h2 className="section-title" id="public-feedback-title">Feedback</h2>
          <p className="section-subtitle">We'd love to hear what you think.</p>
        </div>

        <div className="public-feedback-layout">
          <form className="public-feedback-form glass-card" onSubmit={handleSubmit} noValidate>
            <label className="form-label" id="feedback-rating-label">Your rating *</label>
            <div className="feedback-rating-picker" role="group" aria-labelledby="feedback-rating-label">
              {Array.from({ length: 5 }, (_, index) => {
                const starRating = index + 1;
                const selected = starRating <= (hoveredRating || rating);
                return (
                  <button
                    key={starRating}
                    className={`feedback-rating-star${selected ? ' is-selected' : ''}`}
                    type="button"
                    aria-label={`${starRating} star${starRating === 1 ? '' : 's'}`}
                    aria-pressed={rating === starRating}
                    onMouseEnter={() => setHoveredRating(starRating)}
                    onMouseLeave={() => setHoveredRating(0)}
                    onFocus={() => setHoveredRating(starRating)}
                    onBlur={() => setHoveredRating(0)}
                    onClick={() => {
                      setRating(starRating);
                      setFormStatus(null);
                    }}
                  >
                    ★
                  </button>
                );
              })}
              <span className="feedback-rating-hint">{rating ? `${rating} / 5` : 'Select a rating'}</span>
            </div>

            <label className="form-label" htmlFor="public-feedback-message">Your feedback *</label>
            <textarea
              id="public-feedback-message"
              className="form-textarea public-feedback-textarea"
              placeholder="Tell us about your experience..."
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                if (formStatus) setFormStatus(null);
              }}
              maxLength={MAX_FEEDBACK_LENGTH}
              required
              aria-describedby="public-feedback-count"
            />
            <div className="public-feedback-form-bottom">
              <span id="public-feedback-count" className="public-feedback-count">
                {message.length} / {MAX_FEEDBACK_LENGTH}
              </span>
              <button className="cta-button public-feedback-submit" type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
              </button>
            </div>

            {formStatus && (
              <p className={`public-feedback-status ${formStatus.type}`} role="status" aria-live="polite">
                {formStatus.text}
              </p>
            )}
          </form>

          <div className="public-feedback-results" aria-live="polite">
            {feedback.length > 0 && (
              <div className="public-feedback-summary">
                <strong>{averageRating.toFixed(1)} <span>/ 5</span></strong>
                <StarDisplay rating={Math.round(averageRating)} />
                <span>Based on {feedback.length} {feedback.length === 1 ? 'review' : 'reviews'}</span>
              </div>
            )}

            {isLoading && <p className="public-feedback-note">Loading approved feedback...</p>}
            {!isLoading && loadError && (
              <p className="public-feedback-note">Approved feedback could not be loaded right now.</p>
            )}
            {!isLoading && !loadError && feedback.length === 0 && isConfigured() && (
              <p className="public-feedback-note">No approved feedback yet. Be the first to share yours.</p>
            )}
            {!isLoading && !isConfigured() && (
              <p className="public-feedback-note">Approved feedback will appear here once the feedback service is configured.</p>
            )}

            {feedback.length > 0 && (
              <div className="public-feedback-grid">
                {feedback.slice(0, MAX_VISIBLE_FEEDBACK).map((item, index) => (
                  <article className="glass-card public-feedback-card" key={`${item.date}-${index}`}>
                    <StarDisplay rating={item.rating} />
                    <p className="public-feedback-card-message">{item.feedback}</p>
                    <time className="public-feedback-date">{item.date}</time>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

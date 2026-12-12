import { useState } from 'react';

const QUICK_CHIPS = ['Fever', 'Body aches', 'Sore throat', 'Chest pain', 'Dizziness', 'Headache', 'Cough', 'Vomiting'];
const SEVERITIES = ['mild', 'moderate', 'severe'];
const DURATIONS = ['Today', '2–3 days', 'A week+'];

const splitSymptoms = (text) =>
  text.split(',').map((s) => s.trim()).filter(Boolean);

/**
 * Symptom check card: free-text symptoms + quick chips,
 * severity segmented control, duration pills, Analyze button.
 * Calls onAnalyze({ symptoms, severity, duration }) — parent owns the API call.
 */
export default function SymptomForm({ onAnalyze, loading }) {
  const [text, setText] = useState('');
  const [severity, setSeverity] = useState('moderate');
  const [duration, setDuration] = useState('2–3 days');
  const [touched, setTouched] = useState(false);

  const current = splitSymptoms(text).map((s) => s.toLowerCase());

  const toggleChip = (chip) => {
    const list = splitSymptoms(text);
    const idx = list.findIndex((s) => s.toLowerCase() === chip.toLowerCase());
    if (idx >= 0) list.splice(idx, 1);
    else list.push(chip);
    setText(list.join(', '));
  };

  const submit = (e) => {
    e.preventDefault();
    setTouched(true);
    const symptoms = splitSymptoms(text);
    if (symptoms.length === 0) return;
    onAnalyze({ symptoms, severity, duration });
  };

  const showEmptyError = touched && splitSymptoms(text).length === 0;

  return (
    <form
      onSubmit={submit}
      className="mc-glass border border-amber-line rounded-[20px] p-[26px] shadow-card"
      noValidate
    >
      <div className="flex items-center gap-2.5 mb-1">
        <span className="w-9 h-9 rounded-[10px] bg-sand grid place-items-center text-amber" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>
        </span>
        <h2 className="text-[19px] font-extrabold text-ink-deep">Check your symptoms</h2>
      </div>
      <p className="text-[13.5px] text-muted mb-5">
        Type how you feel, or tap the common symptoms below.
      </p>

      <label htmlFor="symptoms-input" className="text-sm font-bold block mb-[10px] text-ink-deep">
        What are you feeling?
      </label>
      <textarea
        id="symptoms-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="e.g. fever, body aches and headache since yesterday"
        rows={3}
        className={`w-full border-2 rounded-xl px-[15px] py-[13px] text-[15px] bg-white text-ink outline-none resize-none placeholder:text-faint/80 focus:border-amber transition-colors duration-200 ${
          showEmptyError ? 'border-urgency-red' : 'border-line'
        }`}
      />
      {showEmptyError && (
        <p className="text-urgency-red text-[12.5px] font-semibold mt-2">
          Please describe at least one symptom, or tap a quick chip below.
        </p>
      )}

      <div className="flex flex-wrap gap-2 my-[14px]" role="group" aria-label="Quick symptoms">
        {QUICK_CHIPS.map((chip) => {
          const on = current.includes(chip.toLowerCase());
          return (
            <button
              key={chip}
              type="button"
              onClick={() => toggleChip(chip)}
              aria-pressed={on}
              className={`mc-btn text-[13px] font-semibold px-[15px] py-2 rounded-full border-[1.5px] shadow-none ${
                on
                  ? 'bg-amber text-white border-amber'
                  : 'border-line bg-cream text-ink hover:border-amber'
              }`}
            >
              {chip}
            </button>
          );
        })}
      </div>

      <span className="text-sm font-bold block mb-[10px] text-ink-deep" id="severity-label">
        How bad is it?
      </span>
      <div
        className="flex bg-sand rounded-xl p-1 gap-1 mb-5"
        role="group"
        aria-labelledby="severity-label"
      >
        {SEVERITIES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSeverity(s)}
            aria-pressed={severity === s}
            className={`mc-btn flex-1 text-center text-[13.5px] font-bold py-[10px] rounded-[9px] capitalize shadow-none ${
              severity === s
                ? s === 'severe'
                  ? 'bg-urgency-red text-white'
                  : 'bg-ink text-white'
                : 'bg-transparent text-muted hover:text-ink'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      <span className="text-sm font-bold block mb-[10px] text-ink-deep" id="duration-label">
        Since when?
      </span>
      <div className="flex flex-wrap gap-2 mb-6" role="group" aria-labelledby="duration-label">
        {DURATIONS.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDuration(d)}
            aria-pressed={duration === d}
            className={`mc-btn text-[13px] font-semibold px-[15px] py-2 rounded-[10px] border-[1.5px] shadow-none ${
              duration === d
                ? 'border-amber text-amber bg-sand'
                : 'border-line bg-white text-ink hover:border-amber'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mc-btn w-full bg-amber text-white rounded-xl p-[15px] text-[16px] font-extrabold hover:bg-ink disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {loading ? (
          <span>
            <span className="mc-spinner" aria-hidden="true" /> Analyzing…
          </span>
        ) : (
          'Analyze my symptoms →'
        )}
        <small className="block font-normal text-[11.5px] text-white/80 mt-1">
          AI triage · takes about 5 seconds · no signup needed
        </small>
      </button>
      <p className="text-[12px] text-faint text-center mt-3">
        Automated guidance only — not a medical diagnosis.
      </p>
    </form>
  );
}

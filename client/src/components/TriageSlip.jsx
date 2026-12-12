import { Link, useNavigate } from 'react-router-dom';

// SDD enum → urgency presentation (red / amber / green)
const STAMPS = {
  emergency: { label: 'Emergency', sub: 'Go to the ER now', color: '#D92D20', bg: '#FEF3F2', border: '#FECDCA' },
  'semi-urgent': { label: 'Within 24 hours', sub: 'See a doctor today', color: '#B54708', bg: '#FFFAEB', border: '#FEDF89' },
  routine: { label: 'Routine', sub: 'Book a GP visit', color: '#067647', bg: '#ECFDF3', border: '#ABEFC6' },
};

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString('en-GB', {
      day: '2-digit',
      month: 'short',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  } catch {
    return '';
  }
}

function SlipChrome({ children, reportNo }) {
  return (
    <div className="print-slip mc-glass border border-amber-line rounded-[20px] px-7 pt-[24px] pb-[22px] relative shadow-card overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-[6px]"
        style={{ background: 'linear-gradient(90deg,#0E7C7B,#14A3A1,#0B4F6C)' }}
        aria-hidden="true"
      />
      <div className="flex justify-between items-start mb-4 mt-1">
        <div className="text-[11px] font-extrabold tracking-[2px] text-amber">TRIAGE REPORT</div>
        <div className="text-[11px] text-faint font-semibold">{reportNo}</div>
      </div>
      {children}
    </div>
  );
}

/**
 * Triage result card.
 * states: idle | loading | result | error | login-required
 */
export default function TriageSlip({ state, result, error, onRetry }) {
  const navigate = useNavigate();

  if (state === 'loading') {
    return (
      <SlipChrome reportNo="No. MC-······">
        <div className="space-y-3 py-2" aria-label="Analyzing your symptoms">
          <div className="mc-shimmer h-4 w-3/4" />
          <div className="mc-shimmer h-4 w-1/2" />
          <div className="mc-shimmer h-4 w-2/3" />
          <div className="flex justify-center py-6">
            <div className="mc-shimmer h-[64px] w-[240px]" />
          </div>
          <div className="mc-shimmer h-4 w-full" />
          <div className="mc-shimmer h-4 w-5/6" />
          <p className="text-center text-[13px] text-muted pt-2">
            Reading your symptoms…
          </p>
        </div>
      </SlipChrome>
    );
  }

  if (state === 'error') {
    return (
      <SlipChrome reportNo="No. MC-······">
        <div className="text-center py-10">
          <div className="text-xl font-extrabold mb-3 text-ink-deep">Analysis temporarily unavailable</div>
          <p className="text-[13.5px] text-muted leading-relaxed mb-6 max-w-[340px] mx-auto">
            {error || 'Our AI service did not respond. Please try again in a moment.'}
          </p>
          <button
            onClick={onRetry}
            className="mc-btn bg-amber text-white font-bold text-sm px-8 py-3 rounded-xl hover:bg-ink"
          >
            Try again
          </button>
        </div>
      </SlipChrome>
    );
  }

  if (state === 'login-required') {
    return (
      <SlipChrome reportNo="No. MC-······">
        <div className="text-center py-10">
          <div className="text-xl font-extrabold mb-3 text-ink-deep">One quick step first</div>
          <p className="text-[13.5px] text-muted leading-relaxed mb-6 max-w-[340px] mx-auto">
            AI triage needs a free account so we can keep your report history safe.
            It takes 20 seconds.
          </p>
          <div className="flex gap-3 justify-center">
            <Link to="/login" className="mc-btn bg-amber text-white font-bold text-sm px-8 py-3 rounded-xl hover:bg-ink">
              Login
            </Link>
            <Link to="/register" className="mc-btn font-bold text-sm px-8 py-3 rounded-xl border-2 border-amber text-ink bg-white shadow-none hover:bg-sand">
              Create account
            </Link>
          </div>
        </div>
      </SlipChrome>
    );
  }

  if (state === 'result' && result) {
    const stamp = STAMPS[result.urgencyLevel] || STAMPS.routine;
    const reportNo = result.recordId
      ? `No. MC-${String(result.recordId).slice(-6).toUpperCase()}`
      : 'No. MC-GUEST';
    return (
      <SlipChrome reportNo={`${reportNo} · ${formatDate(result.createdAt || Date.now())}`}>
        <div
          className="mc-pop rounded-2xl border-[1.5px] px-5 py-5 mb-5 text-center"
          style={{ background: stamp.bg, borderColor: stamp.border }}
          role="alert"
        >
          <span
            className="inline-block text-white text-[12px] font-extrabold tracking-[1.2px] px-4 py-1.5 rounded-full mb-3"
            style={{ background: stamp.color }}
          >
            {stamp.label.toUpperCase()}
          </span>
          <div className="text-[21px] font-extrabold text-ink-deep">{stamp.sub}</div>
        </div>

        <div className="flex gap-2 text-[13.5px] py-[8px] border-b border-line">
          <b className="min-w-[118px] text-muted font-semibold">Symptoms</b>
          <span>{result.symptoms.join(', ')}</span>
        </div>
        <div className="flex gap-2 text-[13.5px] py-[8px] border-b border-line">
          <b className="min-w-[118px] text-muted font-semibold">Severity</b>
          <span className="capitalize">{result.severity} · {result.duration}</span>
        </div>
        <div className="flex gap-2 text-[13.5px] py-[8px] border-b border-line">
          <b className="min-w-[118px] text-muted font-semibold">Likely cause</b>
          <span>{result.conditionDescription} <i>(guidance only)</i></span>
        </div>

        <div className="bg-sand border border-amber-line rounded-xl px-[17px] py-[15px] text-[13.5px] leading-[1.65] text-ink my-4">
          <b>What to do: </b>
          {result.actionAdvice || defaultAdvice(result.urgencyLevel)}
        </div>

        <p className="text-[11.5px] text-faint leading-[1.6] italic mb-[18px]">
          {result.disclaimer ||
            'This is automated guidance, not a medical diagnosis. Please consult a qualified doctor.'}
        </p>

        <button
          onClick={() => navigate('/hospitals')}
          className="no-print mc-btn w-full bg-amber text-white rounded-xl p-[14px] text-[15px] font-extrabold hover:bg-ink"
        >
          Find hospitals near me →
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print mc-btn w-full mt-2.5 text-[13.5px] font-bold text-ink bg-white border-2 border-line rounded-xl py-3 shadow-none hover:border-amber"
        >
          Print this report
        </button>
      </SlipChrome>
    );
  }

  // idle — honest empty state (never a fake sample diagnosis)
  return (
    <SlipChrome reportNo="No. MC-······">
      <div className="text-center py-12">
        <div className="mx-auto mb-5 w-16 h-16 rounded-full bg-sand grid place-items-center text-amber mc-float" aria-hidden="true">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12h4l2.5-6 4 12 2.5-6H21"/></svg>
        </div>
        <div className="text-xl font-extrabold mb-3 text-ink-deep">Your report appears here</div>
        <p className="text-[13.5px] text-muted leading-relaxed max-w-[320px] mx-auto">
          Describe your symptoms and hit <b className="text-ink">Analyze my symptoms</b> — your
          urgency report will appear here in seconds.
        </p>
        <div className="flex justify-center gap-2 mt-6 flex-wrap" aria-hidden="true">
          <span className="text-[11px] font-extrabold text-white bg-urgency-red px-3 py-1.5 rounded-full">🔴 EMERGENCY</span>
          <span className="text-[11px] font-extrabold text-white bg-urgency-amber px-3 py-1.5 rounded-full">🟡 WITHIN 24 HOURS</span>
          <span className="text-[11px] font-extrabold text-white bg-urgency-green px-3 py-1.5 rounded-full">🟢 ROUTINE</span>
        </div>
      </div>
    </SlipChrome>
  );
}

function defaultAdvice(level) {
  if (level === 'emergency')
    return 'Do not wait — go to the nearest emergency room immediately or call 1122.';
  if (level === 'semi-urgent')
    return 'See a doctor within 24 hours. Rest, stay hydrated, and watch for worsening signs.';
  return 'A normal GP visit at your convenience is enough. Rest and monitor your symptoms.';
}

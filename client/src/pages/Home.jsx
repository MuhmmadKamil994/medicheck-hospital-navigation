import { useState } from 'react';
import { Link } from 'react-router-dom';
import api, { parseApiError } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import SymptomForm from '../components/SymptomForm.jsx';
import TriageSlip from '../components/TriageSlip.jsx';

function SectionHead({ kicker, title, text }) {
  return (
    <div className="text-center max-w-[640px] mx-auto mb-10">
      <div className="text-[12px] font-extrabold tracking-[2.2px] text-amber uppercase mb-2">{kicker}</div>
      <h2 className="text-[30px] min-[860px]:text-[34px] font-extrabold tracking-[-0.4px] text-ink-deep leading-tight">{title}</h2>
      {text && <p className="text-muted text-[15.5px] leading-[1.65] mt-3">{text}</p>}
    </div>
  );
}

const FEATURES = [
  {
    h: 'AI urgency check',
    p: 'Your symptoms are classified as Emergency, Within 24 Hours, or Routine — with a plain-language explanation and a clear next step.',
    icon: <path d="M3 12h4l2.5-6 4 12 2.5-6H21" />,
  },
  {
    h: 'Hospital map & filters',
    p: 'See hospitals near you on a live map. Filter by distance, specialty, opening status and the insurance you carry.',
    icon: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
  },
  {
    h: 'Appointment booking',
    p: 'Choose a date and time slot, get an appointment token instantly, and receive a reminder before your visit.',
    icon: <><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" /></>,
  },
  {
    h: 'Insurance checker',
    p: 'Save your insurance provider once. Every hospital card then shows clearly whether your cover is accepted there.',
    icon: <><path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10Z" /><path d="m9 11.5 2 2 4-4.5" /></>,
  },
  {
    h: 'Your health timeline',
    p: 'Every check and appointment is saved in your dashboard, so you and your doctor can see your history at a glance.',
    icon: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M9 15h6M12 12v6" /></>,
  },
  {
    h: 'Verified hospital data',
    p: 'Hospital locations, specialties and insurance lists are managed by the admin team — not scraped or guessed.',
    icon: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M12 8v8M8 12h8" /></>,
  },
];

const STEPS = [
  { n: '1', h: 'Describe symptoms', p: 'Type how you feel in your own words. No signup needed for your first check.' },
  { n: '2', h: 'See your urgency', p: 'Get a clear Emergency / 24 Hours / Routine result with what to do next.' },
  { n: '3', h: 'Book & go', p: 'Pick a nearby hospital that accepts your insurance and book your slot.' },
];

const TEASER_HOSPITALS = [
  { name: 'Bahawal Victoria Hospital (BVH)', km: '2.4 km', meta: 'Hospital Road · Emergency dept 24h', tags: ['Cardiology', 'Emergency'], insured: true },
  { name: 'Civil Hospital Bahawalpur', km: '3.8 km', meta: 'Near Farid Gate · Surgery · Radiology', tags: ['Paediatrics', 'Gynaecology'], insured: true },
  { name: 'Al-Shifa Medical Clinic', km: '1.1 km', meta: 'GP · Pediatrics · closes 9 PM', tags: ['General Medicine'], insured: false },
];

const FAQS = [
  ['Is this a diagnosis?', 'No. MediCheck gives urgency guidance only. A real diagnosis needs a real doctor — we just make sure you reach one in time.'],
  ['Is my health data private?', "Yes. Guest checks aren't linked to your name, and accounts are protected with hashed passwords and secure login."],
  ['Which hospitals are listed?', 'Only verified facilities. Our admin team confirms addresses, timings and insurance before a hospital appears on the map.'],
];

export default function Home() {
  const { isAuthenticated } = useAuth();
  const [slipState, setSlipState] = useState('idle'); // idle|loading|result|error|login-required
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [lastInput, setLastInput] = useState(null);

  const handleAnalyze = async ({ symptoms, severity, duration }) => {
    setLastInput({ symptoms, severity, duration });
    setSlipState('loading');
    setError('');
    try {
      const { data } = await api.post('/api/symptoms/analyze', { symptoms, severity, duration });
      setResult({ ...data, symptoms, severity, duration, createdAt: Date.now() });
      setSlipState('result');
    } catch (err) {
      const parsed = parseApiError(err);
      if (parsed.status === 401 && !isAuthenticated) {
        setSlipState('login-required');
      } else {
        setError(parsed.message);
        setSlipState('error');
      }
    }
  };

  const retry = () => {
    if (lastInput) handleAnalyze(lastInput);
  };

  const scrollToTriage = () => {
    document.getElementById('triage')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* ---------- Hero + symptom check ---------- */}
      <section id="triage" className="mc-hero-bg px-5 min-[860px]:px-7 pt-12 pb-14 scroll-mt-24 relative overflow-hidden">
        <div className="grid grid-cols-1 min-[960px]:grid-cols-[1fr_1.05fr] gap-10 items-start relative">
          <div className="mc-fade-up">
            <span className="inline-flex items-center gap-2 bg-white border border-amber-line text-ink text-[12.5px] font-bold px-4 py-1.5 rounded-full shadow-card">
              <span className="text-amber" aria-hidden="true">✚</span> Free AI symptom guidance for Pakistan
            </span>
            <h1 className="text-[36px] min-[860px]:text-[44px] font-extrabold tracking-[-0.6px] leading-[1.13] text-ink-deep mt-5">
              Not feeling well?
              <span className="block">
                Know{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber to-ink">how urgent</span>{' '}
                it is — and where to go.
              </span>
            </h1>
            <p className="text-muted text-[16.5px] leading-[1.65] mt-5 max-w-[500px]">
              Describe your symptoms in simple words. MediCheck tells you whether it is an
              emergency, needs a doctor within 24 hours, or can wait for a normal appointment —
              then shows nearby hospitals that accept your insurance.
            </p>

            <ul className="grid gap-3 mt-7 text-[15px]">
              {[
                ['Clear urgency levels', 'Emergency, Within 24 Hours, or Routine. No medical jargon.'],
                ['Nearby hospitals on a map', 'Filter by distance, specialty and insurance.'],
                ['Book in one tap', 'Pick a time slot and get your appointment token.'],
              ].map(([h, p]) => (
                <li key={h} className="flex gap-3 items-start">
                  <span className="flex-none w-6 h-6 rounded-full bg-amber text-white grid place-items-center text-[13px] font-bold mt-[1px]" aria-hidden="true">✓</span>
                  <span><b className="text-ink-deep">{h}</b> — {p}</span>
                </li>
              ))}
            </ul>

            <svg viewBox="0 0 520 44" className="w-full max-w-[480px] mt-8" aria-hidden="true">
              <path
                className="mc-ecg-line"
                d="M0 22 H70 l10-14 14 28 10-14 H190 l10-14 14 28 10-14 H310 l10-14 14 28 10-14 H520"
                fill="none" stroke="#0E7C7B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.75"
              />
            </svg>

            <div className="flex gap-8 flex-wrap border-t border-amber-line pt-5 mt-2">
              <div><b className="block text-[21px] text-ink-deep">8</b><span className="text-[13px] text-muted">Hospitals in Bahawalpur</span></div>
              <div><b className="block text-[21px] text-ink-deep">3</b><span className="text-[13px] text-muted">Urgency levels</span></div>
              <div><b className="block text-[21px] text-ink-deep">Free</b><span className="text-[13px] text-muted">No signup needed to check</span></div>
            </div>

            <div className="flex items-center gap-4 bg-[#FEF3F2] border-[1.5px] border-[#FECDCA] rounded-2xl px-5 py-4 mt-7 max-[640px]:flex-col max-[640px]:items-start">
              <div className="w-[38px] h-[38px] min-w-[38px] rounded-full bg-urgency-red text-white flex items-center justify-center font-extrabold text-xl" aria-hidden="true">!</div>
              <p className="text-[13.5px] text-[#7A271A] leading-[1.5]">
                <b className="text-urgency-red">Severe chest pain, trouble breathing, or heavy bleeding?</b>{' '}
                Don&apos;t wait for triage — get help right now.
              </p>
              <Link
                to="/hospitals"
                className="mc-btn ml-auto max-[640px]:ml-0 text-[13px] font-bold text-white bg-urgency-red px-[18px] py-[11px] rounded-[10px] whitespace-nowrap shadow-none hover:bg-[#B42318]"
              >
                Nearest emergency →
              </Link>
            </div>
          </div>

          <div className="grid gap-[22px] mc-fade-up-1">
            <SymptomForm onAnalyze={handleAnalyze} loading={slipState === 'loading'} />
            <TriageSlip state={slipState} result={result} error={error} onRetry={retry} />
          </div>
        </div>
      </section>

      {/* ---------- Trust strip ---------- */}
      <section className="bg-white border-y border-line px-5 min-[860px]:px-7 py-5">
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-3 text-[13.5px] font-semibold text-ink">
          <span>🔒 Private &amp; secure login</span>
          <span>🪪 Sehat Card matching</span>
          <span>🚑 Rescue 1122 guidance</span>
          <span>⚕️ Guidance only, never a diagnosis</span>
        </div>
      </section>

      {/* ---------- Features ---------- */}
      <section className="px-5 min-[860px]:px-7 py-16 bg-white">
        <SectionHead
          kicker="Why MediCheck"
          title="From symptoms to the right hospital"
          text="Most people in Pakistan do not know whether to rush to emergency or wait for a clinic. MediCheck closes that gap."
        />
        <div className="grid grid-cols-1 min-[860px]:grid-cols-3 gap-[22px]">
          {FEATURES.map((f) => (
            <div key={f.h} className="mc-card-hover bg-white border border-line rounded-2xl p-7 shadow-[0_2px_10px_rgba(11,79,108,.05)]">
              <div className="w-[54px] h-[54px] rounded-[15px] bg-sand grid place-items-center text-ink mb-4" aria-hidden="true">
                <svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{f.icon}</svg>
              </div>
              <h3 className="text-[18px] font-extrabold text-ink-deep mb-2">{f.h}</h3>
              <p className="text-[14.5px] text-muted leading-[1.65]">{f.p}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section id="how-it-works" className="mc-medical-bg px-5 min-[860px]:px-7 py-16 scroll-mt-24 bg-cream">
        <SectionHead kicker="How it works" title="Three simple steps" />
        <div className="grid grid-cols-1 min-[860px]:grid-cols-3 gap-[22px]">
          {STEPS.map((s) => (
            <div key={s.n} className="mc-card-hover bg-white border border-line rounded-2xl p-7 text-center">
              <div className="w-[46px] h-[46px] mx-auto mb-4 rounded-full bg-amber text-white font-extrabold text-[19px] grid place-items-center">{s.n}</div>
              <h3 className="text-[17px] font-extrabold text-ink-deep mb-2">{s.h}</h3>
              <p className="text-[14.5px] text-muted leading-[1.65]">{s.p}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 min-[860px]:grid-cols-3 gap-[18px] mt-[26px]">
          <div className="rounded-2xl border-[1.5px] border-[#FECDCA] bg-[#FEF3F2] p-6 text-center">
            <div className="text-[26px]" aria-hidden="true">🔴</div>
            <h4 className="font-extrabold text-urgency-red mt-2">Emergency</h4>
            <p className="text-[13.5px] text-muted mt-1">Go to the ER now or call Rescue 1122.</p>
          </div>
          <div className="rounded-2xl border-[1.5px] border-[#FEDF89] bg-[#FFFAEB] p-6 text-center">
            <div className="text-[26px]" aria-hidden="true">🟡</div>
            <h4 className="font-extrabold text-urgency-amber mt-2">Within 24 hours</h4>
            <p className="text-[13.5px] text-muted mt-1">See a doctor today — book the earliest slot.</p>
          </div>
          <div className="rounded-2xl border-[1.5px] border-[#ABEFC6] bg-[#ECFDF3] p-6 text-center">
            <div className="text-[26px]" aria-hidden="true">🟢</div>
            <h4 className="font-extrabold text-urgency-green mt-2">Routine</h4>
            <p className="text-[13.5px] text-muted mt-1">A normal GP appointment is enough.</p>
          </div>
        </div>
      </section>

      {/* ---------- Hospitals preview ---------- */}
      <section className="px-5 min-[860px]:px-7 py-16 bg-white">
        <SectionHead
          kicker="Near Bahawalpur"
          title="Hospitals you can book"
          text="A preview of the verified hospital list. The full finder opens an interactive map with directions."
        />
        {TEASER_HOSPITALS.map((h) => (
          <div key={h.name} className="mc-card-hover flex flex-wrap justify-between gap-4 items-center bg-white border border-line rounded-2xl px-6 py-5 mb-3.5">
            <div>
              <h3 className="text-[17.5px] font-extrabold text-ink-deep">{h.name}</h3>
              <p className="text-[13.5px] text-muted mt-1">{h.meta}</p>
              <div className="flex gap-2 flex-wrap mt-2.5">
                {h.tags.map((t) => (
                  <span key={t} className="bg-sand text-ink text-[12px] font-bold px-3 py-1 rounded-full">{t}</span>
                ))}
                <span className={`text-[12px] font-bold px-3 py-1 rounded-full ${h.insured ? 'bg-[#ECFDF3] text-urgency-green' : 'bg-cream text-faint'}`}>
                  {h.insured ? '✓ Sehat Card accepted' : 'Insurance not listed'}
                </span>
              </div>
            </div>
            <div className="text-right max-[640px]:text-left">
              <b className="block text-[17px] text-ink-deep">{h.km}</b>
              <span className="text-[12.5px] text-muted">from city centre</span>
              <Link to="/hospitals" className="mc-btn block mt-2.5 bg-amber text-white text-[13.5px] font-bold px-5 py-2.5 rounded-[10px] hover:bg-ink">
                Book visit
              </Link>
            </div>
          </div>
        ))}
        <p className="text-center mt-6">
          <Link to="/hospitals" className="mc-btn inline-block border-2 border-amber text-ink bg-white font-bold px-7 py-3 rounded-xl shadow-none hover:bg-sand">
            View all hospitals on map →
          </Link>
        </p>
        <div className="flex flex-wrap justify-center gap-2.5 mt-7" aria-label="Coverage">
          {['Sehat Card', 'Private insurance', 'Self-pay'].map((c) => (
            <span key={c} className="border border-amber-line bg-cream text-ink text-[12.5px] font-bold px-4 py-1.5 rounded-full">{c}</span>
          ))}
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="mc-medical-bg px-5 min-[860px]:px-7 py-16 bg-cream scroll-mt-24">
        <SectionHead kicker="Questions" title="Frequently asked" />
        <div className="grid grid-cols-1 min-[860px]:grid-cols-3 gap-[18px]">
          {FAQS.map(([q, a]) => (
            <div key={q} className="mc-card-hover bg-white border border-line rounded-2xl p-6">
              <h4 className="text-[16.5px] font-extrabold text-ink-deep mb-2">{q}</h4>
              <p className="text-[13.5px] text-muted leading-[1.65]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="px-5 min-[860px]:px-7 py-14 bg-white">
        <div
          className="rounded-[22px] px-6 py-12 text-center text-white relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg,#0B4F6C 0%,#083B52 100%)' }}
        >
          <h2 className="text-[28px] min-[860px]:text-[32px] font-extrabold mb-3">Your health cannot wait. Neither should you.</h2>
          <p className="opacity-90 max-w-[560px] mx-auto mb-7 text-[15.5px] leading-[1.65]">
            Check your symptoms free, find the right hospital near you, and book your visit in under two minutes.
          </p>
          <button
            onClick={scrollToTriage}
            className="mc-btn bg-white text-ink-deep rounded-xl px-[42px] py-[16px] text-base font-extrabold shadow-none hover:bg-sand"
          >
            Start my free check →
          </button>
          <small className="block mt-4 text-[12.5px] opacity-80">
            No signup needed for your first check · Takes about a minute
          </small>
        </div>
      </section>

      {/* ---------- Disclaimer ---------- */}
      <section className="bg-ink-deep text-[#CFE6E4] px-7 py-[28px] text-center text-[13px] leading-[1.75]">
        <b className="text-white">Please remember:</b> MediCheck is a guidance tool built as a
        university final-year project. It does not provide medical diagnosis. For any health concern,
        consult a qualified doctor. In an emergency, call Rescue 1122.
      </section>
    </div>
  );
}

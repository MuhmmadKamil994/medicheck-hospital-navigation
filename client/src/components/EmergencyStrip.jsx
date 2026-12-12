/**
 * Emergency strip — present on every page.
 * Red is reserved for emergencies only in the medical theme.
 */
export default function EmergencyStrip() {
  return (
    <div className="no-print bg-urgency-red text-white text-[13px] font-semibold px-7 py-[9px] flex justify-center items-center gap-2.5 text-center">
      <span className="mc-live-dot" aria-hidden="true" />
      <span>
        Medical emergency? Call{' '}
        <a href="tel:1122" className="font-extrabold text-[15px] underline underline-offset-2 hover:opacity-85">
          Rescue 1122
        </a>{' '}
        now — do not wait for an online check.
      </span>
    </div>
  );
}

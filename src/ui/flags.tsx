/** Small inline flags for the language switch. Decorative: the button around each one carries the name. */
const FLAG_CLASS = "h-5 w-[30px] rounded-[3px] border border-ink";

export const CambodiaFlag = () => (
  <svg viewBox="0 0 30 20" className={FLAG_CLASS} aria-hidden="true">
    <rect width="30" height="20" fill="#032EA1" />
    <rect y="5" width="30" height="10" fill="#E00025" />
    {/* Angkor Wat, simplified to its three front towers on a stepped base. */}
    <path
      fill="#FFFFFF"
      d="M8 14v-1.2h1.2v-1.3h1.1V9.6l.9-1.4.9 1.4v1.9h1.2V8.9h.6L15 6l1.1 2.9h.6v2.6h1.2V9.6l.9-1.4.9 1.4v1.9h1.1v1.3H22V14z"
    />
  </svg>
);

export const UnitedKingdomFlag = () => (
  <svg viewBox="0 0 30 20" className={FLAG_CLASS} aria-hidden="true">
    <rect width="30" height="20" fill="#012169" />
    <path d="M0 0l30 20M30 0L0 20" stroke="#FFFFFF" strokeWidth="4" />
    <path d="M0 0l30 20M30 0L0 20" stroke="#C8102E" strokeWidth="1.6" />
    <path d="M15 0v20M0 10h30" stroke="#FFFFFF" strokeWidth="6.5" />
    <path d="M15 0v20M0 10h30" stroke="#C8102E" strokeWidth="3.8" />
  </svg>
);

import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';

const WHATSAPP_RETURN_KEY = 'nova-whatsapp-enquiry-pending';
const MIN_RETURN_DELAY_MS = 1200;
const EXPIRE_AFTER_MS = 30 * 60 * 1000;

export const WhatsAppReturnNotice: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const showIfReturned = () => {
      const submittedAt = Number(sessionStorage.getItem(WHATSAPP_RETURN_KEY));
      if (!submittedAt) return;

      const elapsed = Date.now() - submittedAt;
      if (elapsed > EXPIRE_AFTER_MS) {
        sessionStorage.removeItem(WHATSAPP_RETURN_KEY);
        return;
      }
      if (elapsed < MIN_RETURN_DELAY_MS || document.visibilityState === 'hidden') return;

      sessionStorage.removeItem(WHATSAPP_RETURN_KEY);
      setIsOpen(true);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') showIfReturned();
    };

    showIfReturned();
    window.addEventListener('focus', showIfReturned);
    window.addEventListener('pageshow', showIfReturned);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('focus', showIfReturned);
      window.removeEventListener('pageshow', showIfReturned);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#081529]/55 p-4" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) setIsOpen(false);
    }}>
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="whatsapp-return-title"
        className="relative w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl"
      >
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close confirmation"
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-[#667085] transition-colors hover:bg-[#F3F4F6] hover:text-[#111111]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF7EF] text-[#16834A]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 id="whatsapp-return-title" className="mt-4 text-xl font-bold text-[#111111]">Enquiry redirected</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#667085]">
          WhatsApp was opened with your enquiry. If you sent the message, our team will follow up soon.
        </p>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#0B1F3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#081529]"
        >
          Continue browsing
        </button>
      </section>
    </div>
  );
};

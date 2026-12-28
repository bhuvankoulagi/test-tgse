'use client';

// Floating WhatsApp button, on every page. Opens a chat with the school's
// admissions number and pre-fills a message that asks the parent for the three
// things the office needs first: name, phone number and grade.
const WHATSAPP_NUMBER = '919591043381'; // +91 95910 43381

const PREFILLED_MESSAGE = [
  "Hello TGSE, I'd like to know more about admissions.",
  'My name is: ',
  'My phone number is: ',
  'The grade I am interested in is: ',
].join('\n');

const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(PREFILLED_MESSAGE)}`;

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with TGSE on WhatsApp about admissions"
      className="fixed z-40 bottom-20 left-4 md:bottom-6 md:left-auto md:right-6 flex items-center gap-2 rounded-full bg-[#25D366] pl-3 pr-4 py-3 text-white shadow-lg shadow-black/25 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
      style={{ paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom, 0px))' }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 32 32"
        className="h-6 w-6 fill-current"
      >
        <path d="M16.04 3.2c-7.05 0-12.78 5.73-12.78 12.78 0 2.25.59 4.45 1.71 6.39L3.2 28.8l6.6-1.73a12.74 12.74 0 0 0 6.24 1.6h.01c7.04 0 12.78-5.73 12.78-12.78S23.09 3.2 16.04 3.2Zm0 23.29h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.01 1.05 1.07-3.91-.25-.4a10.56 10.56 0 0 1-1.62-5.64c0-5.85 4.76-10.61 10.61-10.61 2.83 0 5.5 1.11 7.5 3.11a10.54 10.54 0 0 1 3.11 7.5c0 5.85-4.76 10.61-10.61 10.61Zm5.82-7.94c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.83 1.04-1.02 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.99-2.37-.26-.62-.52-.54-.72-.55l-.61-.01c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.66 0 1.57 1.14 3.09 1.3 3.3.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37Z" />
      </svg>
      <span className="text-sm font-semibold">WhatsApp</span>
    </a>
  );
}

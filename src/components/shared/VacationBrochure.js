import React from 'react';

// The vacation brochure: the file, the words parents see and the size before
// they tap it. The home hero and the vacation classes page both read from
// here, so the file name, the label and the size can never drift apart.
export const VACATION_BROCHURE = {
  href: '/tgse-vacation-brochure.pdf',
  label: 'Download vacation brochure',
  sizeLabel: '1 MB',
};

const DownloadIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 4v11" />
    <path d="M7 12l5 5 5-5" />
    <path d="M5 20h14" />
  </svg>
);

/**
 * The brochure in the home hero, under the annual report tab.
 *
 * It floats the same way the annual report does: a quiet tab at the right
 * edge on wide screens, a small pill in the bottom-right corner on phones and
 * tablets. Both sit just clear of the annual report link so neither covers
 * the other, and both say it is a PDF and how big it is before a parent on a
 * phone data plan taps it.
 */
export function VacationBrochureHeroLink({ variant = 'tab' }) {
  const isTab = variant === 'tab';

  return (
    <a
      href={VACATION_BROCHURE.href}
      download
      className={
        isTab
          ? 'group absolute right-6 top-[calc(50%+42px)] z-20 hidden flex-col items-start gap-1 rounded-xl border border-[#F3D03E]/45 bg-[#F3D03E]/15 px-4 py-3 text-left shadow-[0_10px_30px_rgba(0,0,0,0.28)] backdrop-blur-sm transition-colors duration-300 hover:border-[#F3D03E]/80 hover:bg-[#F3D03E]/25 xl:flex'
          : 'group absolute bottom-[50px] right-4 z-20 flex items-center gap-2 rounded-full border border-[#F3D03E]/45 bg-[#F3D03E]/15 px-3.5 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-sm transition-colors duration-300 hover:border-[#F3D03E]/80 hover:bg-[#F3D03E]/25 md:bottom-[66px] md:right-6 xl:hidden'
      }
    >
      {isTab ? (
        <>
          <span className="flex items-center gap-2">
            <DownloadIcon className="h-4 w-4 shrink-0 text-[#F3D03E]" />
            <span className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.12em] text-white">
              Vacation brochure
            </span>
          </span>
          <span className="pl-6 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60">
            PDF, {VACATION_BROCHURE.sizeLabel}
          </span>
        </>
      ) : (
        <>
          <DownloadIcon className="h-3.5 w-3.5 shrink-0 text-[#F3D03E]" />
          <span className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.1em] text-white">
            Vacation brochure
          </span>
          <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.1em] text-white/65">
            PDF, {VACATION_BROCHURE.sizeLabel}
          </span>
        </>
      )}
    </a>
  );
}

/**
 * The button on the vacation classes page. It sits beside "Register your
 * child" in the hero, as the quieter of the two: a parent who wants the whole
 * thing on paper before they ring gets it in one tap, with no form in the way.
 */
export function VacationBrochureButton({ className = '' }) {
  return (
    <a
      href={VACATION_BROCHURE.href}
      download
      className={
        'inline-flex w-full items-center justify-center gap-2 rounded-lg border-2 border-white/45 bg-white/10 px-7 py-4 text-center font-bold text-white backdrop-blur-sm transition-colors duration-300 hover:border-white/70 hover:bg-white/20 sm:w-auto ' +
        className
      }
    >
      <DownloadIcon className="h-5 w-5 shrink-0 text-[#F3D03E]" />
      <span>
        {VACATION_BROCHURE.label}
        <span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-white/60">
          PDF, {VACATION_BROCHURE.sizeLabel}
        </span>
      </span>
    </a>
  );
}

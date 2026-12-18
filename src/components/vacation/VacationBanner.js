import Link from 'next/link';
import { REGISTRATION_FORM_URL } from '@/lib/registration';

const VacationBanner = () => {
  return (
    <section className="relative bg-gradient-hero overflow-hidden border-y border-[#F3D03E]/30">
      {/* Background Glows (Same as Hero) */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#F3D03E] rounded-full blur-3xl opacity-10 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#F3D03E] rounded-full blur-3xl opacity-10 translate-x-1/3 translate-y-1/3"></div>

      {/* Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 py-10 md:py-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">

          {/* Left: Announcement */}
          <div className="text-center md:text-left">

            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-4 backdrop-blur-sm">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F3D03E] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#F3D03E]"></span>
              </span>
              <span className="text-white text-xs md:text-sm font-medium tracking-wide">
                Admissions Open &middot; Limited Seats
              </span>
            </div>

            <h2 className="text-2xl md:text-4xl font-serif font-bold text-white leading-tight mb-3">
              Admissions Open for Summer Vacation Classes,{' '}
              <span className="text-[#F3D03E]">Grade 6th to 10th</span>
            </h2>

            <p className="text-white text-base md:text-lg font-light mb-2">
              This summer, learn Skills, AI &amp; Subjects
            </p>

            <p className="text-white/80 text-sm md:text-base">
              2 April to 24 May 2027 &middot; 45 days &middot; Register on{' '}
              <a href="tel:+919591043381" className="text-[#F3D03E] font-bold hover:underline whitespace-nowrap">
                95910 43381
              </a>
            </p>
          </div>

          {/* Right: CTA */}
          <div className="flex flex-col items-center gap-3 shrink-0">
            <a
              href={REGISTRATION_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#F3D03E] text-[#5D1528] font-bold py-3 px-8 rounded shadow-lg hover:bg-white hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap"
            >
              Register Now
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <Link
              href="/vacation-classes"
              className="text-white text-sm font-bold underline underline-offset-4 decoration-[#F3D03E] hover:text-[#F3D03E] transition-colors"
            >
              See the summer vacation classes
            </Link>
            <span className="text-white/70 text-xs tracking-wide">Timings &amp; fee on call</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default VacationBanner;

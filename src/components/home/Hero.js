import Link from 'next/link';

const Hero = () => {
  return (
    <section className="bg-gradient-hero relative flex items-center justify-center overflow-hidden pt-28 pb-14 md:pt-36 md:pb-28">

      {/* 1. BACKGROUND GLOWS (Design) */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#F3D03E] opacity-10 blur-3xl md:h-96 md:w-96"></div>
      <div className="pointer-events-none absolute -bottom-28 -right-20 h-64 w-64 rounded-full bg-[#F3D03E] opacity-10 blur-3xl md:h-[500px] md:w-[500px]"></div>

      {/* 2. PATTERN OVERLAY */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '22px 22px' }}
      ></div>

      {/* 3. DOODLE ACCENTS (school stationery, kept quiet) */}
      <svg
        className="tgse-float pointer-events-none absolute left-4 top-24 h-9 w-9 text-[#F3D03E]/60 sm:left-12 sm:top-32 sm:h-12 sm:w-12"
        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
      >
        <path d="M12 3l2.4 5.3 5.6.7-4.1 3.9 1 5.6-4.9-2.7-4.9 2.7 1-5.6L4 9l5.6-.7z" />
      </svg>
      <svg
        className="tgse-float-slow pointer-events-none absolute bottom-10 left-8 hidden h-14 w-24 text-[#F3D03E]/45 sm:block"
        viewBox="0 0 96 32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
      >
        <path d="M4 22c8-14 16 8 24-4s16 8 24-4 16 8 24-4" />
      </svg>
      <svg
        className="tgse-wiggle pointer-events-none absolute right-4 top-32 hidden h-10 w-10 text-[#F3D03E]/50 sm:right-14 sm:top-40 sm:block md:h-14 md:w-14"
        viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      >
        <path d="M24 6l4.6 11.4L40 22l-11.4 4.6L24 38l-4.6-11.4L8 22l11.4-4.6z" />
        <circle cx="38" cy="10" r="2" fill="currentColor" stroke="none" />
      </svg>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 text-center sm:px-8">

        {/* --- ADMISSIONS PILL --- */}
        <div className="animate-on-scroll mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm md:mb-7 md:px-4">
          <span className="relative flex h-2.5 w-2.5 md:h-3 md:w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F3D03E] opacity-75"></span>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F3D03E] md:h-3 md:w-3"></span>
          </span>
          <span className="text-[11px] font-medium tracking-wide text-white sm:text-xs md:text-sm">
            Admissions Open for 2026-27
          </span>
        </div>

        {/* Heading */}
        <h1
          className="animate-on-scroll mb-4 font-serif font-bold leading-[1.08] text-white drop-shadow-lg md:mb-6"
          style={{ animationDelay: '0.2s', fontSize: 'clamp(2.05rem, 8.2vw, 4.5rem)' }}
        >
          <span className="block">Excellence in Education,</span>
          <span className="relative mt-1 block text-[#F3D03E]">
            Excellence in Life
            <svg
              className="mx-auto mt-2 h-2.5 w-36 text-[#F3D03E]/70 sm:w-48 md:mt-3 md:h-3 md:w-64"
              viewBox="0 0 220 12" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
            >
              <path d="M3 8.5c20-6 40 4 60-1s40 5 60-2 40 5 94-2" />
            </svg>
          </span>
        </h1>

        {/* Subtext */}
        <p
          className="animate-on-scroll mb-7 max-w-xl text-[0.98rem] font-light leading-relaxed text-white/95 sm:text-lg md:mb-10 md:max-w-2xl md:text-xl"
          style={{ animationDelay: '0.4s' }}
        >
          Nurturing curious minds and building tomorrow's leaders through
          innovative learning experiences from Grade 1 to Grade 10.
        </p>

        {/* Buttons */}
        <div
          className="animate-on-scroll flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4"
          style={{ animationDelay: '0.6s' }}
        >
          <Link
            href="/admissions"
            className="btn-shine flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-3 font-bold text-[#5D1528] shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-gray-100 hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] sm:w-auto md:py-3.5"
          >
            Apply Now
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>

          <Link
            href="/contact"
            className="flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/40 bg-white/10 px-8 py-3 text-center font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 sm:w-auto md:py-3.5"
          >
            Book a Visit
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import Link from 'next/link';

const CTASection = () => {
  return (
    // Reusing your existing .bg-gradient-hero class for the background
    <section className="bg-gradient-hero px-5 py-16 text-center text-white md:py-20">
      <div className="mx-auto max-w-4xl">

        {/* Heading */}
        <h2 className="mb-4 font-serif text-[1.9rem] font-bold leading-tight sm:text-3xl md:mb-6 md:text-5xl">
          Ready to Join the TGSE Family?
        </h2>

        {/* Subtext */}
        <p className="mx-auto mb-8 max-w-xl text-[0.98rem] leading-relaxed opacity-90 sm:text-base md:mb-10 md:max-w-none md:text-xl">
          Take the first step towards excellence. Apply now for admissions and
          give your child the gift of quality education.
        </p>

        {/* Button Group */}
        <div className="mx-auto flex max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-6">

          {/* Primary Button: White background with Maroon text */}
          <Link href="/contact" className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-white px-8 py-3 font-semibold text-[#721D32] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-100 sm:w-auto">
            Start Application
          </Link>

          {/* Secondary Button: Transparent with White Border */}
          <Link href="/contact" className="flex min-h-[48px] w-full items-center justify-center rounded-full border border-white px-8 py-3 font-semibold text-white transition-all duration-300 hover:bg-white/10 sm:w-auto">
            Contact Us
          </Link>

        </div>
      </div>
    </section>
  );
};

export default CTASection;

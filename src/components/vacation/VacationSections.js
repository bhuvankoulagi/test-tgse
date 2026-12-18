import React from 'react';
import Link from 'next/link';
import { REGISTRATION_FORM_URL } from '@/lib/registration';
import { NAP, vacationFaqs, vacationShortAnswers } from '@/lib/seo';

// Sections for the summer vacation classes page.
// Every fact on this page comes from the school's own flyer and site.
// No fees, timings, testimonials or outcome numbers are invented.

const ADMISSIONS_PHONE_DISPLAY = '95910 43381';
const ADMISSIONS_PHONE_TEL = '+919591043381';

const Ornament = () => (
  <div className="flex items-center justify-center gap-2 mb-6">
    <div className="h-[1px] w-12 bg-[#F3D03E]"></div>
    <div className="w-2 h-2 rotate-45 bg-[#F3D03E]"></div>
    <div className="h-[1px] w-12 bg-[#F3D03E]"></div>
  </div>
);

const Tick = ({ className = 'w-4 h-4 text-[#F3D03E] mt-0.5 shrink-0' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
  </svg>
);

const ArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
);

const PhoneIcon = ({ className = 'w-5 h-5' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* 1. Hero                                                             */
/* ------------------------------------------------------------------ */

const VacationHero = () => (
  <section className="relative bg-gradient-hero overflow-hidden">
    <div className="absolute top-0 left-0 w-72 h-72 bg-[#F3D03E] rounded-full blur-3xl opacity-10 -translate-x-1/2 -translate-y-1/2"></div>
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F3D03E] rounded-full blur-3xl opacity-10 translate-x-1/3 translate-y-1/3"></div>
    <div
      className="absolute inset-0 opacity-[0.05]"
      style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}
    ></div>

    <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 py-12 md:py-20 grid md:grid-cols-[1.15fr_0.85fr] gap-10 md:gap-14 items-center">
      <div className="text-center md:text-left">
        <div className="animate-on-scroll inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 backdrop-blur-sm mb-6">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F3D03E] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#F3D03E]"></span>
          </span>
          <span className="text-white text-xs md:text-sm font-medium tracking-wide">
            Summer 2027 &middot; Grade 6 to 10 &middot; Limited seats
          </span>
        </div>

        <h1
          className="animate-on-scroll text-3xl sm:text-4xl lg:text-6xl font-serif font-bold text-white leading-[1.1] mb-5 drop-shadow-lg"
          style={{ animationDelay: '0.15s' }}
        >
          Summer vacation classes{' '}
          <span className="text-[#F3D03E]">in Dharwad, for Class 6 to 10</span>
        </h1>

        <p
          className="animate-on-scroll text-white/90 text-base md:text-xl font-light leading-relaxed max-w-xl mx-auto md:mx-0 mb-8"
          style={{ animationDelay: '0.3s' }}
        >
          45 days that come back as marks, confidence and a real project. From 2 April to 24 May
          2027 on the TGSE campus in Dharwad, your child rebuilds Maths, Science and English,
          learns to hold a stage, and builds a working AI project to show you at the end.
        </p>

        <div
          className="animate-on-scroll flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start"
          style={{ animationDelay: '0.45s' }}
        >
          <a
            href={REGISTRATION_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#F3D03E] text-[#5D1528] font-bold py-3.5 px-8 rounded shadow-lg hover:bg-white hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
          >
            Register your child
            <ArrowIcon />
          </a>
          <a
            href={`tel:${ADMISSIONS_PHONE_TEL}`}
            className="bg-white/10 backdrop-blur-sm border border-white/30 text-white font-bold py-3.5 px-8 rounded hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <PhoneIcon />
            Call admissions
          </a>
        </div>

        <ul
          className="animate-on-scroll mt-7 flex flex-wrap justify-center md:justify-start gap-x-5 gap-y-2 text-white/80 text-xs md:text-sm"
          style={{ animationDelay: '0.6s' }}
        >
          {['No prior coding needed', 'Small batches', 'School bus transport'].map((item) => (
            <li key={item} className="flex items-center gap-1.5">
              <Tick className="w-3.5 h-3.5 text-[#F3D03E] shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative animate-scale-in" style={{ animationDelay: '0.3s' }}>
        <div className="absolute -inset-3 bg-[#F3D03E]/20 rounded-[2rem] rotate-2"></div>
        <img
          src="/2.jpeg"
          alt="Students presenting the soil profile model they built at TGSE, Dharwad"
          className="relative w-full h-[260px] sm:h-[340px] md:h-[460px] object-cover rounded-[1.75rem] border-4 border-white/15 shadow-2xl"
          loading="eager"
        />
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 md:left-6 md:translate-x-0 bg-[#FDFBF7] text-[#5D1528] rounded-xl px-4 py-2.5 shadow-xl whitespace-nowrap">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#5D1528]/60">Program dates</p>
          <p className="font-serif font-bold text-sm md:text-base">2 April to 24 May 2027</p>
        </div>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* 2. Glance strip                                                     */
/* ------------------------------------------------------------------ */

const glanceItems = [
  { label: 'Days', value: '45' },
  { label: 'Classes', value: '6 to 10' },
  { label: 'Batch size', value: 'Small' },
  { label: 'Timings & fee', value: 'On call' },
];

const ProgramGlance = () => (
  <div className="relative z-20 container mx-auto px-4 -mt-8 md:-mt-12">
    <div className="bg-[#5D1528] rounded-3xl shadow-[0_20px_50px_rgba(93,21,40,0.3)] p-6 md:p-10 border border-[#F3D03E]/30">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-[#F3D03E]/20">
        {glanceItems.map((item, i) => (
          <div
            key={item.label}
            className={`flex flex-col items-center justify-center text-center px-2 md:px-4 ${i > 1 ? 'pt-6 md:pt-0' : ''}`}
          >
            <span className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-[#F3D03E] mb-2">
              {item.value}
            </span>
            <span className="text-white/80 text-xs md:text-sm font-bold uppercase tracking-widest">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <p className="text-center text-white/70 text-xs md:text-sm mt-7">
        The program runs 2 April to 24 May 2027, 45 days in all. Call the admissions office for
        timings and fee.
      </p>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* 3. The short answer (what an assistant should be able to quote)      */
/* ------------------------------------------------------------------ */

const ShortAnswer = () => (
  <section className="bg-[#FDFBF7] pt-14 md:pt-20 px-6 md:px-8">
    <div className="max-w-4xl mx-auto">
      <h2 className="animate-on-scroll text-3xl md:text-4xl font-serif font-bold text-[#5D1528] text-center">
        Summer vacation classes in Dharwad: the short answer
      </h2>
      <Ornament />

      <dl className="animate-on-scroll mt-10 bg-white rounded-3xl border border-[#5D1528]/10 p-7 md:p-9 shadow-sm">
        {vacationShortAnswers.map((item) => (
          <div
            key={item.term}
            className="sm:grid sm:grid-cols-[170px_1fr] sm:gap-6 border-b border-[#5D1528]/10 pb-5 mb-5 last:border-0 last:pb-0 last:mb-0"
          >
            <dt className="text-[11px] font-bold uppercase tracking-widest text-[#5D1528]/60 mb-1 sm:mb-0 sm:pt-1">
              {item.term}
            </dt>
            <dd className="text-gray-700 leading-relaxed">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* 4. The summer choice                                                */
/* ------------------------------------------------------------------ */

const drifts = [
  'Late mornings that turn into late nights.',
  'Screens filling the hours no one is watching.',
  'A new class in June, and the same gaps underneath.',
];

const builds = [
  'Maths and Science rebuilt with models, not just notes.',
  'A stage to speak on, in front of a real audience.',
  'A project that works, built with their own hands.',
];

const SummerContrast = () => (
  <section className="bg-[#FDFBF7] pt-16 md:pt-24 pb-4 px-6 md:px-8">
    <div className="max-w-6xl mx-auto">
      <h2 className="animate-on-scroll text-3xl md:text-4xl font-serif font-bold text-[#5D1528] text-center">
        Long holidays, or a summer that counts
      </h2>
      <Ornament />
      <p className="animate-on-scroll text-gray-600 max-w-2xl mx-auto mb-12 text-center">
        Holidays can drift past in screens and late mornings. Or they can be the summer your child
        comes back different: steadier in class, louder on stage, and proud of something they made.
        That is what these summer vacation classes in Dharwad are built for.
      </p>

      <div className="grid md:grid-cols-2 gap-6 md:gap-8">
        <div className="animate-on-scroll bg-white/60 border border-[#5D1528]/10 rounded-3xl p-7 md:p-9">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#5D1528]/50 mb-4">
            A summer left to itself
          </p>
          <ul className="space-y-4">
            {drifts.map((item) => (
              <li key={item} className="flex items-start gap-3 text-gray-500 leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#5D1528]/30 shrink-0"></span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-on-scroll relative overflow-hidden bg-[#5D1528] rounded-3xl p-7 md:p-9 shadow-xl" style={{ animationDelay: '0.1s' }}>
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#F3D03E]/10 rounded-bl-full"></div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#F3D03E] mb-4">
            A summer with a plan
          </p>
          <ul className="space-y-4">
            {builds.map((item) => (
              <li key={item} className="flex items-start gap-3 text-white/90 leading-relaxed">
                <Tick className="w-4 h-4 text-[#F3D03E] mt-1 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* 4. The journey                                                      */
/* ------------------------------------------------------------------ */

const journey = [
  {
    no: '01',
    tag: 'First',
    title: 'Strong Subject Foundation',
    pitch:
      'Start with the subjects that decide the year: Maths, Science and English, taught again from the ground up.',
    points: [
      'Maths & Science with hands-on models',
      'English reading, grammar and writing',
      'Happy Start bridge course for the jump to the next class',
    ],
    outcome: 'Fewer blank faces when the new syllabus starts.',
  },
  {
    no: '02',
    tag: 'Then',
    title: 'Personality Development',
    pitch:
      'A quiet child and a loud one both need the same thing: practice standing up and being heard.',
    points: ['Stage speaking', 'Communication', 'Presentation'],
    outcome: 'Speaks to a room, not at the floor.',
  },
  {
    no: '03',
    tag: 'Finally',
    title: 'Real-Time Projects & AI',
    pitch:
      'The part they will talk about at home. They build something that works, then explain it to an audience.',
    points: [
      'Build a sensor-based smart bot from scratch',
      'AI from the basics to a first generative AI project',
      'Presented on parent demo day',
    ],
    outcome: 'A working prototype with their name on it.',
  },
];

const ProgramJourney = () => (
  <section className="relative bg-white py-16 md:py-24 px-6 md:px-8 overflow-hidden">
    <div
      className="absolute inset-0 opacity-[0.35]"
      style={{ backgroundImage: 'radial-gradient(#5D1528 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}
    ></div>

    <div className="relative z-10 max-w-5xl mx-auto">
      <h2 className="animate-on-scroll text-3xl md:text-4xl font-serif font-bold text-[#5D1528] text-center">
        Three parts, one summer
      </h2>
      <Ornament />
      <p className="animate-on-scroll text-gray-600 max-w-2xl mx-auto mb-14 text-center">
        Not three separate courses. One summer that builds: first the basics, then the voice, then
        something real to show for it. Every part runs on the TGSE campus in Dharwad.
      </p>

      <div>
        {journey.map((step, i) => (
          <div key={step.no} className="relative md:pl-24 pb-6 md:pb-10 last:pb-0">
            {i < journey.length - 1 && (
              <span className="hidden md:block absolute left-[31px] top-16 bottom-0 w-px bg-[#5D1528]/15"></span>
            )}
            <span className="hidden md:flex absolute left-0 top-0 h-16 w-16 items-center justify-center rounded-full bg-[#5D1528] text-[#F3D03E] font-serif font-bold text-2xl shadow-lg">
              {step.no}
            </span>

            <div className="animate-on-scroll bg-[#FDFBF7] rounded-3xl border border-[#5D1528]/10 p-5 sm:p-6 md:p-9 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="md:hidden flex h-9 w-9 items-center justify-center rounded-full bg-[#5D1528] text-[#F3D03E] font-serif font-bold text-sm">
                  {step.no}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#5D1528] bg-[#F3D03E]/40 px-3 py-1 rounded-full">
                  {step.tag}
                </span>
                <h3 className="w-full sm:w-auto text-xl md:text-2xl font-serif font-bold text-[#5D1528]">
                  {step.title}
                </h3>
              </div>

              <p className="text-gray-600 leading-relaxed mb-5">{step.pitch}</p>

              <ul className="flex flex-wrap gap-2">
                {step.points.map((point) => (
                  <li key={point} className="flex items-center gap-2 rounded-2xl bg-white border border-[#5D1528]/10 px-3.5 py-2 text-sm text-[#5D1528] leading-snug">
                    <Tick className="w-3.5 h-3.5 text-[#F3D03E] shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>

              <p className="mt-6 flex items-start gap-2 text-sm font-bold text-[#5D1528]">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mt-0.5 shrink-0 text-[#F3D03E]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                {step.outcome}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* 5. What comes home                                                  */
/* ------------------------------------------------------------------ */

const takeHome = [
  {
    title: 'A working prototype',
    line: 'Built by hand, wired up, and switched on.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <rect x="4" y="8" width="16" height="12" rx="2" />
        <path d="M12 4v4M8 14h.01M16 14h.01M9 20v2M15 20v2" />
      </svg>
    ),
  },
  {
    title: 'Stage confidence',
    line: 'Practice speaking to a room full of people.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <path d="M12 19v3" />
      </svg>
    ),
  },
  {
    title: 'AI skills',
    line: 'From the basics to a first generative AI project.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
        <circle cx="12" cy="12" r="3.5" />
      </svg>
    ),
  },
  {
    title: 'A certificate',
    line: 'Handed over on parent demo day, in front of you.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <circle cx="12" cy="9" r="6" />
        <path d="M9 14.5L8 22l4-2 4 2-1-7.5" />
      </svg>
    ),
  },
];

const TakeHomeStrip = () => (
  <section className="bg-[#5D1528] py-14 md:py-20 px-6 md:px-8 relative overflow-hidden">
    <div className="absolute top-0 right-0 w-72 h-72 bg-[#F3D03E] rounded-full blur-3xl opacity-10 translate-x-1/3 -translate-y-1/3"></div>
    <div className="relative z-10 max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F3D03E] mb-3">
          What your child takes home
        </p>
        <h2 className="text-2xl md:text-4xl font-serif font-bold text-white">
          Four things in hand by 24 May
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {takeHome.map((item, i) => (
          <div
            key={item.title}
            className="animate-on-scroll bg-white/5 border border-[#F3D03E]/25 rounded-2xl p-5 md:p-6 hover:bg-white/10 transition-colors duration-300"
            style={{ animationDelay: `${0.1 + i * 0.1}s` }}
          >
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#F3D03E]/15 text-[#F3D03E] flex items-center justify-center mb-3">
              {item.icon}
            </div>
            <h3 className="font-serif font-bold text-white text-lg mb-1.5">{item.title}</h3>
            <p className="text-white/70 text-sm leading-relaxed">{item.line}</p>
          </div>
        ))}
      </div>

      <p className="text-center text-white/60 text-sm mt-10">
        No prior coding needed. Limited seats, small batches, a safe campus and school bus
        transport.
      </p>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* 6. Beyond the classroom                                             */
/* ------------------------------------------------------------------ */

const BeyondClassroom = () => (
  <section className="py-16 md:py-24 bg-white px-6 md:px-8">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 md:gap-14 items-center">
      <div className="order-2 md:order-1">
        <h2 className="animate-on-scroll text-3xl md:text-4xl font-serif font-bold text-[#5D1528] mb-2">
          Beyond the classroom
        </h2>
        <Ornament />
        <p className="text-gray-600 leading-relaxed mb-8">
          A summer indoors all day is not much of a summer. Two parts of the program happen out of
          the classroom.
        </p>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#F3D03E]/20 text-[#5D1528] rounded-lg flex items-center justify-center flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21c4.97 0 9-4.03 9-9S16.97 3 12 3 3 7.03 3 12s4.03 9 9 9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18M3 12h18" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-[#5D1528] text-lg font-serif">Campus Green Lab</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Learning that happens outdoors, in the school&apos;s own green lab on campus.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#F3D03E]/20 text-[#5D1528] rounded-lg flex items-center justify-center flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 17h2l2-5h10l2 5h2M6 17a2 2 0 104 0m4 0a2 2 0 104 0" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-[#5D1528] text-lg font-serif">One industrial tour</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                A day out seeing how real work gets done, away from the classroom.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="order-1 md:order-2 relative">
        <div className="absolute -inset-3 bg-[#5D1528]/5 rounded-[2rem] -rotate-2"></div>
        <div className="relative overflow-hidden rounded-[1.75rem] shadow-xl">
          <img
            src="/gallery/IMG-20200204-WA0019.jpg"
            alt="Students working with their teacher in the TGSE campus green lab"
            className="w-full h-[260px] md:h-[420px] object-cover scale-[1.25]"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* 7. Photo strip                                                      */
/* ------------------------------------------------------------------ */

const photos = [
  {
    src: '/1.jpeg',
    alt: 'TGSE students with the science model they built and explained',
    caption: 'Models they build and explain themselves',
  },
  {
    src: '/gallery/IMG_20190720_115815.jpg',
    alt: 'TGSE students at a school event on stage',
    caption: 'A stage to stand on and speak from',
  },
];

const PhotoStrip = () => (
  <section className="bg-[#FDFBF7] py-14 md:py-20 px-6 md:px-8">
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        {photos.map((photo, i) => (
          <figure
            key={photo.src}
            className="animate-on-scroll group relative overflow-hidden rounded-2xl shadow-md"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              className="w-full h-[240px] md:h-[330px] object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#5D1528]/90 to-transparent px-4 pt-10 pb-3 text-white text-xs md:text-sm font-medium">
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="text-center text-gray-500 text-xs md:text-sm mt-6">
        Photographs from TGSE school life.
      </p>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* 8. FAQ                                                              */
/* ------------------------------------------------------------------ */

const faqs = vacationFaqs;

const VacationFaq = () => (
  <section className="bg-white py-16 md:py-24 px-6 md:px-8">
    <div className="max-w-3xl mx-auto">
      <h2 className="animate-on-scroll text-3xl md:text-4xl font-serif font-bold text-[#5D1528] text-center">
        Questions parents ask about vacation classes in Dharwad
      </h2>
      <Ornament />

      <div className="mt-10 divide-y divide-[#5D1528]/10 border-y border-[#5D1528]/10">
        {faqs.map((faq) => (
          <details key={faq.q} className="group py-1">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-bold text-[#5D1528] hover:text-[#8a2340] transition-colors">
              <span className="text-base md:text-lg">{faq.q}</span>
              <span className="shrink-0 w-7 h-7 rounded-full bg-[#5D1528]/5 text-[#5D1528] flex items-center justify-center group-open:bg-[#F3D03E] group-open:rotate-45 transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="pb-5 pr-10 text-gray-600 leading-relaxed">{faq.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* 9. Urgency band                                                     */
/* ------------------------------------------------------------------ */

const UrgencyBand = () => (
  <section className="bg-[#F3D03E] px-6 md:px-8 py-12 md:py-16">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#5D1528]/70 mb-2">
          Limited seats
        </p>
        <h2 className="text-2xl md:text-4xl font-serif font-bold text-[#5D1528] leading-tight">
          Small batches fill early. Put your child&apos;s name down.
        </h2>
        <p className="text-[#5D1528]/80 mt-2 text-sm md:text-base">
          45 days, 2 April to 24 May 2027. Registration closes as the batches fill.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full sm:w-auto">
        <a
          href={REGISTRATION_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#5D1528] text-white font-bold py-3.5 px-7 rounded shadow-lg hover:bg-[#4a1120] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
        >
          Register now
          <ArrowIcon />
        </a>
        <a
          href={`tel:${ADMISSIONS_PHONE_TEL}`}
          className="bg-white/70 border border-[#5D1528]/20 text-[#5D1528] font-bold py-3.5 px-7 rounded hover:bg-white transition-all duration-300 flex items-center justify-center gap-2"
        >
          <PhoneIcon />
          {ADMISSIONS_PHONE_DISPLAY}
        </a>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* 10. Registration block                                              */
/* ------------------------------------------------------------------ */

const phones = [
  { display: '95910 43381', tel: '+919591043381' },
  { display: '95380 01300', tel: '+919538001300' },
  { display: '98862 28821', tel: '+919886228821' },
  { display: '98806 10767', tel: '+919880610767' },
];

const trustItems = [
  'No prior coding needed',
  'Limited seats',
  'Small batches',
  'Safe campus',
  'School bus transport',
  'Certificate and parent demo day',
];

const VacationRegister = () => (
  <section id="register" className="py-16 md:py-24 bg-[#FDFBF7] px-6 md:px-8">
    <div className="max-w-6xl mx-auto">
      <h2 className="animate-on-scroll text-3xl md:text-4xl font-serif font-bold text-[#5D1528] text-center">
        Register for summer vacation classes in Dharwad
      </h2>
      <Ornament />

      <p className="animate-on-scroll text-gray-600 max-w-2xl mx-auto mb-8 text-center">
        Fill the application form online, or register by phone or WhatsApp. Call the admissions
        office for timings and fee.
      </p>

      <div className="flex justify-center mb-12 animate-on-scroll">
        <a
          href={REGISTRATION_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#5D1528] text-white font-bold py-3.5 px-8 rounded shadow-lg hover:bg-[#F3D03E] hover:text-[#5D1528] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
        >
          Fill the application form
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>

      <div className="grid md:grid-cols-3 gap-6 md:gap-8">
        <div className="bg-white p-7 md:p-8 rounded-3xl shadow-sm border border-gray-100 animate-on-scroll">
          <div className="w-12 h-12 bg-[#F3D03E]/20 text-[#5D1528] rounded-lg flex items-center justify-center mb-5">
            <PhoneIcon className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-[#5D1528] text-lg mb-4">Phone or WhatsApp</h3>
          <ul className="space-y-3">
            {phones.map((phone) => (
              <li key={phone.tel} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <a href={`tel:${phone.tel}`} className="font-bold text-[#5D1528] hover:text-[#8a2340] transition-colors">
                  {phone.display}
                </a>
                <a
                  href={`https://wa.me/${phone.tel.replace('+', '')}`}
                  className="text-xs font-bold text-[#5D1528]/70 bg-[#5D1528]/5 px-2 py-1 rounded hover:bg-[#F3D03E] hover:text-[#5D1528] transition-colors"
                >
                  WhatsApp
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-7 md:p-8 rounded-3xl shadow-sm border border-gray-100 animate-on-scroll" style={{ animationDelay: '0.1s' }}>
          <div className="w-12 h-12 bg-[#F3D03E]/20 text-[#5D1528] rounded-lg flex items-center justify-center mb-5">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="font-serif font-bold text-[#5D1528] text-lg mb-4">Email</h3>
          <ul className="space-y-3 text-gray-600">
            <li>
              <a href="mailto:principal@tgse.org.in" className="hover:text-[#5D1528] transition-colors break-all">
                principal@tgse.org.in
              </a>
            </li>
          </ul>
          <p className="text-sm text-gray-500 mt-4 leading-relaxed">
            Write to the principal&apos;s office for any question about the summer program.
          </p>
        </div>

        <div className="bg-white p-7 md:p-8 rounded-3xl shadow-sm border border-gray-100 animate-on-scroll" style={{ animationDelay: '0.2s' }}>
          <div className="w-12 h-12 bg-[#F3D03E]/20 text-[#5D1528] rounded-lg flex items-center justify-center mb-5">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h3 className="font-serif font-bold text-[#5D1528] text-lg mb-4">Visit us</h3>
          <p className="text-gray-600 leading-relaxed">
            {NAP.street},<br />
            {NAP.city} {NAP.postalCode}, {NAP.region}
          </p>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 animate-on-scroll">
        {trustItems.map((item) => (
          <div key={item} className="flex items-center gap-2 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm">
            <Tick className="w-4 h-4 text-[#F3D03E] shrink-0" />
            <span className="text-xs font-bold text-[#5D1528] leading-snug">{item}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* 11. School strip                                                    */
/* ------------------------------------------------------------------ */

const SchoolStrip = () => (
  <section className="bg-gradient-hero py-14 text-center text-white px-8">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">
        Under The Global School of Excellence
      </h2>
      <p className="text-white/80 leading-relaxed">
        Excellent Group of Institutions, with 30+ years of teaching behind it.
      </p>
      <p className="text-white/60 text-sm mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <Link href="/about-us" className="underline underline-offset-4 hover:text-white transition-colors">
          About TGSE
        </Link>
        <span aria-hidden="true">&middot;</span>
        <Link href="/academics" className="underline underline-offset-4 hover:text-white transition-colors">
          Academics at TGSE
        </Link>
        <span aria-hidden="true">&middot;</span>
        <Link href="/admissions" className="underline underline-offset-4 hover:text-white transition-colors">
          School admissions
        </Link>
        <span aria-hidden="true">&middot;</span>
        <Link href="/contact" className="underline underline-offset-4 hover:text-white transition-colors">
          Contact the campus
        </Link>
      </p>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
/* 12. Mobile CTA bar                                                  */
/* ------------------------------------------------------------------ */

const MobileCtaBar = () => (
  <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#FDFBF7]/95 backdrop-blur border-t border-[#5D1528]/10 px-3 py-2.5 shadow-[0_-6px_20px_rgba(93,21,40,0.12)]">
    <div className="flex gap-2">
      <a
        href={REGISTRATION_FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 bg-[#5D1528] text-white text-sm font-bold py-3 rounded-lg text-center"
      >
        Register now
      </a>
      <a
        href={`tel:${ADMISSIONS_PHONE_TEL}`}
        className="flex-1 bg-[#F3D03E] text-[#5D1528] text-sm font-bold py-3 rounded-lg text-center"
      >
        Call admissions
      </a>
    </div>
  </div>
);

export {
  VacationHero,
  ProgramGlance,
  ShortAnswer,
  SummerContrast,
  ProgramJourney,
  TakeHomeStrip,
  BeyondClassroom,
  PhotoStrip,
  VacationFaq,
  UrgencyBand,
  VacationRegister,
  SchoolStrip,
  MobileCtaBar,
};

import React from 'react';
import { REGISTRATION_FORM_URL } from '@/lib/registration';

// Page sections for the summer vacation classes page.

const glanceItems = [
  { label: 'Grades', value: '6th - 10th' },
  { label: 'Program Dates', value: '2 Apr - 24 May' },
  { label: 'Duration', value: '45 Days' },
  { label: 'Timings & Fee', value: 'Call Office' },
];

const ProgramGlance = () => (
  <div className="relative z-20 container mx-auto px-4 -mt-12">

    {/* Wide maroon strip, same treatment as the home page stats bar */}
    <div className="bg-[#5D1528] rounded-3xl shadow-[0_20px_50px_rgba(93,21,40,0.3)] p-6 md:p-10 border border-[#F3D03E]/30">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-[#F3D03E]/20">
        {glanceItems.map((item, i) => (
          <div
            key={i}
            className={`flex flex-col items-center justify-center text-center px-2 md:px-4 group ${i > 1 ? 'pt-6 md:pt-0' : ''}`}
          >
            <span className="text-lg sm:text-xl md:text-2xl font-serif font-bold text-[#F3D03E] mb-2 group-hover:scale-105 transition-transform duration-300">
              {item.value}
            </span>
            <span className="text-white/80 text-xs md:text-sm font-bold uppercase tracking-widest">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <p className="text-center text-white/60 text-xs md:text-sm mt-8">
        Program runs 2 April to 24 May 2027, a total of 45 days. Call the admissions office for timings and fee.
      </p>
    </div>
  </div>
);

const pillars = [
  {
    title: 'Strong Subject Foundation',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 0 6-3 6-7 0 4 3 7 6 7v-5" />
      </svg>
    ),
    points: [
      'Maths & Science with hands-on models',
      'English reading, grammar and writing',
      'Happy Start bridge course',
    ],
  },
  {
    title: 'Personality Development',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <path d="M12 19v3" />
      </svg>
    ),
    points: ['Stage speaking', 'Communication', 'Presentation'],
  },
  {
    title: 'Real-Time Projects & AI',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="8" width="16" height="12" rx="2" />
        <path d="M12 4v4M8 14h.01M16 14h.01M9 20v2M15 20v2" />
      </svg>
    ),
    points: [
      'Build a sensor-based smart bot from scratch',
      'AI from basics to a first generative AI project',
    ],
  },
];

const ProgramPillars = () => (
  <section className="relative bg-[#FDFBF7] py-20 px-8 overflow-hidden">

    {/* Subtle dot texture, same as the home page features section */}
    <div
      className="absolute inset-0 opacity-[0.4]"
      style={{
        backgroundImage: 'radial-gradient(#5D1528 0.5px, transparent 0.5px)',
        backgroundSize: '24px 24px',
      }}
    ></div>

    <div className="relative z-10">
      <h2 className="animate-on-scroll text-3xl md:text-4xl font-serif font-bold text-[#5D1528] mb-2 text-center">
        Three Parts, One Summer
      </h2>

      <div className="flex items-center justify-center gap-2 mb-6">
        <div className="h-[1px] w-12 bg-[#F3D03E]"></div>
        <div className="w-2 h-2 rotate-45 bg-[#F3D03E]"></div>
        <div className="h-[1px] w-12 bg-[#F3D03E]"></div>
      </div>

      <p className="animate-on-scroll text-gray-600 max-w-2xl mx-auto mb-14 text-center" style={{ animationDelay: '0.1s' }}>
        Subjects, personality and real projects, taught in small batches on a safe campus.
      </p>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {pillars.map((item, i) => (
          <div
            key={item.title}
            style={{ animationDelay: `${0.2 + i * 0.1}s` }}
            className="animate-on-scroll group bg-white p-8 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-transparent hover:border-[#F3D03E] flex flex-col"
          >
            <div className="w-16 h-16 bg-[#5D1528]/5 text-[#5D1528] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#5D1528] group-hover:text-white transition-colors duration-300">
              {item.icon}
            </div>

            <h3 className="font-bold text-[#5D1528] mb-5 text-lg font-serif text-center">
              {item.title}
            </h3>

            <ul className="space-y-3">
              {item.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-gray-600 leading-relaxed">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#F3D03E] mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const BeyondClassroom = () => (
  <section className="py-20 bg-white px-8">
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">

      {/* Beyond the classroom */}
      <div className="bg-[#FDFBF7] p-10 rounded-3xl shadow-sm border border-gray-100 relative overflow-hidden animate-on-scroll">
        <div className="absolute top-0 right-0 w-28 h-28 bg-[#F3D03E]/10 rounded-bl-full"></div>

        <h3 className="text-2xl font-serif font-bold text-[#5D1528] mb-6">Beyond the Classroom</h3>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#F3D03E]/20 text-[#5D1528] rounded-lg flex items-center justify-center flex-shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21c4.97 0 9-4.03 9-9S16.97 3 12 3 3 7.03 3 12s4.03 9 9 9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18M3 12h18" />
              </svg>
            </div>
            <div>
              <h4 className="font-bold text-[#5D1528] text-lg">Campus Green Lab</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                Learning that happens outdoors, in our own green lab on campus.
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
              <h4 className="font-bold text-[#5D1528] text-lg">One Industrial Tour</h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                A day out seeing how real work gets done.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Takeaways */}
      <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 relative animate-on-scroll" style={{ animationDelay: '0.1s' }}>
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#F3D03E]/10 rounded-bl-full"></div>

        <h3 className="text-2xl font-serif font-bold text-[#5D1528] mb-6">What Students Take Home</h3>

        <ul className="grid sm:grid-cols-2 gap-4">
          {['A working prototype', 'Stage confidence', 'AI skills', 'A certificate'].map((item) => (
            <li key={item} className="flex items-center gap-3 bg-[#5D1528]/5 rounded-xl px-4 py-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#5D1528] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              <span className="font-bold text-[#5D1528] text-sm">{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 p-6 bg-[#5D1528] rounded-xl text-white text-center">
          <p className="font-bold mb-2">No prior coding needed</p>
          <p className="text-sm opacity-80">
            Limited seats, small batches, safe campus and school bus transport.
          </p>
        </div>
      </div>

    </div>
  </section>
);

const phones = [
  { display: '95910 43381', tel: '+919591043381' },
  { display: '95380 01300', tel: '+919538001300' },
  { display: '98862 28821', tel: '+919886228821' },
  { display: '98806 10767', tel: '+919880610767' },
];

const VacationRegister = () => (
  <section id="register" className="py-20 bg-[#FDFBF7] px-8">
    <div className="max-w-7xl mx-auto">

      <h2 className="animate-on-scroll text-3xl md:text-4xl font-serif font-bold text-[#5D1528] mb-2 text-center">
        Register for the Summer
      </h2>

      <div className="flex items-center justify-center gap-2 mb-6">
        <div className="h-[1px] w-12 bg-[#F3D03E]"></div>
        <div className="w-2 h-2 rotate-45 bg-[#F3D03E]"></div>
        <div className="h-[1px] w-12 bg-[#F3D03E]"></div>
      </div>

      <p className="animate-on-scroll text-gray-600 max-w-2xl mx-auto mb-8 text-center" style={{ animationDelay: '0.1s' }}>
        Fill the application form online, or register by phone or WhatsApp. Call the admissions office for timings and fee.
      </p>

      <div className="flex justify-center mb-14 animate-on-scroll" style={{ animationDelay: '0.15s' }}>
        <a
          href={REGISTRATION_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#5D1528] text-white font-bold py-3.5 px-8 rounded shadow-lg hover:bg-[#F3D03E] hover:text-[#5D1528] hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
        >
          Fill the Application Form
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>

      <div className="grid md:grid-cols-3 gap-8">

        {/* Phones */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 animate-on-scroll">
          <div className="w-12 h-12 bg-[#F3D03E]/20 text-[#5D1528] rounded-lg flex items-center justify-center mb-5">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>

          <h3 className="font-serif font-bold text-[#5D1528] text-lg mb-4">Phone or WhatsApp</h3>

          <ul className="space-y-3">
            {phones.map((phone) => (
              <li key={phone.tel} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <a href={`tel:${phone.tel}`} className="font-bold text-[#5D1528] hover:text-[#F3D03E] transition-colors">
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

        {/* Email */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 animate-on-scroll" style={{ animationDelay: '0.1s' }}>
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
        </div>

        {/* Address */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 animate-on-scroll" style={{ animationDelay: '0.2s' }}>
          <div className="w-12 h-12 bg-[#F3D03E]/20 text-[#5D1528] rounded-lg flex items-center justify-center mb-5">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>

          <h3 className="font-serif font-bold text-[#5D1528] text-lg mb-4">Visit Us</h3>

          <p className="text-gray-600 leading-relaxed">
            Near Navanur bridge,<br />
            Tadasinguppi,<br />
            Dharwad 580009
          </p>
        </div>

      </div>

      {/* Trust strip */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 animate-on-scroll">
        {[
          'No prior coding needed',
          'Limited seats',
          'Small batches',
          'Safe campus',
          'School bus transport',
          'Certificate and parent demo day',
        ].map((item) => (
          <div key={item} className="flex items-center gap-2 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#F3D03E] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-xs font-bold text-[#5D1528] leading-snug">{item}</span>
          </div>
        ))}
      </div>

    </div>
  </section>
);

export { ProgramGlance, ProgramPillars, BeyondClassroom, VacationRegister };

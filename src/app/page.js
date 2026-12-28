import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/home/Hero';
import Stats from '@/components/home/Stats';
import VacationBanner from '@/components/vacation/VacationBanner';
import Features from '@/components/home/Features';
import Experience from '@/components/home/Experience';
import Testimonials from '@/components/home/Testimonials';
import CTASection from '@/components/home/CTASection';
import Footer from '@/components/layout/Footer';
import { pageMetadata } from '@/lib/seo';

const faqs = [
  {
    q: 'What is TGSE?',
    a: 'The Global School of Excellence (TGSE) is a Karnataka State Board school in Dharwad for Grade 1 to 10, at Tadasinakoppa near Navalur Bridge. It is part of the Excellent Group of Institutions.',
  },
  {
    q: 'Which board and which classes?',
    a: 'Karnataka State Board, Grade 1 to 10.',
  },
  {
    q: 'Does the school run summer classes?',
    a: 'Yes. A 45-day summer programme runs from 2 April to 24 May 2027 for students going into Class 6 to 10, covering Maths, Science and English foundations, personality development, and an AI and robotics project.',
  },
  {
    q: 'Where is the school?',
    a: 'Near Navalur Bridge, Tadasinakoppa, Dharwad 580114, on the Pune-Bengaluru road that links Dharwad and Hubballi.',
  },
  {
    q: 'How do I apply, or ask about admissions?',
    a: 'Fill the enquiry form on the admissions or summer classes page, or call the admissions office on 95910 43381. The school email is principal@tgse.org.in.',
  },
];

const moments = [
  {
    src: '/home/campus-entrance.jpg',
    alt: 'Students and teachers at the flag hoisting in front of the TGSE entrance',
    tilt: 'sm:-rotate-2',
    wide: true,
  },
  {
    src: '/home/celebration.jpg',
    alt: 'Students in festive clothes celebrating with confetti in the school ground',
    tilt: 'sm:rotate-1',
    wide: false,
  },
  {
    src: '/home/festive-day.jpg',
    alt: 'Children in colourful festive dress walking across the school ground',
    tilt: 'sm:-rotate-1',
    wide: false,
  },
];

function MomentsStrip() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-14 sm:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">

        <div className="mb-7 text-center md:mb-10">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C9A227] md:text-xs">
            Life at TGSE
          </span>
          <h2 className="mt-2 font-serif text-[1.9rem] font-bold leading-tight text-[#5D1528] sm:text-3xl md:text-4xl sm:leading-9 md:leading-10">
            Little moments from our campus
          </h2>
          <Link
            href="/gallery"
            className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#5D1528] underline decoration-[#F3D03E] decoration-2 underline-offset-4 transition-colors hover:text-[#C9A227]"
          >
            See the gallery
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 md:gap-6">
          {moments.map((m) => (
            <figure
              key={m.src}
              className={`${m.wide ? 'col-span-2 sm:col-span-1' : ''} ${m.tilt} overflow-hidden rounded-[1.25rem] border-[5px] border-white bg-white shadow-[0_12px_30px_rgba(93,21,40,0.14)] transition-transform duration-300 hover:rotate-0 hover:scale-[1.02] sm:border-[6px]`}
            >
              <Image
                src={m.src}
                alt={m.alt}
                width={900}
                height={675}
                sizes={m.wide ? '(max-width: 640px) 100vw, 33vw' : '(max-width: 640px) 50vw, 33vw'}
                className="aspect-[4/3] w-full object-cover"
              />
            </figure>
          ))}
        </div>

      </div>
    </section>
  );
}

export const metadata = pageMetadata({
  title: 'The Global School of Excellence, Dharwad | Summer Classes',
  description:
    'Summer vacation classes for Grade 6 to 10 in Dharwad, 2 April to 24 May 2027, at a Karnataka State Board school for Grade 1 to 10.',
  path: '/',
  image: '/gallery/complete.jpeg',
  imageAlt: 'Students at The Global School of Excellence, Dharwad',
});

export default function LandingPage() {
  return (
    <div className="min-h-screen font-sans text-gray-800 bg-white flex flex-col overflow-x-hidden">
      {/* Small motion helpers used by the home page doodles. Tailwind comes from
          the CDN, so the keyframes live here rather than in a config file. */}
      <style>{`
        @keyframes tgse-float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(4deg); }
        }
        @keyframes tgse-float-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }
        @keyframes tgse-wiggle {
          0%, 100% { transform: rotate(-4deg); }
          50% { transform: rotate(4deg); }
        }
        @keyframes tgse-sway {
          0%, 100% { transform: rotate(-2deg); }
          50% { transform: rotate(2deg); }
        }
        .tgse-float { animation: tgse-float 7s ease-in-out infinite; }
        .tgse-float-slow { animation: tgse-float-slow 9s ease-in-out infinite; }
        .tgse-wiggle { animation: tgse-wiggle 6s ease-in-out infinite; }
        .tgse-sway { animation: tgse-sway 5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .tgse-float, .tgse-float-slow, .tgse-wiggle, .tgse-sway { animation: none; }
        }
      `}</style>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <VacationBanner />
        <Features />
        <Stats />
        <Experience />
        <MomentsStrip />
        <Testimonials />
        <CTASection />

        <section className="bg-[#FDFBF7] py-12 md:py-16 px-5 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
              Questions parents ask about TGSE
            </h2>
            <div className="mt-6 divide-y divide-[#5D1528]/10 border-y border-[#5D1528]/10">
              {faqs.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-bold text-[#5D1528]">
                    <span className="text-sm md:text-base">{faq.q}</span>
                    <span className="shrink-0 w-7 h-7 rounded-full bg-[#5D1528]/5 text-[#5D1528] flex items-center justify-center group-open:bg-[#F3D03E] group-open:rotate-45 transition-all duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </summary>
                  <p className="pb-4 pr-8 text-sm md:text-base text-gray-600 leading-relaxed md:leading-6">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            '@id': 'https://tgse.org.in/#faq',
            mainEntity: faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: { '@type': 'Answer', text: faq.a },
            })),
          }),
        }}
      />
    </div>
  );
}


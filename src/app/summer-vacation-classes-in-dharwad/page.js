import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/shared/PageHero';
import { NAP, pageMetadata } from '@/lib/seo';

// The tuition-first angle for the same 45-day programme. /vacation-classes owns
// the "summer vacation classes / summer coaching classes" phrasing and carries
// the registration; this page answers the "summer tuition" queries without
// repeating it, and sends parents there to register.
// Nothing here is a number, a date or a claim the school has not stated.

export const metadata = pageMetadata({
  title: 'Summer Tuition for Class 6 to 10 in Dharwad | TGSE',
  description:
    'Summer tuition in Dharwad for Class 6 to 10: 45 days from 2 April to 24 May 2027 at The Global School of Excellence, with Maths, Science and English taught again from the basics.',
  path: '/summer-vacation-classes-in-dharwad',
});

const faqs = [
  {
    q: 'Is this summer tuition or a summer camp?',
    a: 'It is tuition. The 45 days go to Maths, Science and English rebuilt from the basics, with the school’s own teachers. Stage speaking and the AI and robotics project are part of the same days, not a separate camp.',
  },
  {
    q: 'Which classes is the summer tuition for?',
    a: 'Students going into Class 6, 7, 8, 9 or 10. Batches are small, and the admissions office confirms the seat position for your child’s class before you pay anything.',
  },
  {
    q: 'My child is weak in Maths. Is this the right fit?',
    a: 'The Maths and Science work starts from the ground up, with hands-on models rather than notes, and the programme includes a Happy Start bridge course for the move into the next class. Call the admissions office and describe where your child is; they will tell you whether the batch fits.',
  },
  {
    q: 'How is this different from a private tuition batch?',
    a: 'It is run by the school itself, on its own campus, with its own teachers, its science and computer labs, and the same small-batch approach it uses through the year. Most summer options in Dharwad rent a room for six weeks.',
  },
  {
    q: 'Is it only for children already studying at TGSE?',
    a: 'No. Students from other schools in Dharwad and Hubballi join every year.',
  },
  {
    q: 'What are the timings and the fee?',
    a: `Both come from the admissions office, per batch and per class, on ${NAP.admissionsPhoneDisplay}. The school does not publish either online, and this page will not guess them.`,
  },
];

export default function SummerTuitionPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-20">
        <PageHero
          title="Summer tuition for Class 6 to 10"
          highlight="in Dharwad"
          subtitle="45 days of Maths, Science and English rebuilt from the basics at The Global School of Excellence, 2 April to 24 May 2027."
        />

        <section className="bg-[#FDFBF7] py-12 md:py-16 px-5 md:px-8">
          <div className="max-w-3xl mx-auto">
            {/* Answer first: one paragraph that stands on its own if an AI assistant quotes it. */}
            <p className="text-lg md:text-xl leading-relaxed text-gray-800">
              Summer tuition in Dharwad for Class 6 to 10 runs for 45 days, from 2 April to 24 May
              2027, at The Global School of Excellence near Navalur Bridge in Tadasinakoppa. The
              mornings go to Maths, Science and English taught again from the basics by the
              school’s own teachers, with hands-on models rather than notes. Fees and batch timings
              are given by the admissions office on {NAP.admissionsPhoneDisplay}.
            </p>

            <h2 className="mt-10 text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
              What the 45 days actually cover
            </h2>
            <p className="mt-4 text-gray-700 leading-relaxed">
              Maths and Science with hands-on models, English reading, grammar and writing, and a
              Happy Start bridge course for the move into the next class. The afternoons go to stage
              speaking and communication, then to project work: students build and code a
              sensor-based smart bot and a first generative AI project, and demonstrate both on
              parent demo day. School bus transport is available, and the school keeps the batches
              small.
            </p>

            <h2 className="mt-10 text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
              How it differs from a rented tuition batch
            </h2>
            <p className="mt-4 text-gray-700 leading-relaxed">
              Most summer options in Dharwad are tuition batches that rent a room for six weeks.
              This one is run by the school, on its own campus, with its own teachers, its science
              and computer labs, and the same small-batch approach it uses through the year. That is
              what makes the project work possible: students build, wire and code something real,
              and show it to parents on the last day rather than carrying home a notebook.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/vacation-classes"
                className="inline-flex items-center justify-center gap-2 bg-[#5D1528] text-white font-bold py-3.5 px-7 rounded-lg hover:bg-[#4a1120] transition-colors"
              >
                See the programme and register
              </Link>
              <a
                href={`tel:${NAP.admissionsPhoneE164}`}
                className="inline-flex items-center justify-center gap-2 bg-[#F3D03E] text-[#5D1528] font-bold py-3.5 px-7 rounded-lg hover:bg-white transition-colors"
              >
                Call {NAP.admissionsPhoneDisplay}
              </a>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 md:py-16 px-5 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
              Questions parents ask about summer tuition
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
                  <p className="pb-4 pr-8 text-sm md:text-base text-gray-600 leading-relaxed md:leading-6">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>

            <p className="mt-8 text-sm text-gray-600 leading-relaxed">
              More on the same programme:{' '}
              <Link href="/vacation-classes" className="underline underline-offset-4 text-[#5D1528]">
                summer vacation classes in Dharwad
              </Link>
              ,{' '}
              <Link href="/summer-classes-fees-and-dates" className="underline underline-offset-4 text-[#5D1528]">
                fees, timings and dates
              </Link>
              , the{' '}
              <Link href="/summer-ai-and-robotics-classes" className="underline underline-offset-4 text-[#5D1528]">
                AI and robotics project
              </Link>
              , the{' '}
              <Link href="/personality-development-classes-dharwad" className="underline underline-offset-4 text-[#5D1528]">
                personality development part
              </Link>{' '}
              or{' '}
              <Link href="/contact" className="underline underline-offset-4 text-[#5D1528]">
                contact the campus
              </Link>
              .
            </p>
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
            '@id': 'https://tgse.org.in/summer-vacation-classes-in-dharwad#faq',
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

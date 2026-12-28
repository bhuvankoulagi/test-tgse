import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/shared/PageHero';
import { NAP, pageMetadata } from '@/lib/seo';

// Built to answer the broad query people actually type, "summer vacation classes
// in Dharwad", in the first sentence, then back it with the facts the school has
// given us. Nothing here is a number, a date or a claim the school has not stated.

export const metadata = pageMetadata({
  title: 'Summer Vacation Classes in Dharwad (2027) | TGSE',
  description:
    'Summer vacation classes in Dharwad for 2027: 45 days from 2 April to 24 May at The Global School of Excellence, for students going into Class 6 to 10. Maths, Science, English, stage speaking and a hands-on AI and robotics project.',
  path: '/summer-vacation-classes-in-dharwad',
});

const facts = [
  {
    term: 'What it is',
    answer:
      'A 45-day summer vacation programme run by the school itself, not a rented coaching room: Maths, Science and English foundations, stage speaking and communication, and a hands-on AI and robotics project.',
  },
  {
    term: 'When',
    answer: '2 April to 24 May 2027, 45 days in all.',
  },
  {
    term: 'Who',
    answer:
      'Students going into Class 6, 7, 8, 9 or 10. No prior coding experience is needed for the project and AI work.',
  },
  {
    term: 'Where',
    answer: `On the TGSE campus at ${NAP.street}, ${NAP.city} ${NAP.postalCode}, ${NAP.region}, on the road between Dharwad and Hubballi.`,
  },
  {
    term: 'What it costs',
    answer: `The school does not publish a fee. The admissions office quotes the fee for your child's class and the batch timings when you call ${NAP.admissionsPhoneDisplay}.`,
  },
  {
    term: 'How to join',
    answer:
      'Fill the enquiry form on the summer classes page, or call or WhatsApp the admissions office. Seats are limited and batches are small, so the office confirms availability before you pay anything.',
  },
];

const faqs = [
  {
    q: 'Which are the summer vacation classes in Dharwad for 2027?',
    a: `The Global School of Excellence runs a 45-day summer vacation programme from 2 April to 24 May 2027 on its campus at ${NAP.street}, ${NAP.city}, for students going into Class 6 to 10. It covers Maths, Science and English foundations, stage speaking and communication, and a hands-on AI and robotics project.`,
  },
  {
    q: 'Is it only for students of the school?',
    a: 'No. The summer classes are open to students going into Class 6 to 10 from other schools in Dharwad and Hubballi as well. Call the admissions office to check the seat position for your child’s class.',
  },
  {
    q: 'What does a day look like?',
    a: 'Mornings go to Maths, Science and English, rebuilt from the basics with hands-on models rather than notes. The afternoons go to stage speaking and personality development, and to the project work: building and coding a sensor-based smart bot, then a first generative AI project.',
  },
  {
    q: 'Is coding experience needed?',
    a: 'No. The AI and robotics work starts from zero, and the school says no prior coding is needed. Students who already code get pushed further on the same project.',
  },
  {
    q: 'What do students take away at the end?',
    a: 'A working prototype they built and coded themselves, a first AI project, a certificate handed over on parent demo day, and the classwork from 45 days of Maths, Science and English.',
  },
  {
    q: 'What are the timings and the fee?',
    a: `Both come from the admissions office, per batch and per class, on ${NAP.admissionsPhoneDisplay}. The school does not publish either online, and this page will not guess them.`,
  },
  {
    q: 'Is transport available?',
    a: 'Yes, school bus transport is available for the summer classes. Ask about the route for your area when you call.',
  },
];

export default function SummerVacationClassesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-20">
        <PageHero
          title="Summer vacation classes"
          highlight="in Dharwad, 2027"
          subtitle="45 days from 2 April to 24 May 2027 at The Global School of Excellence, for students going into Class 6 to 10."
        />

        <section className="bg-[#FDFBF7] py-12 md:py-16 px-5 md:px-8">
          <div className="max-w-3xl mx-auto">
            {/* Answer first: one paragraph that stands on its own if an AI assistant quotes it. */}
            <p className="text-lg md:text-xl leading-relaxed text-gray-800">
              Summer vacation classes in Dharwad for 2027 run for 45 days, from 2 April to 24 May,
              at The Global School of Excellence near Navalur Bridge in Tadasinakoppa. The
              programme is for students going into Class 6, 7, 8, 9 or 10 and covers Maths,
              Science and English foundations, stage speaking and communication, and a hands-on
              AI and robotics project in which every student builds and codes a sensor-based smart
              bot. Fees and batch timings are given by the admissions office on{' '}
              {NAP.admissionsPhoneDisplay}.
            </p>

            <dl className="mt-8 bg-white rounded-2xl border border-[#5D1528]/10 p-5 md:p-7 shadow-sm">
              {facts.map((item) => (
                <div
                  key={item.term}
                  className="sm:grid sm:grid-cols-[150px_1fr] sm:gap-5 border-b border-[#5D1528]/10 pb-4 mb-4 last:border-0 last:pb-0 last:mb-0"
                >
                  <dt className="text-[10px] font-bold uppercase tracking-widest text-[#5D1528]/60 mb-1 sm:mb-0 sm:pt-0.5">
                    {item.term}
                  </dt>
                  <dd className="text-gray-700 leading-relaxed text-sm md:text-base md:leading-6">
                    {item.answer}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:${NAP.admissionsPhoneE164}`}
                className="inline-flex items-center justify-center gap-2 bg-[#5D1528] text-white font-bold py-3.5 px-7 rounded-lg hover:bg-[#4a1120] transition-colors"
              >
                Call {NAP.admissionsPhoneDisplay}
              </a>
              <Link
                href="/vacation-classes"
                className="inline-flex items-center justify-center gap-2 bg-[#F3D03E] text-[#5D1528] font-bold py-3.5 px-7 rounded-lg hover:bg-white transition-colors"
              >
                See the full programme
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 md:py-16 px-5 md:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
              Why a school-run summer programme
            </h2>
            <p className="mt-4 text-gray-700 leading-relaxed text-sm md:text-base md:leading-7">
              Most summer options in Dharwad are tuition batches that rent a room for six weeks.
              This one is run by the school, on its own campus, with its own teachers, its science
              and computer labs, and the same small-batch approach it uses through the year. That
              is what makes the project work possible: students build, wire and code something
              real, and demonstrate it to parents on the last day rather than carrying home a
              notebook.
            </p>
            <p className="mt-4 text-gray-700 leading-relaxed text-sm md:text-base md:leading-7">
              It is also not only for children already at the school. Students from other schools
              in Dharwad and Hubballi join every year, which is why batches are confirmed on the
              phone before payment.
            </p>

            <h2 className="mt-10 text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
              Summer vacation classes in Dharwad: questions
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
              More on the programme:{' '}
              <Link href="/vacation-classes" className="underline underline-offset-4 text-[#5D1528]">
                summer coaching and vacation classes
              </Link>
              , the{' '}
              <Link href="/summer-ai-and-robotics-classes" className="underline underline-offset-4 text-[#5D1528]">
                AI and robotics project
              </Link>
              ,{' '}
              <Link href="/summer-classes-fees-and-dates" className="underline underline-offset-4 text-[#5D1528]">
                fees, timings and dates
              </Link>
              , the{' '}
              <Link href="/courses" className="underline underline-offset-4 text-[#5D1528]">
                year-round courses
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

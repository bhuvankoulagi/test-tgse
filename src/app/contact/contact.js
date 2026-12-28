import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Contact from '@/components/contact/Contact';
import PageHero from '@/components/shared/PageHero';
import { pageMetadata } from '@/lib/seo';

const faqs = [
  {
    q: 'What is the school phone number?',
    a: 'Call +91 98862 28821 or +91 98806 10767. For admissions and the summer classes, the admissions office is on 95910 43381.',
  },
  {
    q: 'What is the school email address?',
    a: 'principal@tgse.org.in. It is the only email the school publishes.',
  },
  {
    q: 'Where is the school?',
    a: 'Near Navalur Bridge, Tadasinakoppa, Dharwad 580114, Karnataka, on the Pune-Bengaluru road that links Dharwad and Hubballi.',
  },
  {
    q: 'What are the office hours?',
    a: 'Monday to Friday, 8:00 AM to 4:00 PM, and Saturday, 9:00 AM to 1:00 PM.',
  },
  {
    q: 'How do I ask about admissions or the summer classes?',
    a: 'Fill the enquiry form on the summer classes page, or call the admissions office on 95910 43381.',
  },
];

export const metadata = pageMetadata({
  title: 'Contact TGSE | School in Dharwad, Karnataka',
  description:
    'Contact The Global School of Excellence: Near Navalur bridge, Tadasinakoppa, Dharwad 580114, Karnataka. Call +91 98862 28821 or email principal@tgse.org.in.',
  path: '/contact',
  imageAlt: 'The Global School of Excellence campus, Dharwad',
});

export default function ContactPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow pt-20">
                <PageHero
                    title="Contact"
                    highlight="Us"
                    subtitle="The Global School of Excellence is at Near Navalur Bridge, Tadasinakoppa, Dharwad 580114. Call +91 98862 28821 or +91 98806 10767, the admissions office on 95910 43381, or write to principal@tgse.org.in."
                />
                <Contact />

                <section className="bg-[#FDFBF7] py-12 md:py-16 px-5 md:px-8">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#5D1528]">
                            How to reach TGSE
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
                        '@id': 'https://tgse.org.in/contact#faq',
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


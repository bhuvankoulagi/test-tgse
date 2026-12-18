import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageHero from '@/components/shared/PageHero';
import { REGISTRATION_FORM_URL } from '@/lib/registration';
import {
  ProgramGlance,
  ProgramPillars,
  BeyondClassroom,
  VacationRegister,
} from '@/components/vacation/VacationSections';

export const metadata = {
  title: 'Summer Vacation Classes | TGSE',
  description:
    'Admissions open for summer vacation classes at TGSE, Grade 6th to 10th. 2 April to 24 May 2027, 45 days of subjects, personality development and real-time projects with AI.',
};

export default function VacationClassesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-20">
        <PageHero
          title="Summer Vacation"
          highlight="Classes"
          subtitle="Admissions open for Grade 6th to 10th. This summer, learn Skills, AI & Subjects, from 2 April to 24 May 2027, a total of 45 days."
        >
          <a
            href={REGISTRATION_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#F3D03E] text-[#5D1528] font-bold py-3 px-8 rounded shadow-lg hover:bg-white hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            Register Now
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </PageHero>

        <ProgramGlance />
        <ProgramPillars />
        <BeyondClassroom />
        <VacationRegister />

        {/* School identity strip */}
        <section className="bg-gradient-hero py-14 text-center text-white px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-4">
              Under The Global School of Excellence
            </h2>
            <p className="text-white/80 leading-relaxed">
              Excellent Group of Institutions, with 30+ years of teaching behind it.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

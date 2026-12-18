import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  VacationHero,
  ProgramGlance,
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
} from '@/components/vacation/VacationSections';

export const metadata = {
  title: 'Summer Vacation Classes 2027 | TGSE',
  description:
    'Admissions open for summer vacation classes at TGSE, Grade 6th to 10th. 2 April to 24 May 2027, 45 days of subjects, personality development and real-time projects with AI, on the TGSE campus in Dharwad.',
};

export default function VacationClassesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FDFBF7]">
      <Navbar />
      <main className="flex-grow pt-20 pb-20 md:pb-0">
        <VacationHero />
        <ProgramGlance />
        <SummerContrast />
        <ProgramJourney />
        <TakeHomeStrip />
        <BeyondClassroom />
        <PhotoStrip />
        <VacationFaq />
        <UrgencyBand />
        <VacationRegister />
        <SchoolStrip />
      </main>
      <Footer />
      <MobileCtaBar />
    </div>
  );
}

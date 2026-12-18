import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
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
} from '@/components/vacation/VacationSections';
import {
  breadcrumbJsonLd,
  pageMetadata,
  vacationCourseJsonLd,
  vacationFaqJsonLd,
} from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Summer Vacation Classes in Dharwad | Class 6 to 10 | TGSE',
  description:
    'Summer vacation classes in Dharwad for Class 6 to 10 at TGSE: 45 days from 2 April to 24 May 2027 covering Maths, Science, English, personality development and real-time AI projects.',
  path: '/vacation-classes',
  image: '/2.jpeg',
  imageAlt: 'TGSE students presenting the soil profile model they built',
});

export default function VacationClassesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FDFBF7]">
      <Navbar />
      <main className="flex-grow pt-20 pb-20 md:pb-0">
        <VacationHero />
        <ProgramGlance />
        <ShortAnswer />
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

      {/* The programme, the FAQ and the page's place in the site, as JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(vacationCourseJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(vacationFaqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
    </div>
  );
}

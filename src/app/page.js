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

export const metadata = pageMetadata({
  title: 'The Global School of Excellence, Dharwad | TGSE',
  description:
    'A Karnataka State Board school in Dharwad for Grade 1 to 10, with admissions open for 2026-27 and summer vacation classes for Class 6 to 10 from 2 April to 24 May 2027.',
  path: '/',
  image: '/gallery/complete.jpeg',
  imageAlt: 'Students learning at The Global School of Excellence, Dharwad',
});

export default function LandingPage() {
  return (
    <div className="min-h-screen font-sans text-gray-800 bg-white flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <VacationBanner />
        <Features />
        <Stats />
        <Experience />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

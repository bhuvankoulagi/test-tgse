import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Contact from '@/components/contact/Contact';
import PageHero from '@/components/shared/PageHero';
import { pageMetadata } from '@/lib/seo';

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
                    subtitle="We believe in open communication and building strong relationships with our families. Whether you're a prospective parent, a current member of our community, or just curious, we'd love to hear from you."
                />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}

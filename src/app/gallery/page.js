import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Gallery from '../../components/gallery/Gallery';
import PageHero from '@/components/shared/PageHero';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'School Gallery | TGSE, Dharwad',
  description:
    'Photographs from The Global School of Excellence in Dharwad: classroom projects, stage events, sports and everyday campus life.',
  path: '/gallery',
  imageAlt: 'Students at The Global School of Excellence, Dharwad',
});

export default function GalleryPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow pt-20">
                <PageHero
                    title="Photo"
                    highlight="Gallery"
                    subtitle="Explore moments from our school events, activities, and campus life."
                />
                <Gallery />
            </main>
            <Footer />
        </div>
    );
}

import Navbar from "@/components/common/Navbar";
import GallerySection from "@/components/gallery/GallerySection";
import Footer from "@/components/common/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";

export const metadata = {
  title: 'Photo Gallery',
  description: 'Photographs of Excellent Coaching Classes, Dharwad: classrooms, students and activities at the Bharati Nagar centre.',
  alternates: {
    canonical: '/gallery',
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: '/gallery',
    siteName: "Excellent Coaching Classes, Dharwad",
    title: 'Photo Gallery',
    description: 'Photographs of Excellent Coaching Classes, Dharwad: classrooms, students and activities at the Bharati Nagar centre.',
    images: [
      {
        url: "/assets/img50.png",
        alt: "Excellent Coaching Classes, Dharwad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Photo Gallery',
    description: 'Photographs of Excellent Coaching Classes, Dharwad: classrooms, students and activities at the Bharati Nagar centre.',
    images: ["/assets/img50.png"],
  },
};


export default function Gallery() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <GallerySection />
            <Footer />
            <WhatsAppButton />
        </main>
    );
}

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeaturedTours from '@/components/FeaturedTours';
import WhyChooseUs from '@/components/WhyChooseUs';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
import InquiryForm from '@/components/InquiryForm';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAFAF9] font-sans text-gray-900">
      <Navbar />
      <Hero />
      <FeaturedTours />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <InquiryForm />
      <FAQ />
      <Footer />
    </main>
  );
}

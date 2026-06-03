import PromoBanner from '@/components/PromoBanner';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Team from '@/components/Team';
import WhyChooseUs from '@/components/WhyChooseUs';
import Portfolio from '@/components/Portfolio';
import Testimonials from '@/components/Testimonials';
import ROICalculator from '@/components/ROICalculator';
import Insights from '@/components/Insights';
import FAQ from '@/components/FAQ';
import Schedule from '@/components/Schedule';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';

export default function Home() {
  return (
    <main>
      <PromoBanner />
      <Header />
      <Hero />
      <About />
      <Services />
      <Process />
      <Team />
      <WhyChooseUs />
      <Portfolio />
      <Testimonials />
      <ROICalculator />
      <Insights />
      <FAQ />
      <Schedule />
      <Contact />
      <Footer />
      <FloatingActions />
    </main>
  );
}

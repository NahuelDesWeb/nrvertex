import Header from '@/components/header';
import HeroSection from '@/components/hero-section';
import FeaturesSection from '@/components/features-section';
import ServicesSection from '@/components/services-section';
import TestimonialsSection from '@/components/testimonials-section';
import PricingSection from '@/components/pricing-section';
import ContactSection from '@/components/contact-section';
import Footer from '@/components/footer';
import AiChatbot from '@/components/ai-chatbot';
import BackToTop from '@/components/back-to-top';
import AboutSection from '@/components/about-section';
import AnimatedSection from '@/components/animated-section';
import AuditSection from '@/components/audit-section';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AnimatedSection>
          <FeaturesSection />
        </AnimatedSection>
        <AnimatedSection>
          <AboutSection />
        </AnimatedSection>
        <AnimatedSection>
            <ServicesSection />
        </AnimatedSection>
        <AnimatedSection>
            <AuditSection />
        </AnimatedSection>
        <AnimatedSection>
          <TestimonialsSection />
        </AnimatedSection>
        <AnimatedSection>
          <PricingSection />
        </AnimatedSection>
        <AnimatedSection>
          <ContactSection />
        </AnimatedSection>
      </main>
      <Footer />
      <AiChatbot />
      <BackToTop />
    </div>
  );
}

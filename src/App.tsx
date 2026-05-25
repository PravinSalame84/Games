// UPDATED App.tsx

import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import AbacusDemo from './components/AbacusDemo';
import GallerySection from './components/GallarySection';
import CertificateSection from './components/CertificateSection';
import FeaturesSection from './components/FeaturesSection';
import FAQSection from './components/FAQSection';
import AdmissionForm from './components/AdmissionForm';
import WhatsAppButton from './components/WhatsAppButton';
import TestimonialSection from './components/TestimonialSection';

export default function App() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <Hero />

      <FeaturesSection />

      <AboutSection />

      <AbacusDemo />

      <GallerySection />

      <CertificateSection />

      <TestimonialSection />

      <FAQSection />

      <AdmissionForm />

      <WhatsAppButton />
    </main>
  );
}

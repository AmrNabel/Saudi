import { Suspense } from 'react';
import Box from '@mui/material/Box';
import dynamic from 'next/dynamic';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import CompaniesSection from '@/components/sections/CompaniesSection';
import ServicesSection from '@/components/sections/ServicesSection';
import BenefitsSection from '@/components/sections/BenefitsSection';
import WhyChooseSection from '@/components/sections/WhyChooseSection';
import TrustSection from '@/components/sections/TrustSection';
import CTASection from '@/components/sections/CTASection';
import ContactSection from '@/components/sections/ContactSection';

// Lazy load below-the-fold sections
const PostSetupSection = dynamic(
  () => import('@/components/sections/PostSetupSection'),
  {
    loading: () => (
      <Box sx={{ py: 10, textAlign: 'center', color: 'text.secondary' }}>
        Loading...
      </Box>
    ),
  }
);

export default function HomePage() {
  return (
    <>
      <Header />
      <Box component='main'>
        <HeroSection />
        <CompaniesSection />
        <ServicesSection />
        <BenefitsSection />
        <WhyChooseSection />
        <TrustSection />
        <CTASection />
        <Suspense
          fallback={<Box sx={{ py: 10, textAlign: 'center' }}>Loading...</Box>}
        >
          <PostSetupSection />
        </Suspense>
        <ContactSection />
      </Box>
      <Footer />
    </>
  );
}

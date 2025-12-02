import React from 'react'
import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import LogoBar from '@/components/LogoBar'
import CoreServices from '@/components/CoreServices'
import Benefits from '@/components/Benefits'
import WhyChoose from '@/components/WhyChoose'
import Trust from '@/components/Trust'
import CTA from '@/components/CTA'
import Contact from '@/components/Contact'
import PostSetup from '@/components/PostSetup'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Saudi Business Setup & Premium Residency | Ai Minds',
  description:
    'Launch your business in Saudi Arabia and unlock premium residency with Ai Minds. Fast-track company setup, licensing, and full investor support.'
}

export default function Page() {
  return (
    <>
      <Navbar />
      <Hero />
      <LogoBar />
      <CoreServices />
      <Benefits />
      <WhyChoose />
      <Trust />
      <CTA />
      <Contact />
      <PostSetup />
      <Footer />
    </>
  )
}

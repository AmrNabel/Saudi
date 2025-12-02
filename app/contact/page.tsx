import React from 'react'
import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Contact Us | Ai Minds – Saudi Business Setup',
  description:
    'Get in touch with Ai Minds for expert guidance on Saudi business setup, licensing, and premium residency programs. Speak directly with our certified advisors.'
}

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <Contact />
      <Footer />
    </>
  )
}

import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import AboutContent from './AboutContent'

export const metadata = {
  title: 'About NNC Digital - Digital Agency in India',
  description: 'Discover NNC Digital, a Bengaluru-based digital agency since 2015 with 35+ specialists, 2500+ projects and offices across four cities.',
  keywords: 'Digital Agency in India, Digital Agency in Bangalore, Full-Service Digital Agency, Website Development Company, Mobile App Development Company, Digital Marketing Agency, Custom CRM Development, SEO Company in Bangalore, Creative Agency in India, Web Development Agency, Video Production Company, Business Software Development, Digital Solutions Company',
  alternates: { canonical: 'https://www.nakshatranamahacreations.com/about-us' },
}

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutContent />
      </main>
      <SeoKeywords />
      <Footer />
      <WaFloat />
      <AnimObserver />
    </>
  )
}

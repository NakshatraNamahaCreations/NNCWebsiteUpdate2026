import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Landing Page Development Company in Bangalore',
  description: 'Leading Landing Page Development Company in Bangalore. Get fast, SEO-friendly landing pages for Google Ads, lead generation and business growth.',
  alternates: { canonical: `${SITE.url}/landing-page-development` },
  keywords: 'landing page design, landing page development services, landing page design company, lead generation landing page, google ads landing page design, ppc landing page design, custom landing page development, high converting landing page design, landing page development company in bangalore',
  openGraph: {
    title: 'Landing Page Development Company in Bangalore',
    description: 'Leading Landing Page Development Company in Bangalore. Get fast, SEO-friendly landing pages for Google Ads, lead generation and business growth.',
    url: `${SITE.url}/landing-page-development`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Landing Page Development NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Landing Page Development',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'India',
  description: 'Leading Landing Page Development Company in Bangalore. Get fast, SEO-friendly landing pages for Google Ads, lead generation and business growth.',
  url: `${SITE.url}/landing-page-development`,
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Landing Page Development', item: `${SITE.url}/landing-page-development` },
  ],
}

const data = {
  badge: 'Landing Page Development',
  h1: 'Landing Page Development Company ',
  h1Accent: 'for High-Converting Pages',
  lead: 'Pages That Convert Visitors into Leads',
  tagline: 'Looking for a reliable Landing Page Development Company to turn website visitors into potential customers? Nakshatra Namaha Creations offers professional landing page design and development services for Google Ads, Meta Ads, lead generation campaigns and product launches.',
  desc: 'As an experienced Landing Page Development Company, we build custom, mobile-responsive and SEO-friendly landing pages using React JS and Next JS. Our high-converting landing page design focuses on clear messaging, fast loading speeds, effective calls to action and smooth user experiences to help businesses generate quality enquiries. Get conversion-focused landing pages with fixed pricing, PageSpeed 90+ guaranteed performance and complete source code ownership.',
  stat1: '150+',
  stat1Label: 'Landing Pages Delivered',
  statsHeading: 'Trusted Landing Page Development Experts',
  trustPoints: [
    'PageSpeed 90+ Guaranteed',
    'Complete Source Code Ownership',
    'Fixed Price',
    'Zero Outsourcing',
  ],
  serviceName: 'landing page development',
  h2Features: 'Landing Page Development Services Designed for Conversions',
  featuresIntro:
    'At Nakshatra Namaha Creations, our Landing Page Development Company provides custom landing page solutions that combine modern website design, performance optimisation and conversion-focused functionality. Our landing page development services help businesses create campaign-specific pages with lead capture forms, CRM integration, conversion tracking and mobile-friendly layouts.',
  features: [
    { h3: 'Conversion-Optimised Landing Page Design', desc: 'Our landing page design services focus on attractive layouts, clear headlines, benefit-driven content, trust signals and strategically positioned call-to-action buttons. Every page is structured to guide visitors towards enquiries, bookings or purchases.' },
    { h3: 'Fast-Loading Landing Page Development', desc: 'Website speed plays an important role in user experience. Our Landing Page Development Company creates lightweight, responsive landing pages using Next JS and React JS, backed by a PageSpeed 90+ guarantee for mobile and desktop.' },
    { h3: 'Lead Generation Forms and CRM Integration', desc: 'Our lead generation landing page development includes single-step forms, multi-step enquiry forms and click-to-call functionality. We connect lead capture forms with CRM software, Google Sheets or WhatsApp to simplify customer enquiry management.' },
    { h3: 'Google Ads and Meta Ads Landing Pages', desc: 'We develop dedicated Google Ads landing pages and PPC landing page designs for advertising campaigns. Our development includes Google Tag Manager, Google Ads conversion tracking and Meta Pixel integration to help businesses measure important campaign actions.' },
    { h3: 'A/B Testing Ready Landing Pages', desc: 'Our custom landing page development services support A/B testing through page variants, UTM parameter preservation and event tracking. Businesses can compare headlines, layouts and calls to action to identify opportunities for conversion improvement.' },
    { h3: 'Video and Testimonial Integration', desc: 'Build credibility through video content, customer testimonials and review sections. Our landing page design and development services support lazy-loaded video embeds, customer feedback and visual trust elements.' },
    { h3: 'Countdown Timers and Urgency Elements', desc: 'We integrate countdown timers, limited-availability notifications and sticky call-to-action buttons where appropriate. These features support promotional campaigns and encourage timely action without misleading visitors.' },
    { h3: 'Mobile-Responsive Landing Page Design', desc: 'Our mobile-friendly landing page development prioritises responsive layouts, readable content, simplified enquiry forms and easy navigation across smartphones, tablets and desktops.' },
    { h3: 'WhatsApp and Click-to-Call Integration', desc: 'We create business landing pages with direct WhatsApp enquiry buttons and click-to-call features, helping customers connect with your business quickly without navigating multiple pages.' },
  ],
  h2Why: 'Why Choose Our Landing Page Development Company?',
  why: [
    { n: '01', h3: 'Custom Landing Pages Built Using Next JS', body: 'Unlike subscription-based landing page builders, we create custom-coded landing pages using Next JS and React JS. Our custom landing page development provides flexibility, faster performance and complete source code ownership without mandatory landing page builder subscriptions.' },
    { n: '02', h3: 'Fixed Pricing for Landing Page Development', body: 'Whether you need a single campaign landing page, a thank-you page or a multi-page sales funnel, our landing page development services follow a clearly defined project scope with fixed pricing.' },
    { n: '03', h3: 'Fast Landing Page Delivery', body: 'We deliver standard landing page projects within 5–7 working days. For urgent campaign launches, we also offer delivery within 72 hours, subject to advance booking and project requirements.' },
    { n: '04', h3: 'Conversion Tracking and Analytics Setup', body: 'Our Landing Page Development Company integrates Google Analytics 4, Google Tag Manager, Google Ads conversion tracking, Meta Pixel and heat-mapping tools to help businesses understand visitor activity and measure campaign performance.' },
    { n: '05', h3: 'Experienced In-House Development Team', body: 'With 35+ in-house specialists, our designers and developers handle landing page projects without outsourcing. We focus on consistent design quality, reliable communication and professional project execution.' },
    { n: '06', h3: 'Mobile and Desktop Testing', body: 'Our professional landing page development services include testing across 15+ mobile and desktop configurations, including iOS, Android and major browsers, to ensure responsive functionality and a consistent user experience.' },
  ],
  techStack: ['Next JS', 'React JS', 'Google Tag Manager', 'Meta Pixel', 'Google Analytics 4', 'Razorpay', 'WhatsApp API', 'Hotjar'],
  h2Tech: 'Technologies We Use for Landing Page Design and Development',
  h2Faq: 'Frequently Asked Questions About Landing Page Development',
  faqs: [
    { q: 'What does a Landing Page Development Company do?', a: 'A Landing Page Development Company designs and develops dedicated web pages for advertising campaigns, lead generation, product promotions and business enquiries. These pages are structured around specific goals and include conversion-focused layouts, enquiry forms and call-to-action buttons.' },
    { q: 'How much does landing page development cost in India?', a: 'The cost of landing page development in India depends on design complexity, number of sections, integrations and additional functionality. Nakshatra Namaha Creations offers fixed-price quotations based on your project requirements.' },
    { q: 'How long does it take to develop a landing page?', a: 'Our standard landing page design and development services take approximately 5–7 working days. Urgent projects may be completed within 72 hours with advance booking, depending on the project scope.' },
    { q: 'Will my landing page be mobile-friendly and SEO-optimised?', a: 'Yes. We create SEO-friendly landing pages with responsive layouts, fast loading speeds and mobile-first designs. Our development includes a PageSpeed 90+ performance guarantee for mobile and desktop.' },
    { q: 'Can you create landing pages for Google Ads and Facebook Ads?', a: 'Yes. We develop Google Ads landing pages and Facebook Ads landing pages with conversion-focused designs, enquiry forms, Google Ads conversion tracking, Google Tag Manager and Meta Pixel integration.' },
    { q: 'Can you integrate CRM and WhatsApp with my landing page?', a: 'Yes. Our lead generation landing page services support CRM integration, WhatsApp enquiry buttons, click-to-call features and form connections with Google Sheets to simplify lead management.' },
    { q: 'Can I use one landing page for multiple marketing campaigns?', a: 'Yes. A landing page can support multiple campaigns. We also provide A/B testing ready architecture, variant pages and UTM parameter preservation to support campaign-specific tracking and optimisation.' },
    { q: 'What is the difference between a landing page and a homepage?', a: 'A homepage introduces a business and provides navigation to different services or sections. A landing page focuses on one specific campaign, offer or conversion goal. High-converting landing page design uses focused messaging and clear calls to action to encourage visitors to complete a desired action.' },
  ],
}

export default function LandingPageDevelopmentPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Navbar />
      <main>
        <ServicePageContent data={data} />
      </main>
      <SeoKeywords />
      <Footer />
      <WaFloat />
      <AnimObserver />
    </>
  )
}

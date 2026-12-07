import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Corporate Website Development Company in Bangalore',
  description: 'NNC is a corporate website development company in Bangalore offering custom, SEO-friendly business websites with responsive design and fast performance.',
  alternates: { canonical: `${SITE.url}/corporate-business-websites` },
  keywords: 'corporate website development bangalore, business website design, company website development, b2b website development, corporate web design agency',
  openGraph: {
    title: 'Corporate & Business Website Development Company in Bangalore | NNC Digital',
    description: 'Corporate and business websites on React JS and Next JS with CMS, SEO and PageSpeed 90+. Fixed price, zero outsourcing.',
    url: `${SITE.url}/corporate-business-websites`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Corporate Website Development NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Corporate & Business Website Development',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'India',
  description: 'Custom corporate and business website development on React JS and Next JS with CMS, SEO and PageSpeed 90+.',
  url: `${SITE.url}/corporate-business-websites`,
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Corporate & Business Websites', item: `${SITE.url}/corporate-business-websites` },
  ],
}

const data = {
  badge: 'Corporate & Business Websites',
  h1: 'Corporate Website Development ',
  h1Accent: 'Company in Bangalore',
  lead: 'Building Professional Business Websites That Strengthen Your Brand',
  tagline: 'Looking for a reliable Corporate Website Development Company in Bangalore? Nakshatra Namaha Creations delivers custom corporate website development services using React JS and Next JS, helping businesses build credibility, attract customers, and generate quality leads.',
  desc: 'As an experienced Corporate Website Development Company in Bangalore, we design SEO-friendly, responsive business websites for startups, SMEs, consulting firms, B2B companies, and enterprises. Our websites combine modern UI/UX design, scalable development, fast performance, and user-friendly navigation to support long-term business growth.',
  stat1: '200+',
  stat1Label: 'Corporate Sites Delivered',
  statsHeading: 'Trusted Corporate Website Development Experts in Bangalore',
  trustPoints: [
    'PageSpeed 90+ Guaranteed',
    'Complete Source Code Ownership',
    'Fixed Price',
    'Zero Outsourcing',
  ],
  serviceName: 'corporate and business website development',
  h2Features: 'Complete Corporate Website Development Services for Businesses',
  features: [
    { h3: 'Custom React JS & Next JS Website Development', desc: 'We develop scalable corporate websites using React JS and Next JS with custom UI/UX design, responsive layouts, and optimised performance. Our custom website development services deliver flexible, modern solutions tailored to business requirements.' },
    { h3: 'Content Management System (CMS)', desc: 'Manage website pages, images, blogs, and company information through an easy-to-use content management system. Our CMS website development solutions simplify content updates without requiring advanced technical knowledge.' },
    { h3: 'Corporate Services & Solutions Pages', desc: 'Present your services clearly with professionally designed pages that explain your expertise and business offerings. Our business website development solutions use SEO-friendly page structures, relevant content, and clear calls to action to improve enquiry opportunities.' },
    { h3: 'Leadership, Team & Company Profile Pages', desc: 'Build customer trust through engaging company profiles, leadership introductions, and team pages. We create professional corporate website designs that highlight your organisation experience, values, achievements, and brand identity.' },
    { h3: 'Case Studies, Portfolio & Client Testimonials', desc: 'Showcase your success with dedicated case studies, project portfolios, testimonials, and client logos. These sections strengthen credibility and help potential customers evaluate your experience before making business enquiries.' },
    { h3: 'Lead Generation & Contact Forms', desc: 'Convert website visitors into potential customers using enquiry forms, consultation requests, and strategically positioned CTAs. Our lead generation website development services can include CRM integration and customer enquiry management.' },
    { h3: 'Multi-location Business Website Development', desc: 'Expand your online presence with dedicated location pages for multiple offices, branches, or service areas. Our multi-location website development solutions support local SEO, consistent branding, and location-specific customer enquiries.' },
    { h3: 'SEO-Friendly Blog & Insights Platform', desc: 'Publish company updates, industry articles, and informative blogs through an organised content platform. Our SEO-friendly website development approach includes structured URLs, metadata controls, internal linking, and content categories for better search engine accessibility.' },
    { h3: 'Website Security & Data Protection', desc: 'Protect your corporate website with HTTPS, secure form handling, access controls, and suitable security configurations. We implement website security measures that support reliable performance and help safeguard business information.' },
  ],
  h2Why: 'Why Choose NNC as Your Corporate Website Development Company in Bangalore?',
  why: [
    { n: '01', h3: 'Custom Website Development Without Template', body: 'We develop business websites using React JS and Next JS, creating flexible digital solutions tailored to your branding, functionality, and business goals instead of relying on ready-made WordPress themes.' },
    { n: '02', h3: 'High-Performance Website Development', body: 'Our performance-focused development approach prioritises optimised code, efficient loading, and responsive design. We offer a PageSpeed 90+ contractual guarantee, subject to the agreed project scope and testing conditions.' },
    { n: '03', h3: 'SEO-Optimised Website Architecture', body: 'We incorporate SEO-friendly URLs, heading structures, internal links, mobile responsiveness, and technical SEO practices to create websites that search engines can crawl and users can navigate effectively.' },
    { n: '04', h3: 'Transparent & Fixed-Price Development', body: 'Our fixed-price website development approach provides an agreed project scope and transparent pricing. Businesses can plan their corporate website investment with clarity and fewer unexpected expenses.' },
    { n: '05', h3: ' Dedicated In-house Development Team', body: 'Our team of 35+ in-house professionals manages website design, development, testing, and implementation. With zero outsourcing, we maintain consistent communication and control over project quality.' },
    { n: '06', h3: 'Experience Across Corporate Website Projects', body: 'With 200+ corporate websites delivered, we understand the digital requirements of businesses across industries. As a Corporate Website Development Company in Bangalore, we focus on professional design, scalable functionality, and long-term website usability.' },
  ],
  techStack: ['React JS', 'Next JS', 'Node JS', 'Strapi', 'MongoDB', 'PostgreSQL', 'AWS', 'Vercel'],
  h2Tech: 'Modern Technologies for Corporate Website Development',
  h2Faq: 'Corporate Website Development Frequently Asked Questions',
  faqs: [
    { q: 'How much does corporate website development cost in Bangalore?', a: 'Corporate website development costs depend on the number of pages, design complexity, custom functionality, CMS requirements, and integrations. Nakshatra Namaha Creations provides customised website development quotations based on your specific business needs.' },
    { q: 'How long does it take to develop a corporate website?', a: 'The development timeline depends on website size, content availability, design requirements, and technical features. A standard corporate website may take a few weeks, while complex business websites with custom integrations may require additional time.' },
    { q: 'Which is the best Corporate Website Development Company in Bangalore?', a: 'The right Corporate Website Development Company in Bangalore should offer responsive website design, custom development, SEO-friendly architecture, transparent pricing, and reliable technical support. Nakshatra Namaha Creations provides these services through its dedicated in-house development team.' },
    { q: 'Can you redesign or migrate my existing corporate website?', a: 'Yes. We offer corporate website redesign and migration services for businesses looking to improve website appearance, functionality, speed, or user experience. We can help migrate existing websites from platforms such as WordPress or Drupal to suitable modern technologies.' },
    { q: 'Will my corporate website be mobile-friendly and SEO-optimised?', a: 'Yes. Our responsive website development services focus on mobile compatibility, clear navigation, optimised website structure, meta tags, and technical SEO best practices. These features establish a foundation for improved user experience and search engine visibility.' },
    { q: 'Can I update website content without technical knowledge?', a: 'Yes. We can integrate a user-friendly content management system that allows your team to update website content, images, blogs, services, and company information without modifying the underlying code.' },
    { q: 'Will I own the corporate website source code?',a: 'Yes. Nakshatra Namaha Creations provides source code ownership as part of its agreed website development deliverables. The terms of ownership and handover are defined in the project agreement.'},
    { q: 'Do you provide website hosting, maintenance, and technical support?', a: 'Yes. We offer website hosting assistance, maintenance, performance optimisation, security updates, and technical support based on the selected service agreement. Our team helps businesses maintain functional and up-to-date corporate websites.'}
  ],
}

export default function CorporateBusinessWebsitesPage() {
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

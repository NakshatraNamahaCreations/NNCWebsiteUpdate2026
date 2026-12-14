import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Graphic Design Company in Bangalore | NNC',
  description: 'NNC is a graphic design company in Bangalore offering logo design, branding, UI/UX, packaging and creative design services.',
  alternates: {
    canonical: `${SITE.url}/graphic-design-company-in-bangalore`,
  },
  keywords:
    'graphic design company in bangalore, graphic design services in bangalore, graphic design agency bangalore, logo design bangalore, logo design company bangalore, branding agency bangalore, brand identity design bangalore, ui ux design bangalore, ui ux design company bangalore, packaging design bangalore, creative agency bangalore, brochure design bangalore, social media design bangalore, presentation design bangalore, graphic designers in bangalore',
  openGraph: {
    title: 'Graphic Design Company in Bangalore | NNC',
    description: 'NNC is a graphic design company in Bangalore offering logo design, branding, UI/UX, packaging and creative design services.',
    url: `${SITE.url}/graphic-design-company-in-bangalore`,
    type: 'website',
    images: [
      {
        url: SITE.teamPhoto,
        width: 1200,
        height: 630,
        alt: 'Graphic Design Company in Bangalore – NNC Digital',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@nncbengaluru',
    title: 'Graphic Design Company in Bangalore | NNC',
    description: 'NNC is a graphic design company in Bangalore offering logo design, branding, UI/UX, packaging and creative design services.',
    images: [SITE.teamPhoto],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Graphic Design Company in Bangalore',
  provider: {
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.url,
    telephone: SITE.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Darshan Plaza, 1st Floor, Channasandra',
      addressLocality: 'Bangalore',
      addressRegion: 'Karnataka',
      postalCode: '560098',
      addressCountry: 'IN',
    },
  },
  areaServed: [
    { '@type': 'City', name: 'Bangalore' },
    { '@type': 'City', name: 'Whitefield' },
    { '@type': 'City', name: 'Electronic City' },
    { '@type': 'City', name: 'Koramangala' },
    { '@type': 'City', name: 'Indiranagar' },
  ],
  serviceType: [
    'Graphic Design',
    'Branding Agency',
    'Logo Design',
    'UI UX Design',
    'Brand Identity Design',
    'Packaging Design',
    'Creative Agency',
  ],
  description:
    'Graphic design company in Bangalore offering logo design, brand identity, UI/UX design, packaging design, brochure design and creative design services.',
  url: `${SITE.url}/graphic-design-company-in-bangalore`,
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Graphic Design Company in Bangalore',
      item: `${SITE.url}/graphic-design-company-in-bangalore`,
    },
  ],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Which is the best graphic design company in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'NNC Digital offers professional graphic design services in Bangalore, including logo design, brand identity, UI/UX, packaging and marketing creatives, handled by an in-house creative team.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you provide logo design in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. NNC provides custom logo design services, including concept development, refinement and final files in AI, EPS, SVG and PNG formats.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you provide brand identity design in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Our brand identity services include logo design, colour palettes, typography, visual language, brand guidelines and design assets.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you provide UI/UX design in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We offer UI/UX design for websites and mobile applications, including user research, wireframes, Figma designs, interactive prototypes and developer handoff.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does graphic design cost in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The cost depends on the type of design, project scope, number of concepts, revision rounds and final deliverables. NNC provides fixed-price project quotes upfront.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you have a graphic design office in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. NNC Digital has its head office in Bengaluru at Darshan Plaza, 1st Floor, Channasandra, Bengaluru - 560 098.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you provide packaging and brochure design services?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We provide packaging design for FMCG, food, beverage and consumer brands, along with brochures, company profiles, product catalogues and marketing collateral.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you provide social media and presentation design?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Our creative services include Instagram posts, stories, LinkedIn creatives, Facebook advertisements, YouTube thumbnails, investor pitch decks and corporate presentations.',
      },
    },
  ],
}

const data = {
  badge: 'Graphic Design Company in Bangalore',
  h1: 'Graphic Design Company',
  h1Accent: 'in Bangalore',
  lead: 'Creative Designs That Build Strong Brands',
  tagline: 'Looking for a reliable Graphic Design Company in Bangalore? NNC Digital provides professional graphic design services, including logo design, brand identity, UI/UX design, packaging design and marketing creatives for startups, SMEs and enterprises.',
  desc: 'Our in-house Bangalore creative team handles every project from concept and brand strategy to final design delivery. With fixed pricing, zero outsourcing and a complete range of creative services, we help businesses build consistent and recognisable brand identities.',
  stat1: '2500+',
  stat1Label: 'Projects Delivered',
  trustPoints: [
    'PageSpeed 90+ Guaranteed',
    'Source Code Yours',
    'Fixed Price',
    'Zero Outsourcing',
  ],
  serviceName: 'graphic design',
  h2Features: "What's Included - Graphic Design Services in Bangalore",
  featuresIntro: 'NNC offers complete graphic design and branding solutions delivered by permanent in-house specialists, covering digital, print and business communication requirements.',
  features: [
    { h3: 'Logo Design Company Bangalore', desc: 'Get original logo designs for your business, from concept exploration and refinement to final delivery. We provide AI, EPS, SVG and PNG formats for digital platforms, print and signage.' },
    { h3: 'Branding Agency Bangalore', desc: 'Build a recognisable brand with professional branding services, including brand strategy, visual identity, brand voice and messaging frameworks that connect with your target audience.' },
    { h3: 'Brand Identity Agency Bangalore', desc: 'Create a consistent brand identity with custom logos, colour palettes, typography, visual language, brand guidelines and design assets for all communication channels.' },
    { h3: 'UI UX Design Company Bangalore', desc: 'We provide UI/UX design for websites and mobile applications, covering user research, information architecture, wireframes, Figma designs, interactive prototypes and developer handoff.' },
    { h3: 'Packaging Design Company Bangalore', desc: 'Our packaging design services cover FMCG, food, beverage and consumer brands, including structural dielines, surface design, typography and print-ready artwork.' },
    { h3: 'Creative Agency Bangalore', desc: 'Get creative design solutions for advertising campaigns, social media, digital banners, outdoor advertising and integrated marketing campaigns across multiple formats.' },
    { h3: 'Brochure Design Bangalore', desc: 'We design professional company profiles, product catalogues, service brochures, presentation decks and sales kits with print-ready layouts and typography.' },
    { h3: 'Social Media Design Bangalore', desc: 'Create consistent social media graphics for Instagram, Facebook, LinkedIn and YouTube, including post templates, stories, advertising creatives and thumbnails.' },
    { h3: 'Presentation Design Bangalore', desc: 'Make business communication more effective with professionally designed investor pitch decks, sales presentations, corporate PowerPoint and Keynote slides, infographics and data visualisations.' },
  ],
  h2Why: 'Why Choose NNC as Your Graphic Design Company in Bangalore?',
  whyIntro: 'NNC Digital combines creative strategy, experienced in-house designers and multiple design capabilities to deliver professional graphic design solutions for businesses.',
  why: [
    { n: '01', h3: 'Bangalore Headquarters - Review Designs in Person', body: 'Visit our Bengaluru head office to discuss logo concepts, review brand guidelines and meet the creative team handling your graphic design project.' },
    { n: '02', h3: 'In-house Creative Team - Zero Outsourcing', body: 'Our graphic designers, brand strategists and UI/UX designers are full-time NNC employees. Your project is handled by the same in-house team from initial briefing to final delivery.' },
    { n: '03', h3: 'Strategy-led Design - Beyond Aesthetics', body: 'We understand your target audience, competitors and brand positioning before starting the design process. Our focus is on creating designs that support your business objectives.' },
    { n: '04', h3: 'All Design Disciplines Under One Roof', body: 'From graphic design and brand identity to UI/UX, packaging, print and digital creatives, NNC provides multiple creative services through one in-house team.' },
    { n: '05', h3: 'Fixed Price - Clear Project Scope', body: 'Every graphic design project is scoped and priced upfront, covering concepts, revision rounds and final deliverables without unexpected charges.' },
    { n: '06', h3: '2500+ Projects Delivered - 4.9★ Google Rating', body: 'NNC has delivered creative projects for startups, FMCG brands, SaaS companies, healthcare providers and enterprises, backed by a 4.9★ Google rating.' },
  ],
  techStack: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop', 'Adobe InDesign', 'After Effects', 'Canva Pro', 'Adobe XD', 'Sketch'],
  h2Tech: 'Graphic Design Tools & Software',
  techIntro: 'Our creative team uses professional design tools to create branding assets, digital creatives, user interfaces and print-ready designs.',
  h2Faq: 'Graphic Design Company in Bangalore - Frequently Asked Questions',
  faqs: [
    { q: 'Which is the best graphic design company in Bangalore?', a: 'NNC Digital offers professional graphic design services in Bangalore, including logo design, brand identity, UI/UX, packaging and marketing creatives, handled by an in-house creative team.' },
    { q: 'Do you provide logo design in Bangalore?', a: 'Yes. NNC provides custom logo design services, including concept development, refinement and final files in AI, EPS, SVG and PNG formats.' },
    { q: 'Do you provide brand identity design in Bangalore?', a: 'Yes. Our brand identity services include logo design, colour palettes, typography, visual language, brand guidelines and design assets.' },
    { q: 'Do you provide UI/UX design in Bangalore?', a: 'Yes. We offer UI/UX design for websites and mobile applications, including user research, wireframes, Figma designs, interactive prototypes and developer handoff.' },
    { q: 'How much does graphic design cost in Bangalore?', a: 'The cost depends on the type of design, project scope, number of concepts, revision rounds and final deliverables. NNC provides fixed-price project quotes upfront.' },
    { q: 'Do you have a graphic design office in Bangalore?', a: 'Yes. NNC Digital has its head office in Bengaluru at Darshan Plaza, 1st Floor, Channasandra, Bengaluru - 560 098.' },
    { q: 'Do you provide packaging and brochure design services?', a: 'Yes. We provide packaging design for FMCG, food, beverage and consumer brands, along with brochures, company profiles, product catalogues and marketing collateral.' },
    { q: 'Do you provide social media and presentation design?', a: 'Yes. Our creative services include Instagram posts, stories, LinkedIn creatives, Facebook advertisements, YouTube thumbnails, investor pitch decks and corporate presentations.' },
  ],
}

export default function GraphicDesignCompanyBangalorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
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

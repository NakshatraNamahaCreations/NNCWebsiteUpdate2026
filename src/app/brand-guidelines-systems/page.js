import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Brand Guidelines Design Services in Bangalore',
  description: 'Brand Guidelines Design Services in Bangalore for brand books, logo usage, typography, colour systems and Figma design systems. Get a free quote.',
  alternates: { canonical: `${SITE.url}/brand-guidelines-systems/` },
  keywords: 'brand guidelines design services in bangalore, brand guidelines design, brand guidelines services, brand identity guidelines, brand style guide design, brand book design, brand identity design, corporate branding services, branding agency in bangalore, visual identity design, brand strategy services, brand positioning services, logo usage guidelines, brand colour palette, typography guidelines, brand voice and tone guidelines, brand design system, figma design system, ui design system, design system development, design tokens, brand asset management, brand consistency, corporate identity design, brand governance, brand guidelines design cost in bangalore',
  openGraph: {
    title: 'Brand Guidelines Design Services in Bangalore',
    description: 'Brand Guidelines Design Services in Bangalore for brand books, logo usage, typography, colour systems and Figma design systems. Get a free quote.',
    url: `${SITE.url}/brand-guidelines-systems/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Brand Guidelines Design Services in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Brand Guidelines Design Services in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Brand Guidelines Design Services in Bangalore for brand books, logo usage, typography, colour systems and Figma design systems.',
  url: `${SITE.url}/brand-guidelines-systems/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Brand Guidelines Design Services in Bangalore', item: `${SITE.url}/brand-guidelines-systems/` },
  ],
}

const data = {
  badge: 'Brand Guidelines Design Services in Bangalore',
  h1: 'Brand Guidelines Design  ',
  h1Accent: 'Services in Bangalore',
  lead: 'Professional Brand Guidelines, Brand Books and Design Systems',
  tagline: 'Nakshatra Namaha Creations offers professional Brand Guidelines Design Services in Bangalore for startups, growing businesses and enterprises.',
  desc: 'We create brand identity guidelines, logo usage rules, colour palettes, typography systems, brand voice guidelines and Figma design systems. Our in-house team develops brand books, reusable design components and visual standards for consistent branding across websites, mobile apps, social media, packaging and marketing materials.',
  stat1: '150+',
  stat1Label: 'Guideline Systems Delivered',
  trustPoints: [
    'Complete Brand Guidelines & Design Systems',
    'In-House Branding and Design Team',
    'Fixed Project Pricing',
    'Zero Outsourcing',
  ],
  serviceName: 'brand guidelines design',
  h2Features: 'Professional Brand Guidelines Design Services in Bangalore',
  featuresIntro: 'Nakshatra Namaha Creations provides Brand Guidelines Design Services in Bangalore to help businesses establish consistent visual identities and branding standards. Our Brand Guidelines Services include brand positioning, logo guidelines, colour systems, typography, visual assets, voice and tone guidelines, digital design systems and brand governance.',
  features: [
    { h3: 'Brand Essence and Positioning', desc: 'Our Brand Strategy Services include defining brand purpose, values, personality and communication direction. We provide Brand Positioning Services that establish a foundation for visual identity and branding decisions.' },
    { h3: 'Logo Usage Guidelines', desc: 'Our Logo Usage Guidelines define how your logo should appear across digital and print platforms. We document primary and secondary logo variations, clear space, minimum sizes, colour versions and incorrect usage examples.' },
    { h3: 'Brand Colour Palette and Colour Systems', desc: 'Our Brand Colour Palette services establish primary, secondary, accent and neutral colours for consistent branding. We document HEX, RGB, CMYK and relevant Pantone references, along with appropriate accessibility considerations.' },
    { h3: 'Brand Typography Guidelines', desc: 'Our Typography Guidelines include primary and secondary fonts, font hierarchy, text styling and pairing recommendations. We establish consistent typography rules for websites, mobile applications, presentations and marketing materials.' },
    { h3: 'Iconography, Illustrations and Photography Guidelines', desc: 'Our Visual Identity Design services include icon styles, illustration guidelines, graphic elements and photography direction. We develop visual standards that help maintain consistent branding across different communication channels.' },
    { h3: 'Brand Voice and Tone Guidelines', desc: 'Our Brand Voice and Tone Guidelines define how your business communicates through written content. We develop examples for headlines, marketing copy, website content, customer communication and user interface text.' },
    { h3: 'Figma Design System Development', desc: 'Our Figma Design System services include reusable UI components, design tokens, styles, variants and interaction states. We provide Design System Development to help web and mobile teams maintain consistent interfaces as digital products expand.' },
    { h3: 'Brand Application Examples', desc: 'Our Brand Identity Design services include examples showing how brand guidelines can be applied across business touchpoints. We create suitable visual applications for websites, social media, packaging, stationery, presentations, merchandise and signage.' },
    { h3: 'Brand Governance and Rollout Planning', desc: 'Our Brand Governance services define how businesses manage brand assets, review design changes and maintain brand standards. We provide practical guidelines for internal teams, external agencies and vendors to follow.' },
  ],
  h2Why: 'Why Choose Our Brand Guidelines Design Services in Bangalore?',
  whyIntro: 'Nakshatra Namaha Creations provides Brand Guidelines Design Services in Bangalore with professional branding, reusable design systems and clearly defined deliverables.',
  why: [
    { n: '01', h3: 'Complete Brand Books and Digital Design Systems', body: 'Our Brand Guidelines Design Services in Bangalore include documentation for marketing teams and digital design systems for product teams. We combine Brand Book Design with digital design guidelines to support consistent branding across print and digital channels.' },
    { n: '02', h3: 'Practical Guidelines for Everyday Use', body: 'Our Brand Style Guide Design services focus on clear rules and examples that employees, designers and vendors can follow. We create organised documentation to support consistent branding without unnecessary complexity.' },
    { n: '03', h3: 'Reusable Figma Design Components', body: 'Our Brand Design System services include reusable interface components, styles and Design Tokens. These resources help design and development teams maintain consistent UI elements across websites and applications.' },
    { n: '04', h3: 'Brand Governance and Rollout Support', body: 'Our Brand Guidelines Design Services in Bangalore include guidance for reviewing brand applications, approving exceptions and updating standards. We help businesses establish a process for maintaining their brand identity as teams grow.' },
    { n: '05', h3: 'Experienced In-House Branding Team', body: 'With 35+ in-house specialists, Nakshatra Namaha Creations supports brand strategy, visual design, UI/UX design and creative production. As a Branding Agency in Bangalore, we coordinate Corporate Branding Services and design system development without outsourcing.' },
    { n: '06', h3: 'Experience Across 150+ Guideline Systems', body: 'Our team has delivered 150+ guideline systems for startups, D2C brands and enterprises. We provide Corporate Identity Design, brand documentation and Brand Asset Management guidelines tailored to different business requirements.' },
  ],
  techStack: ['Figma', 'Adobe InDesign', 'Adobe Illustrator', 'Adobe Photoshop', 'Notion', 'Tokens Studio', 'Style Dictionary', 'Pantone System'],
  h2Tech: 'Brand Guidelines and Design System Software',
  techIntro: 'Our Brand Guidelines Design Services in Bangalore use professional design tools to create organised brand documentation and reusable visual systems.',
  h2Faq: 'Brand Guidelines and Design Systems - Frequently Asked Questions',
  faqs: [
    { q: 'What are Brand Guidelines Design Services in Bangalore?', a: 'Brand Guidelines Design Services in Bangalore establish consistent visual identity and brand communication through logo usage rules, colour palettes, typography, imagery, tone of voice, brand books and digital design systems.' },
    { q: 'How much does brand guidelines design cost in Bangalore?', a: 'Brand Guidelines Design Cost in Bangalore depends on brand documentation, number of applications, design system requirements and revisions. We provide fixed-price quotations based on project scope.' },
    { q: 'How long does a brand guidelines project take?', a: 'Project timelines depend on brand research, existing assets, documentation requirements, Figma components and review cycles. We provide estimated timelines based on project requirements.' },
    { q: 'We already have a logo. Can you create guidelines without redesigning it?', a: 'Yes. Our Brand Guidelines Design Services in Bangalore develop logo usage rules, colour systems, typography and visual guidelines around your existing brand identity. Logo redesign is optional.' },
    { q: 'Do you also create Figma design systems?', a: 'Yes. Our UI Design System services include reusable components, design tokens, styles, variants and usage guidelines in Figma for product, website and application teams.' },
    { q: 'Do you provide brand voice and tone guidelines?', a: 'Yes. Our brand guidelines services cover brand personality, language style and tone for website copy, marketing messages, customer communication and digital interfaces.' },
    { q: 'Will you train our team to use the brand guidelines?', a: 'We offer guideline walkthroughs, handover sessions and rollout support based on project requirements to help marketing, design and development teams apply brand standards.' },
    { q: 'What files and deliverables will I receive?', a: 'Our Brand Guidelines Design deliverables include brand guidelines PDF, editable Figma design system, colour specifications, typography documentation and visual application examples, based on the agreed project scope.' },
  ],
}

export default function BrandGuidelinesSystemsPage() {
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

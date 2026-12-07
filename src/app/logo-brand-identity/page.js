import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Logo Design Company in Bangalore | NNC',
  description: 'Logo Design Company in Bangalore offering custom logos, brand identity, colour palettes, typography and brand guidelines. Get a free quote today.',
  alternates: { canonical: `${SITE.url}/logo-brand-identity/` },
  keywords: 'logo design company in bangalore, logo design services in bangalore, professional logo design, custom logo design, business logo design, creative logo design, logo designers in bangalore, branding agency in bangalore, brand identity design, brand identity design services, corporate logo design, startup logo design, logo redesign services, wordmark logo design, monogram logo design, logo variations, brand colour palette, brand typography design, brand guidelines design, visual identity design, brand style guide, brand identity package, social media branding kit, stationery design services, packaging design services, logo design cost in bangalore',
  openGraph: {
    title: 'Logo Design Company in Bangalore | NNC',
    description: 'Logo Design Company in Bangalore offering custom logos, brand identity, colour palettes, typography and brand guidelines. Get a free quote today.',
    url: `${SITE.url}/logo-brand-identity/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Logo Design Company in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Logo Design Company in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Logo Design Company in Bangalore offering custom logos, brand identity, colour palettes, typography and brand guidelines.',
  url: `${SITE.url}/logo-brand-identity/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Logo Design Company in Bangalore', item: `${SITE.url}/logo-brand-identity/` },
  ],
}

const data = {
  badge: 'Logo Design Company in Bangalore',
  h1: 'Logo Design Company ',
  h1Accent: ' in Bangalore',
  lead: 'Professional Logo Design and Brand Identity Solutions',
  tagline: 'Nakshatra Namaha Creations is a reliable Logo Design Company in Bangalore, offering professional logo design and branding services for startups, SMEs, ecommerce brands and established businesses.',
  desc: 'We create custom logos, brand identities, colour palettes, typography systems and brand guidelines. Our in-house creative team handles brand discovery, logo concepts, visual identity design and final brand assets with fixed pricing and clear deliverables.',
  stat1: '400+',
  stat1Label: 'Identities Designed',
  trustPoints: [
    'Custom Logo and Brand Identity Design',
    'Complete Brand Asset Handover',
    'Fixed Project Pricing',
    'Zero Outsourcing',
  ],
  serviceName: 'logo design and brand identity',
  h2Features: 'Professional Logo Design Services in Bangalore',
  featuresIntro: 'Nakshatra Namaha Creations is a professional Logo Design Company in Bangalore offering complete branding and visual identity solutions for businesses. Our Logo Design Services in Bangalore include brand strategy, custom logo concepts, colour palettes, typography, brand guidelines and marketing assets.',
  features: [
    { h3: 'Brand Discovery and Strategy', desc: 'Our Brand Identity Design Services begin with understanding your business, target audience, brand personality and market positioning. We identify suitable creative directions before starting the logo design process.' },
    { h3: 'Custom Logo Design and Concepts', desc: 'Our Custom Logo Design services include wordmarks, symbols and monograms created around your brand identity. We develop three to four design directions according to the agreed scope, including Wordmark Logo Design and Monogram Logo Design options.' },
    { h3: 'Logo Variations and Brand Lockups', desc: 'Our Professional Logo Design services include primary, secondary, horizontal, vertical and single-colour Logo Variations. These formats help businesses maintain consistent branding across websites, social media, signage and printed materials.' },
    { h3: 'Brand Colour Palette Development', desc: 'Our Brand Colour Palette services include selecting primary, secondary and accent colours that complement your brand. We provide relevant HEX, RGB and CMYK values, with Pantone references where applicable, to support digital and print usage.' },
    { h3: 'Brand Typography Design', desc: 'Our Brand Typography Design services include selecting suitable fonts, establishing visual hierarchy and defining typography combinations. We create consistent typography guidelines for websites, marketing materials and brand communication.' },
    { h3: 'Brand Patterns and Graphic Elements', desc: 'Our Visual Identity Design services include custom patterns, icons, graphic elements and visual motifs. These elements extend your brand identity beyond the logo and support consistent communication across marketing platforms.' },
    { h3: 'Photography and Illustration Direction', desc: 'Our Brand Identity Design services include guidance on photography styles, illustrations, image treatments and visual composition. We define creative directions that help businesses maintain a consistent appearance across digital and printed materials.' },
    { h3: 'Brand Guidelines and Style Guide', desc: 'Our Brand Guidelines Design services include a detailed Brand Style Guide covering logo usage, colours, typography and visual applications. We provide guidelines that help internal teams and external vendors use your brand identity correctly.' },
    { h3: 'Brand Launch and Marketing Toolkit', desc: 'Our Brand Identity Package can include a Social Media Branding Kit, email signature, business card and letterhead templates. We also provide Stationery Design Services to help businesses introduce their new brand identity consistently.' },
  ],
  h2Why: 'Why Choose Our Logo Design Company in Bangalore?',
  whyIntro: 'As an experienced Logo Design Company in Bangalore, Nakshatra Namaha Creations delivers original logo designs, complete brand identity systems and professional creative support.',
  why: [
    { n: '01', h3: 'Brand Strategy Before Logo Design', body: 'Our Logo Design Company in Bangalore develops logo concepts based on your brand positioning, audience and business objectives. We focus on creating designs that reflect your identity rather than relying only on visual trends.' },
    { n: '02', h3: 'Complete Brand Identity Solutions', body: 'As a Branding Agency in Bangalore, we provide logo design, colour palettes, typography, brand patterns and usage guidelines. Our team creates a consistent visual identity that can be applied across different business platforms.' },
    { n: '03', h3: 'Fixed Pricing and Defined Revisions', body: 'Our Logo Design Company in Bangalore provides quotations based on agreed concepts, design requirements and revisions. Projects typically include two major and one minor revision round, subject to the approved package and project terms.' },
    { n: '04', h3: 'Professional Design Files and Documentation', body: 'Our Creative Logo Design services include suitable final files and brand guidelines for digital and print applications. We prepare organised deliverables that support future brand use and implementation.' },
    { n: '05', h3: 'Experienced In-House Logo Designers', body: 'With 35+ in-house specialists, our Logo Designers in Bangalore support logo creation, branding, typography and graphic design. Our team manages projects without outsourcing, maintaining communication throughout the design process.' },
    { n: '06', h3: 'Experience Across 400+ Brand Identities', body: 'Our team has designed 400+ brand identities for startups, D2C brands, consumer products and established businesses. We provide Startup Logo Design, Corporate Logo Design and Logo Redesign Services based on different business requirements.' },
  ],
  techStack: ['Adobe Illustrator', 'Adobe Photoshop', 'Figma', 'Adobe InDesign', 'Procreate', 'Glyphs', 'Pantone System', 'Google Fonts'],
  h2Tech: 'Logo Design Software and Creative Tools',
  techIntro: 'Our Logo Design Company in Bangalore uses professional design software to create scalable logos and consistent visual identity systems.',
  h2Faq: 'Logo Design and Brand Identity - Frequently Asked Questions',
  faqs: [
    { q: 'What does a Logo Design Company in Bangalore do?', a: 'A Logo Design Company in Bangalore creates professional logos and visual identities for businesses. Services include brand discovery, logo concepts, colour selection, typography, brand guidelines and final design files.' },
    { q: 'How much does logo design cost in Bangalore?', a: 'Logo Design Cost in Bangalore depends on the number of concepts, design complexity, brand identity requirements and revision scope. Nakshatra Namaha Creations provides fixed-price quotations based on the agreed design package.' },
    { q: 'How long does the logo design process take?', a: 'The timeline depends on brand discovery, concept development, feedback and revisions. Our team provides a proposed design timeline after reviewing your requirements.' },
    { q: 'How many logo design options will I receive?', a: 'Our Logo Design Company in Bangalore typically presents three to four initial design directions, depending on the selected package. These may include wordmarks, symbols, monograms and combination logo concepts.' },
    { q: 'What files will I receive after logo design?', a: 'Our final deliverables can include AI, EPS, SVG and PNG logo files, together with relevant colour variations and brand guidelines. The exact formats and editable design files are specified in the agreed project scope.' },
    { q: 'Will I own the logo and brand identity design?', a: 'Yes. Ownership and usage rights for approved, custom-developed logo and brand identity deliverables are defined in the project agreement. Third-party fonts, stock elements and licensed design assets remain subject to their respective licence terms.' },
    { q: 'Can NNC apply my logo to websites, packaging and mobile apps?', a: 'Yes. Our Logo Design Company in Bangalore also provides website design, UI/UX design, packaging and graphic design services. We can apply your approved brand identity across these platforms based on the agreed project requirements.' },
    { q: 'Do you provide logo redesign and complete rebranding services?', a: 'Yes. We provide logo redesign and brand identity updates for businesses looking to refresh their visual appearance. Our services can include logo refinement, updated colours, typography, graphic elements and new brand guidelines.' },
  ],
}

export default function LogoBrandIdentityPage() {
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

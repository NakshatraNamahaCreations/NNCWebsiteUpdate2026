import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Marketing Collateral Design Services in Bangalore',
  description: 'Marketing Collateral Design Services in Bangalore for brochures, catalogues, flyers, presentations, banners and print-ready designs. Get a free quote.',
  alternates: { canonical: `${SITE.url}/marketing-collateral-design/` },
  keywords: 'marketing collateral design services in bangalore, marketing collateral design, marketing collateral design agency, marketing collateral design company in bangalore, graphic design services in bangalore, corporate brochure design, brochure design services, company profile design, product catalogue design, catalogue design services, corporate presentation design, sales deck design, pitch deck design services, case study design, flyer design services, leaflet design services, poster design services, banner design services, exhibition standee design, trade show graphics design, annual report design services, email template design, print design services, business marketing materials, corporate branding design, marketing collateral design cost in bangalore',
  openGraph: {
    title: 'Marketing Collateral Design Services in Bangalore',
    description: 'Marketing Collateral Design Services in Bangalore for brochures, catalogues, flyers, presentations, banners and print-ready designs. Get a free quote.',
    url: `${SITE.url}/marketing-collateral-design/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Marketing Collateral Design Services in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Marketing Collateral Design Services in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Marketing Collateral Design Services in Bangalore for brochures, catalogues, flyers, presentations, banners and print-ready designs.',
  url: `${SITE.url}/marketing-collateral-design/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Marketing Collateral Design Services in Bangalore', item: `${SITE.url}/marketing-collateral-design/` },
  ],
}

const data = {
  badge: 'Marketing Collateral Design Services in Bangalore',
  h1: 'Marketing Collateral Design ',
  h1Accent: 'Services in Bangalore',
  lead: 'Professional Brochures, Catalogues, Flyers and Corporate Marketing Materials',
  tagline: 'Nakshatra Namaha Creations offers professional Marketing Collateral Design Services in Bangalore for startups, SMEs and enterprises.',
  desc: 'Our marketing collateral design services include corporate brochures, product catalogues, flyers, banners, sales presentations, case studies and event marketing materials. Our in-house creative team delivers brand-consistent collateral for digital and print use, with print-ready artwork and editable design files.',
  stat1: '600+',
  stat1Label: 'Collateral Pieces Designed',
  trustPoints: [
    'Professional Marketing Collateral Design',
    'Print-Ready and Editable Files',
    'Fixed Project Pricing',
    'Zero Outsourcing',
  ],
  serviceName: 'marketing collateral design',
  h2Features: 'Professional Marketing Collateral Design Services in Bangalore',
  featuresIntro: 'Nakshatra Namaha Creations provides Marketing Collateral Design Services in Bangalore for businesses requiring professional sales and promotional materials. Our Marketing Collateral Design services include corporate brochures, product catalogues, sales decks, flyers, posters, annual reports, email templates and exhibition materials.',
  features: [
    { h3: 'Corporate Brochure Design', desc: 'Our Corporate Brochure Design services include bi-fold, tri-fold and multi-page brochures for business promotion. We provide Brochure Design Services with professional layouts, typography, images and print-ready files.' },
    { h3: 'Product Catalogue Design', desc: 'Our Product Catalogue Design services include multi-page catalogues featuring product images, specifications, descriptions and pricing. We provide Catalogue Design Services for printed catalogues and digital presentations, including suitable digital flipbook-ready exports.' },
    { h3: 'Corporate Case Study Design', desc: 'Our Case Study Design services create professional layouts that present business challenges, solutions and project outcomes. We develop branded case study templates for sales presentations, websites and marketing campaigns.' },
    { h3: 'Sales Deck and Pitch Deck Design', desc: 'Our Sales Deck Design services include professional presentations for sales meetings, business proposals and client discussions. We provide Corporate Presentation Design and Pitch Deck Design Services using PowerPoint, Keynote and Google Slides.' },
    { h3: 'Flyer and Leaflet Design', desc: 'Our Flyer Design Services include promotional flyers for product launches, events, seasonal offers and advertising campaigns. We also provide Leaflet Design Services in A4, A5 and custom sizes for print and digital distribution.' },
    { h3: 'Poster and Banner Design', desc: 'Our Poster Design Services include promotional posters, event graphics and marketing displays. We also provide Banner Design Services and Exhibition Standee Design for corporate events, trade shows and promotional activities.' },
    { h3: 'Corporate Annual Report Design', desc: 'Our Annual Report Design Services include multi-page reports with financial tables, charts, infographics and executive messages. We develop structured layouts for professional print and PDF distribution.' },
    { h3: 'Email Marketing Template Design', desc: 'Our Email Template Design services include branded HTML email layouts for marketing campaigns and business communication. We create mobile-responsive templates for supported email marketing platforms such as Mailchimp, Zoho and SendGrid.' },
    { h3: 'Trade Show and Event Marketing Collateral', desc: 'Our Trade Show Graphics Design services include exhibition backdrops, standees, banners, pamphlets and event signage. We develop coordinated Business Marketing Materials to maintain consistent branding across exhibitions and corporate events.' },
  ],
  h2Why: 'Why Choose Our Marketing Collateral Design Services in Bangalore?',
  whyIntro: 'Nakshatra Namaha Creations offers Marketing Collateral Design Services in Bangalore with professional graphic design, print-ready deliverables and clear project pricing.',
  why: [
    { n: '01', h3: 'Professional Print-Ready Design Files', body: 'Our Marketing Collateral Design Services in Bangalore include artwork prepared according to agreed printing requirements. Our Print Design Services cover suitable CMYK colours, high-resolution images, bleed areas and crop marks for professional printing.' },
    { n: '02', h3: 'Consistent Branding Across Marketing Materials', body: 'Our Corporate Branding Design approach follows your existing logo, brand colours, typography and visual guidelines. We maintain consistent designs across brochures, catalogues, presentations, banners and other promotional materials.' },
    { n: '03', h3: 'Fixed Pricing and Defined Deliverables', body: 'As a Marketing Collateral Design Agency, we provide quotations based on design complexity, page count, revisions and file requirements. Single-piece and multi-piece projects are available with clearly defined scope and pricing.' },
    { n: '04', h3: 'Editable Design Files and Handover', body: 'Our Marketing Collateral Design Services in Bangalore include editable source files according to the agreed project scope. We provide suitable InDesign, Illustrator, PowerPoint or Figma files so internal teams can update supported content when required.' },
    { n: '05', h3: 'Experienced In-House Graphic Design Team', body: 'With 35+ in-house specialists, Nakshatra Namaha Creations supports graphic design, branding, marketing creatives and document production. Our Graphic Design Services in Bangalore are delivered by an in-house team without outsourcing.' },
    { n: '06', h3: 'Experience Across 600+ Marketing Collateral Designs', body: 'Our team has designed 600+ collateral pieces covering brochures, product catalogues, corporate presentations, flyers and annual reports. As a Marketing Collateral Design Company in Bangalore, we create promotional materials for enterprise sales teams, startups, ecommerce brands and businesses across different industries.' },
  ],
  techStack: ['Adobe InDesign', 'Adobe Illustrator', 'Adobe Photoshop', 'Figma', 'Keynote', 'Microsoft PowerPoint', 'Google Slides', 'Pantone System'],
  h2Tech: 'Marketing Collateral Design Software and Tools',
  techIntro: 'Our Marketing Collateral Design Services in Bangalore use professional design software to create brand-consistent digital and print marketing materials.',
  h2Faq: 'Marketing Collateral Design - Frequently Asked Questions',
  faqs: [
    { q: 'What are Marketing Collateral Design Services in Bangalore?', a: 'Marketing Collateral Design Services in Bangalore include professional brochures, flyers, product catalogues, sales presentations, banners and promotional materials for digital and print use.' },
    { q: 'How much does marketing collateral design cost in Bangalore?', a: 'Marketing Collateral Design Cost in Bangalore depends on collateral type, page count, design complexity and revisions. We provide fixed-price quotations based on project scope.' },
    { q: 'How long does marketing collateral design take?', a: 'Design timelines depend on the number of materials, content availability, page count and feedback cycles. We provide estimated timelines based on project requirements.' },
    { q: 'Do you provide print-ready brochures and marketing materials?', a: 'Yes. Our Marketing Collateral Design Services in Bangalore include print-ready files with suitable dimensions, bleed areas, colour settings and image resolution. Printing and print-vendor coordination can be discussed separately.' },
    { q: 'Can NNC also write the content for brochures and catalogues?', a: 'Yes. We provide content structuring, headlines, product descriptions and marketing copy based on your business information and agreed project scope.' },
    { q: 'Do you provide marketing collateral in multiple languages?', a: 'Yes. We create multilingual brochures, flyers, catalogues and marketing materials using approved translated content, with language-specific layout adjustments.' },
    { q: 'Will I own the final marketing collateral design files?', a: 'Design ownership, usage rights and editable source-file handover follow the agreed project contract. Third-party fonts, stock images and licensed assets follow their respective licensing terms.' },
    { q: 'Can you design marketing collateral for exhibitions and corporate events?', a: 'Yes. Our Marketing Collateral Design Services in Bangalore include event banners, exhibition standees, trade show graphics, brochures and promotional materials aligned with your brand guidelines.' },
  ],
}

export default function MarketingCollateralDesignPage() {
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

import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Pitch Deck Design Services in Bangalore | NNC',
  description: 'Pitch Deck Design Services in Bangalore for investor decks, sales presentations, fundraising pitches and editable PowerPoint slides. Get a free quote.',
  alternates: { canonical: `${SITE.url}/pitch-deck-design/` },
  keywords: 'pitch deck design services in bangalore, pitch deck design, pitch deck design company in bangalore, pitch deck design agency, investor pitch deck design, startup pitch deck design, business pitch deck design, professional presentation design, corporate presentation design, powerpoint presentation design, sales pitch deck design, investor presentation design, fundraising pitch deck design, seed funding pitch deck, series a pitch deck design, series b investor presentation, financial data visualization, market research presentation, product pitch deck design, business proposal presentation, google slides presentation design, keynote presentation design, editable pitch deck templates, pitch deck design cost in bangalore',
  openGraph: {
    title: 'Pitch Deck Design Services in Bangalore | NNC',
    description: 'Pitch Deck Design Services in Bangalore for investor decks, sales presentations, fundraising pitches and editable PowerPoint slides. Get a free quote.',
    url: `${SITE.url}/pitch-deck-design/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Pitch Deck Design Services in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Pitch Deck Design Services in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Pitch Deck Design Services in Bangalore for investor decks, sales presentations, fundraising pitches and editable PowerPoint slides.',
  url: `${SITE.url}/pitch-deck-design/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Pitch Deck Design Services in Bangalore', item: `${SITE.url}/pitch-deck-design/` },
  ],
}

const data = {
  badge: 'Pitch Deck Design Services in Bangalore',
  h1: 'Pitch Deck Design ',
  h1Accent: 'Services in Bangalore',
  lead: 'Professional Investor Pitch Decks, Sales Presentations and Business Presentations',
  tagline: 'Nakshatra Namaha Creations offers professional Pitch Deck Design Services in Bangalore for startups, entrepreneurs, sales teams and enterprises.',
  desc: 'We create investor presentations, startup pitch decks, corporate sales decks, fundraising presentations and executive presentations. Our in-house design team handles presentation storytelling, content structuring, data visualisation and slide design, delivering editable files in PowerPoint, Google Slides, Keynote or Figma.',
  stat1: '250+',
  stat1Label: 'Decks Designed',
  trustPoints: [
    'Professional Pitch Deck Design',
    'Investor-Focused Presentation Design',
    'Fixed Project Pricing',
    'Editable Presentation Files',
  ],
  serviceName: 'pitch deck design',
  h2Features: 'Professional Pitch Deck Design Services in Bangalore',
  featuresIntro: 'Nakshatra Namaha Creations provides Pitch Deck Design Services in Bangalore for startups, investors, B2B sales teams and corporate executives. Our Pitch Deck Design services include narrative structuring, market data visualisation, product presentations, financial slides and editable presentation files.',
  features: [
    { h3: 'Pitch Deck Storytelling and Narrative Structuring', desc: 'Our Business Pitch Deck Design services organise business ideas into clear presentation narratives. We structure slides around the problem, solution, target market, business model, traction, team and funding requirements.' },
    { h3: 'Market Research and Data Visualisation', desc: 'Our Market Research Presentation services help businesses present market opportunities, competitor insights and growth data. We provide Financial Data Visualization through charts, graphs and structured layouts using client-supplied information.' },
    { h3: 'Product Screens and Presentation Mockups', desc: 'Our Product Pitch Deck Design services include product screenshots, application mockups and feature presentations. We create professional slide layouts to showcase product functionality, business benefits and value propositions.' },
    { h3: 'Competitor Analysis and Business Positioning Slides', desc: 'Our Investor Pitch Deck Design services include competitor comparison tables, market positioning charts and visual differentiation slides. We organise business information into clear and easy-to-understand presentations.' },
    { h3: 'Founder, Team and Advisory Presentation Slides', desc: "Our Startup Pitch Deck Design services include founder profiles, team introductions, advisory details and relevant business experience. We create professional slide layouts that communicate the team's background and capabilities." },
    { h3: 'Business Traction and Growth Milestone Slides', desc: 'Our Fundraising Pitch Deck Design services include revenue charts, user growth metrics, business milestones and performance summaries. We visualise verified business data to communicate progress clearly to investors and stakeholders.' },
    { h3: 'Financial Projections and Investment Slides', desc: 'Our Investor Presentation Design services include financial summary slides, revenue projections, cost structures and funding requirements. We create readable financial charts and tables based on client-provided financial models and projections.' },
    { h3: 'Pitch Deck Appendix and Supporting Slides', desc: 'Our Professional Presentation Design services include supplementary slides for market research, product details, unit economics and business strategies. We organise supporting information into appendix sections for investor meetings and business discussions.' },
    { h3: 'Editable PowerPoint, Keynote and Google Slides Delivery', desc: 'Our PowerPoint Presentation Design services include fully editable presentation files according to the agreed project requirements. We also provide Google Slides Presentation Design, Keynote Presentation Design and suitable Figma presentations.' },
  ],
  h2Why: 'Why Choose Our Pitch Deck Design Services in Bangalore?',
  whyIntro: 'Nakshatra Namaha Creations provides Pitch Deck Design Services in Bangalore with structured storytelling, professional slide design and clear project deliverables.',
  why: [
    { n: '01', h3: 'Storytelling Before Visual Design', body: 'Our Pitch Deck Design Services in Bangalore focus on organising business information into a clear presentation narrative. We establish the presentation flow before developing slide layouts, typography and visual elements.' },
    { n: '02', h3: 'Investor-Focused Pitch Deck Design', body: "As a Pitch Deck Design Agency, we develop presentations for different fundraising stages. Our services include Seed Funding Pitch Deck, Series A Pitch Deck Design and Series B Investor Presentation layouts based on the company's business stage and available information." },
    { n: '03', h3: 'Editable Presentation Files', body: 'Our Pitch Deck Design Company in Bangalore delivers editable presentations in suitable software formats. We provide Editable Pitch Deck Templates that allow teams to update financial figures, text and business information for future meetings.' },
    { n: '04', h3: 'Fixed Pricing and Defined Revisions', body: 'Our Pitch Deck Design Services in Bangalore include quotations based on slide count, content requirements, visual complexity and revision rounds. Clients receive an agreed scope, pricing and delivery timeline before design work begins.' },
    { n: '05', h3: 'Experienced In-House Creative Team', body: 'With 35+ in-house specialists, Nakshatra Namaha Creations supports graphic design, presentation design and branding. Our team provides Corporate Presentation Design with consistent layouts, charts, typography and visual communication.' },
    { n: '06', h3: 'Experience Across 250+ Presentation Decks', body: 'Our team has designed 250+ presentation decks for startups, SaaS businesses, fintech companies, education platforms and enterprises. We provide Sales Pitch Deck Design, Business Proposal Presentation design and investor presentations based on business requirements.' },
  ],
  techStack: ['Microsoft PowerPoint', 'Apple Keynote', 'Google Slides', 'Figma', 'Adobe Illustrator', 'Adobe Photoshop', 'Pitch', 'Notion'],
  h2Tech: 'Pitch Deck Design Software and Presentation Tools',
  techIntro: 'Our Pitch Deck Design Services in Bangalore use professional design and presentation tools to create engaging and editable business presentations.',
  h2Faq: 'Pitch Deck Design Services - Frequently Asked Questions',
  faqs: [
    { q: 'What are Pitch Deck Design Services in Bangalore?', a: 'Pitch Deck Design Services in Bangalore include professional presentations for startups, businesses, investors and sales teams, covering storytelling, content structuring, slide design, data visualisation and editable presentation delivery.' },
    { q: 'How much does pitch deck design cost in Bangalore?', a: 'Pitch Deck Design Cost in Bangalore depends on slide count, content development, design complexity and revisions. We provide fixed-price quotations based on presentation scope.' },
    { q: 'How long does it take to design a professional pitch deck?', a: 'Design timelines depend on slide count, content availability, financial charts and feedback cycles. We provide estimated timelines based on presentation requirements.' },
    { q: 'Do you help with pitch deck content or only presentation design?', a: 'Yes. Our Pitch Deck Design Services in Bangalore include content structuring, narrative development, presentation design and presentation copywriting based on the agreed scope.' },
    { q: 'Can you design pitch decks in PowerPoint, Keynote and Google Slides?', a: 'Yes. We deliver editable pitch decks in PowerPoint, Apple Keynote, Google Slides and Figma based on your requirements.' },
    { q: 'Do you provide financial modelling for investor pitch decks?', a: 'We provide financial slide design, charts and data visualisation using client-provided data. Financial modelling, valuation analysis and investment advisory services require separate discussion.' },
    { q: 'Do you design startup fundraising and enterprise sales presentations?', a: 'Yes. We design startup fundraising decks, investor presentations, sales proposals and executive presentations tailored to your audience and business objectives.' },
    { q: 'Will I own the final pitch deck and editable files?', a: 'Presentation ownership, usage rights and editable file handover follow the agreed project contract. Third-party fonts, stock images and licensed design assets follow their respective licensing terms.' },
  ],
}

export default function PitchDeckDesignPage() {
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

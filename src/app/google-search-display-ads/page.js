import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Google Ads Management Service in Bangalore | NNC',
  description: 'Google Ads Management Service in Bangalore for Search, Display, remarketing and YouTube Ads. Get expert campaign management and conversion tracking.',
  alternates: { canonical: `${SITE.url}/google-search-display-ads/` },
  keywords: 'google ads management service in bangalore, google ads management, google ads management services, google ads agency in bangalore, google ads services in bangalore, google search ads, google display ads, google display network advertising, ppc services in bangalore, google ads campaign management, google ads remarketing, remarketing lists for search ads, youtube ads management, google ads conversion tracking, google ads keyword research, google ads optimisation, google ads landing page development, google ads performance reporting, google ads cost in bangalore',
  openGraph: {
    title: 'Google Ads Management Service in Bangalore | NNC',
    description: 'Google Ads Management Service in Bangalore for Search, Display, remarketing and YouTube Ads. Get expert campaign management and conversion tracking.',
    url: `${SITE.url}/google-search-display-ads/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Google Ads Management Service in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Google Ads Management Service in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Google Ads Management Service in Bangalore for Search, Display, remarketing and YouTube Ads. Get expert campaign management and conversion tracking.',
  url: `${SITE.url}/google-search-display-ads/`,
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Google Ads Management Service in Bangalore', item: `${SITE.url}/google-search-display-ads/` },
  ],
}

const data = {
  badge: 'Google Ads Management Service in Bangalore',
  h1: 'Google Ads Management ',
  h1Accent: ' Service in Bangalore',
  lead: 'Google Search & Display Ads That Drive Leads and Business Growth',
  tagline: 'Looking for a reliable Google Ads Management Service in Bangalore? Nakshatra Namaha Creations provides professional Google Ads management services for startups, SMEs and enterprises looking to attract customers, generate leads and improve advertising performance.',
  desc: 'As an experienced Google Ads Management Service in Bangalore, we manage Google Search Ads, Google Display Ads, remarketing and YouTube advertising campaigns. Our services include keyword research, audience targeting, ad copywriting, conversion tracking, bidding optimisation and reporting. We deliver customised advertising strategies through an experienced in-house team, focusing on relevant traffic, quality leads and measurable business outcomes.',
  stat1: '₹45Cr+',
  stat1Label: 'Search & Display Spend Managed',
  trustPoints: [
    'Google Search & Display Advertising',
    'Conversion Tracking & Analytics',
    'Transparent Campaign Management',
    'Zero Outsourcing',
  ],
  serviceName: 'Google Ads management',
  h2Features: 'Google Ads Management Services for Business Growth',
  featuresIntro: 'Nakshatra Namaha Creations provides professional Google Ads Management Service in Bangalore for businesses looking to improve online advertising performance. Our Google Ads Services in Bangalore include Search campaigns, Display advertising, remarketing, audience targeting, conversion tracking and campaign optimisation.',
  features: [
    { h3: 'High-Intent Google Search Ads', desc: 'Our Google Search Ads services target potential customers actively searching for your products or services. We provide Google Ads Keyword Research, match-type selection, negative keyword management, ad copy testing and bidding strategies to improve campaign relevance and lead quality.' },
    { h3: 'Google Display Network Advertising', desc: 'Our Google Display Network Advertising services help businesses reach audiences through visual banner ads across eligible websites, apps and Google Display Network placements. We create audience-focused campaigns to improve brand awareness and re-engage potential customers.' },
    { h3: 'Google Ads Remarketing and RLSA', desc: 'Our Google Ads Remarketing services help businesses reconnect with eligible website visitors, product viewers and previous customers. We also use Remarketing Lists for Search Ads where supported to refine targeting and bidding strategies for returning audiences.' },
    { h3: 'YouTube Ads Management', desc: 'Our YouTube Ads Management services include skippable in-stream ads, bumper ads and other supported video advertising formats. We develop video advertising campaigns to improve brand awareness, product visibility and audience engagement.' },
    { h3: 'Audience and Intent-Based Targeting', desc: 'Our Google Ads Campaign Management services include audience research, in-market targeting, affinity audiences, custom segments and eligible first-party audience lists. We select targeting strategies based on campaign objectives, audience behaviour and available Google Ads features.' },
    { h3: 'Google Ads Copywriting and Creative Testing', desc: 'We develop responsive search ad copy, display banners and creative variations aligned with your campaign goals. Our team tests headlines, descriptions, visuals and calls to action to identify opportunities for performance improvement.' },
    { h3: 'Google Ads Conversion Tracking', desc: 'Our Google Ads Conversion Tracking services include Google Analytics 4, Google Tag Manager, enhanced conversions and supported offline conversion imports. We configure tracking for actions such as form submissions, calls and purchases to help businesses measure campaign results.' },
    { h3: 'Google Ads Landing Page Development', desc: 'Our Google Ads Landing Page Development services create campaign-specific landing pages with relevant messaging, responsive layouts and lead capture forms. These pages are designed to provide a clear user experience and encourage visitors to complete the desired action.' },
    { h3: 'Google Ads Performance Reporting', desc: 'Our Google Ads Performance Reporting services include Looker Studio dashboards, weekly updates and campaign reviews. We monitor key metrics such as cost per lead, cost per acquisition, conversion rates and return on ad spend to evaluate performance.' },
  ],
  h2Why: 'Why Choose Our Google Ads Management Service in Bangalore?',
  whyIntro: 'As an experienced Google Ads Management Service in Bangalore, Nakshatra Namaha Creations provides Search and Display advertising solutions with transparent reporting, in-house expertise and performance-focused strategies.',
  why: [
    { n: '01', h3: 'Integrated Search and Display Advertising', body: 'Our Google Ads Management approach combines Search campaigns, Display advertising and remarketing to reach customers at different stages of their buying journey. We develop campaign strategies based on business goals, search intent and audience behaviour.' },
    { n: '02', h3: 'Experienced In-House Google Ads Specialists', body: 'Our Google Ads Agency in Bangalore manages campaigns through an in-house team experienced in campaign setup, keyword targeting, conversion tracking and optimisation. We focus on consistent campaign management without outsourcing.' },
    { n: '03', h3: 'Conversion-Focused Landing Pages', body: 'We develop campaign-specific landing pages with relevant content, clear calls to action and responsive designs. Our landing page development services support improved user experience and conversion-focused advertising campaigns.' },
    { n: '04', h3: 'Performance-Based Campaign Reporting', body: 'Our Google Ads Optimisation services focus on measurable outcomes such as qualified enquiries, conversions, acquisition costs and return on ad spend. We use campaign data to identify opportunities for improving targeting, bidding and advertising performance.' },
    { n: '05', h3: 'Transparent Google Ads Management Pricing', body: 'Our Google Ads Management Service in Bangalore provides clearly defined management fees based on the agreed campaign scope. We offer fixed-fee or percentage-of-ad-spend management arrangements, with advertising budgets and service charges communicated separately.' },
    { n: '06', h3: 'Experience Across Multiple Industries', body: 'Our team has managed Search and Display advertising campaigns across ecommerce, real estate, education, healthcare, fintech and B2B businesses. We provide PPC Services in Bangalore with campaign strategies tailored to different audiences, budgets and business objectives.' },
  ],
  techStack: ['Google Ads', 'Google Display Network', 'YouTube Ads', 'Google Analytics 4', 'Google Tag Manager', 'Looker Studio', 'Google Search Console', 'Server-side GTM'],
  h2Tech: 'Google Ads Management Tools and Technologies',
  techIntro: 'Our Google Ads Management Service in Bangalore uses advertising, analytics and reporting platforms to manage campaigns and measure results.',
  h2Faq: 'Google Ads Management - Frequently Asked Questions',
  faqs: [
    { q: 'What does a Google Ads Management Service in Bangalore include?', a: 'A Google Ads Management Service in Bangalore includes campaign planning, keyword research, Search and Display advertising, audience targeting, conversion tracking, bidding optimisation and reporting. These services help businesses manage paid advertising campaigns and measure relevant customer actions.' },
    { q: 'What is the difference between Google Search Ads and Display Ads?', a: 'Google Search Ads appear when users search for relevant products or services on Google. Google Display Ads use visual creatives across eligible websites and apps to build awareness and reach selected audiences.' },
    { q: 'What is the minimum budget required for Google Ads?', a: 'The required advertising budget depends on your industry, target location, competition and campaign objectives. Nakshatra Namaha Creations recommends a suitable budget after reviewing your advertising goals and expected keyword costs.' },
    { q: 'How much does Google Ads management cost in Bangalore?', a: 'Google Ads Cost in Bangalore depends on keyword competition, targeting, campaign type and advertising budget. Management fees are charged separately and depend on the agreed service scope and pricing arrangement.' },
    { q: 'How soon can Google Ads generate leads or conversions?', a: 'Google Ads campaigns can begin receiving traffic after approval and activation. The time required to generate qualified leads or sales depends on competition, targeting, budget, landing page quality and conversion tracking.' },
    { q: 'Do you provide Google Ads remarketing and conversion tracking?', a: 'Yes. Our Google Ads management services include eligible remarketing audiences, GA4 integration, Google Tag Manager and conversion tracking. We configure tracking based on campaign objectives, website functionality and applicable privacy requirements.' },
    { q: 'Do you provide weekly Google Ads performance reports?', a: 'Yes. Our Google Ads Management Services include reporting on advertising costs, leads, conversions, cost per acquisition and other relevant campaign metrics. We use these insights to review performance and recommend improvements.' },
    { q: 'Who owns the Google Ads account and campaign data?', a: 'Businesses can retain ownership and administrative access to their Google Ads accounts. Nakshatra Namaha Creations manages campaigns through agreed account permissions, helping clients maintain visibility into advertising performance and account data.' },
  ],
}

export default function GoogleSearchDisplayAdsPage() {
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

import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Local SEO Services in Bangalore | NNC',
  description: 'Local SEO Services in Bangalore offering Google Business Profile optimisation, Google Maps SEO, review management and local citations. Get a free quote.',
  alternates: { canonical: `${SITE.url}/local-seo-gmb/` },
  keywords: 'local seo services in bangalore, local seo, local seo company in bangalore, local seo agency in bangalore, google business profile optimisation, google my business optimisation, gmb seo services, google maps seo, google maps ranking services, local search engine optimisation, google business profile management, google business profile setup, google business profile posts, google review management, local citation building, nap consistency, local landing page optimisation, localbusiness schema markup, local keyword rank tracking, multi location seo services, local seo audit, local seo for small businesses',
  openGraph: {
    title: 'Local SEO Services in Bangalore | NNC',
    description: 'Local SEO Services in Bangalore offering Google Business Profile optimisation, Google Maps SEO, review management and local citations. Get a free quote.',
    url: `${SITE.url}/local-seo-gmb/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Local SEO Services in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Local SEO Services in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Local SEO Services in Bangalore offering Google Business Profile optimisation, Google Maps SEO, review management and local citations.',
  url: `${SITE.url}/local-seo-gmb/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Local SEO Services in Bangalore', item: `${SITE.url}/local-seo-gmb/` },
  ],
}

const data = {
  badge: 'Local SEO Services in Bangalore',
  h1: 'Local SEO Services ',
  h1Accent: ' in Bangalore',
  lead: 'Improve Your Google Maps Visibility and Attract Local Customers',
  tagline: 'Looking for reliable Local SEO Services in Bangalore? Nakshatra Namaha Creations provides local SEO and Google Business Profile optimisation services for clinics, restaurants, salons, retail stores, dealerships and service businesses.',
  desc: 'Our Local SEO Services in Bangalore include Google Maps SEO, Google Business Profile management, review management, local citations, keyword tracking and location-based website optimisation. We help businesses strengthen their presence in relevant local searches, improve profile information and monitor customer interactions through an experienced in-house SEO team.',
  stat1: '150+',
  stat1Label: 'Local Businesses Optimised',
  trustPoints: [
    'Google Business Profile Optimisation',
    'Google Maps & Local SEO',
    'Review and Citation Management',
    'Transparent Monthly Reporting',
  ],
  serviceName: 'local SEO',
  h2Features: 'Local SEO and Google Business Profile Optimisation Services',
  featuresIntro: 'Nakshatra Namaha Creations provides professional Local SEO Services in Bangalore to help businesses improve visibility in Google Search and Google Maps. Our services include profile setup, local content, customer review management, directory listings, local landing pages and performance tracking.',
  features: [
    { h3: 'Google Business Profile Setup and Optimisation', desc: 'Our Google Business Profile Setup services include business category selection, service details, operating hours, attributes, products and business information updates. We provide Google Business Profile Optimisation to maintain accurate listing information and improve relevance for applicable local searches.' },
    { h3: 'Google Business Profile Posts and Content', desc: 'Our Google Business Profile Posts services include business updates, promotional offers, photos and relevant service information. We also provide Google Business Profile Management to maintain consistent content and keep business information updated.' },
    { h3: 'Google Review Generation and Management', desc: 'Our Google Review Management services help businesses request genuine customer feedback through approved WhatsApp, SMS and email workflows. We develop review-request processes that encourage authentic feedback without incentives or selective review solicitation.' },
    { h3: 'Google Review Response Management', desc: 'We help businesses respond professionally to positive and negative Google reviews. Our team creates brand-appropriate responses that acknowledge customer feedback, answer relevant concerns and support business reputation management.' },
    { h3: 'Local Citation Building and NAP Consistency', desc: 'Our Local Citation Building services include business listings on suitable platforms such as Justdial, Sulekha, Yelp, Apple Maps and Bing Places. We maintain NAP Consistency by reviewing business names, addresses and phone numbers across relevant directories.' },
    { h3: 'Local Landing Page Optimisation', desc: 'Our Local Landing Page Optimisation services include location-specific content, relevant keywords, internal links and local business information. We develop location pages for eligible branches and service areas to help customers find relevant business information.' },
    { h3: 'LocalBusiness Schema Markup', desc: 'Our LocalBusiness Schema Markup services help search engines understand important business details, including location, contact information and business type. We implement and validate relevant structured data based on website content and supported schema requirements.' },
    { h3: 'Google Maps and Local Keyword Rank Tracking', desc: 'Our Google Maps Ranking Services include Local Keyword Rank Tracking for relevant searches across selected areas and neighbourhoods. We monitor local search visibility and keyword positions to assess performance and identify optimisation opportunities.' },
    { h3: 'Local SEO Performance Reporting', desc: 'Our Local Search Engine Optimisation services include monthly reports covering relevant Google Business Profile interactions, search visibility and local website performance. We track available metrics such as calls, direction requests, website clicks and enquiries to evaluate local search activity.' },
  ],
  h2Why: 'Why Choose Our Local SEO Services in Bangalore?',
  whyIntro: 'As an experienced provider of Local SEO Services in Bangalore, Nakshatra Namaha Creations offers Google Business Profile optimisation, local search strategies and transparent reporting through an in-house team.',
  why: [
    { n: '01', h3: 'Google Maps and Local Search Expertise', body: 'Our Local SEO Company in Bangalore focuses on improving local search relevance, business information accuracy and Google Maps visibility. We develop location-focused strategies based on your services, target areas and customer search behaviour.' },
    { n: '02', h3: 'Structured Customer Review Management', body: 'Our GMB SEO Services include review-request workflows through supported WhatsApp and SMS integrations. We help businesses request honest feedback from genuine customers and respond to reviews professionally.' },
    { n: '03', h3: 'Multi-Location SEO Management', body: 'Our Multi Location SEO Services support businesses with multiple eligible branches, including retail stores, clinics and dealerships. We manage location-specific profiles, business details, local content and reporting across different branches.' },
    { n: '04', h3: 'Experienced In-House SEO Team', body: 'With 35+ in-house specialists, our team handles local SEO, content writing, technical optimisation and website development without outsourcing. Our Local SEO Agency in Bangalore provides coordinated support for Google Business Profiles and local landing pages.' },
    { n: '05', h3: 'Defined Monthly SEO Deliverables', body: 'Our Local SEO Services in Bangalore include agreed monthly activities such as profile updates, content publishing, citation management, review responses and performance reporting. We provide clearly defined deliverables and transparent service pricing.' },
    { n: '06', h3: 'Experience Across Local Business Categories', body: 'Our team has optimised 150+ local businesses across healthcare, restaurants, salons, retail, automotive and service industries. We provide Local SEO for Small Businesses and growing brands across Bengaluru, Mumbai, Mysuru and Hyderabad.' },
  ],
  techStack: ['Google Business Profile', 'Google Maps', 'Google Search Console', 'BrightLocal', 'Local Citation Tools', 'WhatsApp Business', 'Looker Studio', 'Schema.org'],
  h2Tech: 'Local SEO Tools and Technologies',
  techIntro: 'Our Local SEO Services in Bangalore use established tools to manage business listings, evaluate search visibility and monitor local search performance.',
  h2Faq: 'Local SEO Services - Frequently Asked Questions',
  faqs: [
    { q: 'What are Local SEO Services in Bangalore?', a: 'Local SEO Services in Bangalore help businesses improve their visibility in relevant local Google searches and Google Maps results. Services include Google Business Profile optimisation, business listings, local website content, review management and keyword tracking.' },
    { q: 'How much does local SEO cost in Bangalore?', a: 'Local SEO costs depend on business competition, target locations, the number of listings and required monthly services. Nakshatra Namaha Creations provides quotations based on the agreed local SEO scope and business requirements.' },
    { q: 'How long does it take to improve Google Maps rankings?', a: 'Local SEO improvements depend on competition, business relevance, location, profile accuracy and existing online visibility. Some changes may become visible within weeks, while meaningful ranking improvements can take several months. Google Maps rankings cannot be guaranteed.' },
    { q: 'Can you help recover a suspended Google Business Profile?', a: 'Yes. We can review available suspension information, check relevant Google Business Profile guidelines and assist with eligible reinstatement requests. Final reinstatement decisions are made by Google, and approval cannot be guaranteed.' },
    { q: 'How do you help businesses get more Google reviews?', a: 'Our Google My Business Optimisation services include genuine customer review-request workflows using approved communication channels. We help businesses share review links, encourage honest feedback and manage review responses without offering incentives or requesting only positive reviews.' },
    { q: 'Can you manage Google Business Profiles for multiple locations?', a: 'Yes. Our Local SEO Services in Bangalore support businesses with multiple eligible branches and service locations. We manage location-specific business details, content, reviews, citations and available performance reporting.' },
    { q: 'Do you provide a local SEO audit before optimisation?', a: 'Yes. Our Local SEO Audit includes a review of Google Business Profile information, local keyword visibility, website content, citations and review management. We identify relevant issues and recommend improvements based on your business requirements.' },
    { q: 'Who owns the Google Business Profile and local listings?', a: 'Businesses retain ownership and primary control of their eligible Google Business Profiles and associated accounts. Nakshatra Namaha Creations manages profiles through authorised access, allowing clients to retain control of their business information.' },
  ],
}

export default function LocalSEOGMBPage() {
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

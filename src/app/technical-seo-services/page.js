import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Technical SEO Services in Bangalore | NNC',
  description: 'Technical SEO Services in Bangalore for website audits, Core Web Vitals, schema markup, indexing, site speed and on-page SEO. Get a free quote.',
  alternates: { canonical: `${SITE.url}/technical-seo-services/` },
  keywords: 'technical seo services in bangalore, technical seo, technical seo audit, technical seo company in bangalore, on page seo services in bangalore, on page seo optimisation, website seo audit, core web vitals optimisation, website speed optimisation, schema markup implementation, structured data seo, website crawlability optimisation, google indexing issues, xml sitemap optimisation, internal linking optimisation, mobile seo optimisation, international seo services, duplicate content seo, keyword cannibalisation, react js seo, next js seo, ecommerce technical seo, seo performance reporting',
  openGraph: {
    title: 'Technical SEO Services in Bangalore | NNC',
    description: 'Technical SEO Services in Bangalore for website audits, Core Web Vitals, schema markup, indexing, site speed and on-page SEO. Get a free quote.',
    url: `${SITE.url}/technical-seo-services/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Technical SEO Services in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Technical SEO Services in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Technical SEO Services in Bangalore for website audits, Core Web Vitals, schema markup, indexing, site speed and on-page SEO.',
  url: `${SITE.url}/technical-seo-services/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Technical SEO Services in Bangalore', item: `${SITE.url}/technical-seo-services/` },
  ],
}

const data = {
  badge: 'Technical SEO Services in Bangalore',
  h1: 'Technical SEO Services ',
  h1Accent: ' in Bangalore',
  lead: 'Improve Website Performance, Indexing and Search Visibility',
  tagline: 'Looking for reliable Technical SEO Services in Bangalore? Nakshatra Namaha Creations provides technical SEO and on-page optimisation services for startups, SMEs and enterprises looking to improve website performance and organic search visibility.',
  desc: 'Our Technical SEO Services in Bangalore include website SEO audits, Core Web Vitals optimisation, schema markup, crawlability improvements, indexing fixes and content optimisation. We identify technical issues affecting search performance and implement prioritised improvements through an experienced in-house SEO and development team.',
  stat1: '200+',
  stat1Label: 'Sites Audited & Optimised',
  trustPoints: [
    'Technical SEO Audit & Optimisation',
    'Core Web Vitals Improvements',
    'Fixed Project Scope & Pricing',
    'Zero Outsourcing',
  ],
  serviceName: 'technical SEO',
  h2Features: 'Technical SEO and On-Page Optimisation Services',
  featuresIntro: 'Nakshatra Namaha Creations provides professional Technical SEO Services in Bangalore to improve website crawlability, indexing, page performance and search engine accessibility. Our services cover technical audits, structured data, internal linking, mobile SEO and content optimisation.',
  features: [
    { h3: 'Complete Technical SEO Audit', desc: 'Our Technical SEO Audit services identify crawl errors, broken links, indexing problems, duplicate content and website performance issues. We conduct a detailed Website SEO Audit using tools such as Screaming Frog and Google Search Console, followed by a prioritised optimisation plan.' },
    { h3: 'Core Web Vitals and Website Speed Optimisation', desc: 'Our Core Web Vitals Optimisation services focus on improving Largest Contentful Paint (LCP), Interaction to Next Paint (INP) and Cumulative Layout Shift (CLS). We provide Website Speed Optimisation through image compression, code splitting, server response improvements and third-party script management.' },
    { h3: 'Schema Markup and Structured Data Implementation', desc: 'Our Schema Markup Implementation services include supported Product, Article, LocalBusiness, Breadcrumb and Review structured data. We also provide Structured Data SEO validation to help search engines understand eligible website content. FAQ schema may be implemented where appropriate, although Google restricts FAQ rich results to eligible authoritative government and health websites.' },
    { h3: 'Website Architecture and Internal Linking', desc: 'Our Internal Linking Optimisation services focus on improving URL structures, navigation, breadcrumbs and contextual links between relevant pages. We organise website content to support user navigation and help search engines discover important pages.' },
    { h3: 'Website Crawlability and Indexing Optimisation', desc: 'Our Website Crawlability Optimisation services include robots.txt reviews, canonical tags, XML sitemaps and crawl error resolution. We also address Google Indexing Issues and provide XML Sitemap Optimisation to help search engines discover intended pages.' },
    { h3: 'On-Page SEO and Content Optimisation', desc: 'Our On Page SEO Services in Bangalore include title tags, meta descriptions, heading structures, keyword placement and page content improvements. We provide On Page SEO Optimisation for important service, product and landing pages to improve relevance and usability.' },
    { h3: 'Mobile and International SEO', desc: 'Our Mobile SEO Optimisation services focus on responsive layouts, mobile usability, rendering and consistent access to important content across devices. We also provide International SEO Services, including hreflang implementation and country-specific URL recommendations where required.' },
    { h3: 'Duplicate Content and Keyword Cannibalisation Fixes', desc: 'Our Duplicate Content SEO services identify duplicate, thin and overlapping pages that can create unnecessary competition between URLs. We also review Keyword Cannibalisation and recommend content consolidation, canonicalisation or redirects where appropriate.' },
    { h3: 'Technical SEO Monitoring and Reporting', desc: 'Our SEO Performance Reporting services include keyword ranking updates, Google Search Console insights, Core Web Vitals monitoring and organic traffic analysis. We provide monthly reports through supported analytics and reporting tools to track progress and identify further improvements.' },
  ],
  h2Why: 'Why Choose Our Technical SEO Services in Bangalore?',
  whyIntro: 'As an experienced provider of Technical SEO Services in Bangalore, Nakshatra Namaha Creations combines technical expertise, on-page optimisation and in-house web development support.',
  why: [
    { n: '01', h3: 'SEO Specialists and Developers Under One Roof', body: 'Our Technical SEO Company in Bangalore brings together SEO specialists and web developers to identify and address technical website issues. We support both audit recommendations and implementation, reducing the need to coordinate with separate development agencies.' },
    { n: '02', h3: 'Focus on Organic Search Performance', body: 'Our Technical SEO Services in Bangalore focus on improving website accessibility, indexing, Core Web Vitals and organic search performance. We monitor keyword rankings, search impressions, clicks and relevant organic conversions rather than reporting only completed tasks.' },
    { n: '03', h3: 'Fixed Scope and Transparent Pricing', body: 'We provide technical SEO projects with defined deliverables, prioritised recommendations and agreed pricing. Ongoing SEO maintenance and additional optimisation work can be scoped separately based on business requirements.' },
    { n: '04', h3: 'Experienced In-House SEO Team', body: 'With 35+ in-house specialists, our team manages technical SEO, content optimisation and website development without outsourcing. We coordinate technical fixes and on-page improvements through a structured workflow.' },
    { n: '05', h3: 'SEO for React, Next JS and WordPress Websites', body: 'Our React JS SEO and Next JS SEO services include rendering reviews, metadata implementation, page structure and indexing improvements. We also support WordPress, Drupal and custom PHP websites with platform-specific technical SEO requirements.' },
    { n: '06', h3: 'Experience Across 200+ Websites', body: 'Our team has audited and optimised 200+ websites across ecommerce, SaaS, publishing and service-based businesses. We also provide Ecommerce Technical SEO solutions for product indexing, category structures, canonicalisation and duplicate URL management.' },
  ],
  techStack: ['Screaming Frog', 'Google Search Console', 'Ahrefs', 'SEMrush', 'PageSpeed Insights', 'Looker Studio', 'Google Analytics 4', 'Schema.org'],
  h2Tech: 'Technical SEO Tools and Technologies',
  techIntro: 'Our Technical SEO Services in Bangalore use industry-standard tools to identify website issues, monitor performance and improve search engine accessibility.',
  h2Faq: 'Technical SEO Services - Frequently Asked Questions',
  faqs: [
    { q: 'What are Technical SEO Services in Bangalore?', a: "Technical SEO Services in Bangalore help improve a website's technical foundation, including crawling, indexing, page performance, structured data and mobile usability. These improvements help search engines access and understand website content more effectively." },
    { q: 'How much does technical SEO cost in Bangalore?', a: 'Technical SEO costs depend on website size, platform, technical issues, audit depth and the scope of optimisation work. Nakshatra Namaha Creations provides fixed-price quotations based on the agreed requirements.' },
    { q: 'How long does technical SEO take to improve rankings?', a: 'Technical fixes can be implemented according to the project scope, but ranking changes depend on search engine recrawling, competition, content quality and other ranking factors. Some improvements may become visible within weeks, while others can take several months. Rankings cannot be guaranteed.' },
    { q: 'Do you provide on-page SEO optimisation along with technical SEO?', a: 'Yes. Our Technical SEO Services in Bangalore include title tag optimisation, meta descriptions, heading structures, internal linking and content improvements. We combine technical fixes and on-page SEO to strengthen overall website search accessibility and relevance.' },
    { q: 'Can you optimise React JS and Next JS websites for SEO?', a: 'Yes. Our team supports React JS and Next JS websites with rendering analysis, metadata, structured data, internal linking and indexing improvements. We review framework-specific technical issues and recommend suitable optimisation methods.' },
    { q: 'Do you provide link building along with technical SEO?', a: 'Technical SEO primarily focuses on website performance, crawling, indexing and on-page structure. Nakshatra Namaha Creations also offers broader SEO services that can include relevant link-building strategies under a separate agreed scope.' },
    { q: 'Can you fix indexing errors and duplicate content issues?', a: 'Yes. Our technical SEO services include indexing diagnostics, canonical tag reviews, XML sitemap improvements and duplicate content analysis. We recommend fixes based on website architecture, search intent and affected URLs.' },
    { q: 'Do you offer ongoing technical SEO maintenance and reporting?', a: 'Yes. We provide ongoing technical SEO monitoring, website health checks, ranking analysis and performance reports based on agreed maintenance requirements. Our team reviews technical issues and recommends improvements as the website changes.' },
  ],
}

export default function TechnicalSEOServicesPage() {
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

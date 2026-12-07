import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Google Shopping Ads Agency in Bangalore | NNC',
  description: 'Google Shopping Ads Agency in Bangalore offering Merchant Center setup, product feed optimisation, Performance Max and ROAS-focused campaign management.',
  alternates: { canonical: `${SITE.url}/google-shopping-campaigns/` },
  keywords: 'google shopping ads agency in bangalore, google shopping ads, google shopping ads management, google shopping ads services, google shopping campaign management, google shopping ads agency, google merchant center setup, google merchant center optimisation, google shopping product feed optimisation, google product feed management, performance max campaign management, google shopping remarketing, dynamic remarketing ads, google shopping roas optimisation, target roas bidding, ecommerce google ads, ecommerce ppc services, google shopping conversion tracking, google shopping ads cost in bangalore',
  openGraph: {
    title: 'Google Shopping Ads Agency in Bangalore | NNC',
    description: 'Google Shopping Ads Agency in Bangalore offering Merchant Center setup, product feed optimisation, Performance Max and ROAS-focused campaign management.',
    url: `${SITE.url}/google-shopping-campaigns/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Google Shopping Ads Agency in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Google Shopping Ads Agency in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Google Shopping Ads Agency in Bangalore offering Merchant Center setup, product feed optimisation, Performance Max and ROAS-focused campaign management.',
  url: `${SITE.url}/google-shopping-campaigns/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Google Shopping Ads Agency in Bangalore', item: `${SITE.url}/google-shopping-campaigns/` },
  ],
}

const data = {
  badge: 'Google Shopping Ads Agency in Bangalore',
  h1: 'Google Shopping Ads Agency ',
  h1Accent: ' in Bangalore',
  lead: 'Google Shopping Campaigns That Drive Ecommerce Sales',
  tagline: 'Looking for a reliable Google Shopping Ads Agency in Bangalore? Nakshatra Namaha Creations provides Google Shopping Ads management services for ecommerce businesses, D2C brands, online retailers and marketplace sellers.',
  desc: 'As an experienced Google Shopping Ads Agency in Bangalore, we manage Google Merchant Center, Shopping campaigns, Performance Max advertising, product feed optimisation and ROAS-focused bidding strategies. Our team helps ecommerce businesses improve product visibility, reach relevant shoppers and optimise advertising performance through an in-house team and transparent reporting.',
  stat1: '₹25Cr+',
  stat1Label: 'Shopping Spend Managed',
  trustPoints: [
    'Google Shopping & Performance Max Campaigns',
    'Merchant Center & Product Feed Optimisation',
    'ROAS-Focused Advertising',
    'In-House Campaign Management',
  ],
  serviceName: 'Google Shopping advertising',
  h2Features: 'Google Shopping Ads Management Services for Ecommerce Businesses',
  featuresIntro: 'Nakshatra Namaha Creations is a professional Google Shopping Ads Agency in Bangalore offering ecommerce advertising solutions for businesses looking to promote products and improve online sales. Our Google Shopping Ads Services include Merchant Center setup, product feed management, Shopping campaigns, Performance Max, remarketing and conversion tracking.',
  features: [
    { h3: 'Google Merchant Center Setup', desc: 'Our Google Merchant Center Setup services include account configuration, product feed creation, feed rules and catalogue integration. We help businesses organise product information, address feed errors and meet applicable Google Shopping requirements.' },
    { h3: 'Google Shopping Product Feed Optimisation', desc: 'Our Google Shopping Product Feed Optimisation services improve product titles, descriptions, images, GTINs, brands and categories. We also provide Google Product Feed Management to keep product information, prices and availability updated across supported store platforms.' },
    { h3: 'Google Shopping Campaign Management', desc: 'Our Google Shopping Campaign Management services include Standard Shopping campaign setup, product segmentation and bidding optimisation. We organise products based on categories, sales performance, stock availability and profit margins to support advertising decisions.' },
    { h3: 'Performance Max Campaign Management', desc: 'Our Performance Max Campaign Management services include asset group configuration, audience signals, product feed integration and campaign optimisation. We review campaign performance to determine when Performance Max or Standard Shopping campaigns better suit your ecommerce goals.' },
    { h3: 'Google Shopping Remarketing', desc: 'Our Google Shopping Remarketing services help ecommerce brands reconnect with eligible website visitors and previous shoppers. We implement Dynamic Remarketing Ads to show relevant products to audiences based on supported website interactions and product data.' },
    { h3: 'ROAS-Focused Google Shopping Bidding', desc: 'Our Google Shopping ROAS Optimisation services focus on advertising revenue, product margins and campaign efficiency. We configure Target ROAS Bidding where suitable and adjust strategies based on available conversion data and business goals.' },
    { h3: 'Product Exclusions and Budget Optimisation', desc: 'Our Google Shopping Ads Management services include reviewing poorly performing, out-of-stock and low-margin products. We use eligible product exclusions, inventory filters and campaign segmentation to help allocate advertising budgets more effectively.' },
    { h3: 'Google Shopping Conversion Tracking', desc: 'Our Google Shopping Conversion Tracking services include Google Analytics 4, Google Tag Manager and enhanced conversions. We configure supported purchase events, transaction values and conversion measurement to improve campaign reporting and bidding signals.' },
    { h3: 'Google Shopping Performance Reporting', desc: 'Our ecommerce advertising services include weekly reports and monthly campaign reviews. We track advertising spend, revenue, return on ad spend, conversions and product-level performance using Google Ads and Looker Studio.' },
  ],
  h2Why: 'Why Choose Our Google Shopping Ads Agency in Bangalore?',
  whyIntro: 'As an experienced Google Shopping Ads Agency in Bangalore, Nakshatra Namaha Creations provides ecommerce advertising solutions with product feed expertise, campaign optimisation and transparent reporting.',
  why: [
    { n: '01', h3: 'Product Feed Quality and Optimisation', body: 'Our Google Merchant Center Optimisation services focus on accurate product information, relevant attributes and feed quality. We review product titles, images, descriptions and availability to help businesses meet Merchant Center requirements and improve product relevance.' },
    { n: '02', h3: 'ROAS and Product Margin-Based Advertising', body: 'Our Google Shopping Ads Agency in Bangalore develops bidding strategies based on product performance, advertising goals and available margin data. We segment products where appropriate to avoid applying the same advertising strategy to every item.' },
    { n: '03', h3: 'Strategic Performance Max Campaign Management', body: 'Our Google Shopping Ads Agency evaluates Performance Max and Standard Shopping options based on campaign requirements. We configure eligible asset groups, audience signals and product segmentation to support ecommerce advertising performance.' },
    { n: '04', h3: 'Ecommerce Product Feed Integration', body: 'Our team supports Ecommerce Google Ads campaigns through product feed integration with Shopify, WooCommerce and compatible custom ecommerce platforms. Our in-house developers can help automate catalogue updates and reduce manual product feed management.' },
    { n: '05', h3: 'Experienced In-House Advertising Team', body: 'With 35+ in-house specialists, we provide Ecommerce PPC Services supported by Google Ads professionals and ecommerce developers. Our team manages campaign setup, optimisation, product feed integration and reporting without outsourcing.' },
    { n: '06', h3: 'Experience Across Ecommerce Industries', body: 'Our team has managed Google Shopping advertising for fashion, electronics, home products, grocery and B2B wholesale businesses. Our Google Shopping Ads Agency in Bangalore develops strategies based on product categories, customer demand and advertising budgets.' },
  ],
  techStack: ['Google Ads', 'Google Merchant Center', 'Shopify', 'WooCommerce', 'Google Analytics 4', 'Google Tag Manager', 'Enhanced Conversions', 'Looker Studio'],
  h2Tech: 'Google Shopping Ads Tools and Technologies',
  techIntro: 'Our Google Shopping Ads Agency in Bangalore uses ecommerce advertising, analytics and feed management tools to build and monitor Shopping campaigns.',
  h2Faq: 'Google Shopping Ads - Frequently Asked Questions',
  faqs: [
    { q: 'What does a Google Shopping Ads Agency in Bangalore do?', a: 'A Google Shopping Ads Agency in Bangalore manages ecommerce advertising through Google Merchant Center, Shopping campaigns and Performance Max. Services include product feed optimisation, campaign setup, bidding, conversion tracking and performance reporting.' },
    { q: 'How much does Google Shopping advertising cost in Bangalore?', a: 'Google Shopping Ads Cost in Bangalore depends on product competition, advertising objectives, campaign budget and target market. Nakshatra Namaha Creations provides campaign management quotations based on your requirements. Google advertising spend is charged separately.' },
    { q: 'What is the minimum budget for Google Shopping Ads?', a: 'The recommended budget depends on your product category, margins, competition and target customers. Our team reviews your ecommerce business and suggests a suitable advertising budget before launching campaigns.' },
    { q: 'Can you help with Google Merchant Center account suspension?', a: "Yes. Our Google Shopping Ads services include reviewing Merchant Center diagnostics, product feed errors and applicable policy issues. We can recommend corrections and support review requests where eligible. However, account reinstatement depends on Google's decision." },
    { q: 'Do you manage Shopping Ads for Shopify, WooCommerce and Magento?', a: 'Yes. Our Google Shopping Ads Management services support Shopify, WooCommerce, Magento and compatible custom ecommerce platforms. We assist with product feed configuration, catalogue updates, tracking and campaign management.' },
    { q: 'Do you manage Amazon and Flipkart advertising?', a: 'Our primary Google Shopping services focus on Google Ads and Google Merchant Center. Advertising on Amazon or Flipkart can be discussed separately based on available services and project requirements.' },
    { q: 'Do you provide Performance Max and ROAS optimisation?', a: 'Yes. Our Google Shopping Ads Services include Performance Max campaign setup, product segmentation, conversion tracking and ROAS-focused optimisation. We review campaign data and adjust bidding strategies according to product performance and available conversion information.' },
    { q: 'Who owns the Google Merchant Center and Ads accounts?', a: 'Businesses can retain ownership and administrative access to their Google Merchant Center and Google Ads accounts. Nakshatra Namaha Creations manages campaigns through agreed permissions, allowing clients to maintain visibility into their product feeds, advertising spend and campaign performance.' },
  ],
}

export default function GoogleShoppingCampaignsPage() {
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

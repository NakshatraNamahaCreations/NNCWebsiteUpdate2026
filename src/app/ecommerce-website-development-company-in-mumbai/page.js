import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Ecommerce Website Development Company in Mumbai',
  description:
    'Custom ecommerce website development in Mumbai by NNC. Shopify, WooCommerce, Magento, B2B and D2C stores with secure payments and SEO-friendly design.',
  alternates: {
    canonical: `${SITE.url}/ecommerce-website-development-company-in-mumbai`,
  },
  keywords:
    'ecommerce website development mumbai, ecommerce website design mumbai, ecommerce development company mumbai, online store development mumbai, shopify development company mumbai, woocommerce development mumbai, magento development company mumbai, custom ecommerce website development, b2b ecommerce development mumbai, d2c ecommerce website development, ecommerce app development mumbai, marketplace development mumbai',
  openGraph: {
    title: 'Ecommerce Website Development Company in Mumbai',
    description:
      'Custom ecommerce website development in Mumbai by NNC. Shopify, WooCommerce, Magento, B2B and D2C stores with secure payments and SEO-friendly design.',
    url: `${SITE.url}/ecommerce-website-development-company-in-mumbai`,
    type: 'website',
    images: [
      {
        url: SITE.teamPhoto,
        width: 1200,
        height: 630,
        alt: 'Ecommerce Website Development Company in Mumbai – NNC Digital',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@nncbengaluru',
    title: 'Ecommerce Website Development Company in Mumbai',
    description:
      'Custom ecommerce website development in Mumbai by NNC. Shopify, WooCommerce, Magento, B2B and D2C stores with secure payments and SEO-friendly design.',
    images: [SITE.teamPhoto],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Ecommerce Website Development Company in Mumbai',
  provider: {
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.url,
    telephone: SITE.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Lodha Signet, Kolshet Road, Thane West',
      addressLocality: 'Mumbai',
      addressRegion: 'Maharashtra',
      postalCode: '400607',
      addressCountry: 'IN',
    },
  },
  areaServed: [
    { '@type': 'City', name: 'Mumbai' },
    { '@type': 'City', name: 'Thane' },
    { '@type': 'City', name: 'Navi Mumbai' },
    { '@type': 'City', name: 'Andheri' },
    { '@type': 'City', name: 'BKC' },
  ],
  serviceType: [
    'Ecommerce Website Development',
    'Online Store Development',
    'Ecommerce Website Design',
    'Shopify Development',
    'WooCommerce Development',
    'Magento Development',
    'Ecommerce App Development',
    'B2B Ecommerce Development',
    'D2C Website Development',
    'Custom Ecommerce Platform',
    'Marketplace Development',
  ],
  description:
    'Custom ecommerce website development in Mumbai by NNC. Shopify, WooCommerce, Magento, B2B and D2C stores with secure payments and SEO-friendly design.',
  url: `${SITE.url}/ecommerce-website-development-company-in-mumbai`,
  offers: {
    '@type': 'Offer',
    priceCurrency: 'INR',
    price: '45000',
    description: 'Ecommerce website development in Mumbai starting from ₹45,000',
  },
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
      name: 'Ecommerce Development',
      item: `${SITE.url}/ecommerce-website-development-company`,
    },
    {
      '@type': 'ListItem',
      position: 4,
      name: 'Ecommerce Website Development Company in Mumbai',
      item: `${SITE.url}/ecommerce-website-development-company-in-mumbai`,
    },
  ],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Which is the best Ecommerce Website Development Company in Mumbai?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A reliable Ecommerce Website Development Company in Mumbai should provide custom website design, secure payment integration, responsive development, SEO-friendly architecture, and reliable technical support. Nakshatra Namaha Creations offers these services through its in-house development team, with a branch office in Thane West.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer Shopify and WooCommerce development in Mumbai?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We provide Shopify and WooCommerce website development services, including store setup, custom themes, product management, payment integration, plugin customisation, and ecommerce website maintenance.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does ecommerce website development cost in Mumbai?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ecommerce website development costs depend on the platform, number of products, website design, payment gateway integration, inventory management, and custom features. We provide project-specific quotations based on your business requirements.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you develop D2C websites and B2B ecommerce platforms in Mumbai?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We build custom D2C ecommerce websites for consumer brands and B2B ecommerce platforms for manufacturers, wholesalers, and distributors. Our solutions can include bulk ordering, trade pricing, customer accounts, and secure payments.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you provide ecommerce mobile app development for Mumbai businesses?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We develop custom ecommerce mobile applications for Android and iOS using React Native. Our ecommerce apps can include product catalogues, order tracking, push notifications, shopping carts, and payment gateway integration.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can you build a multi-vendor ecommerce marketplace in Mumbai?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We provide multi-vendor ecommerce marketplace development with seller dashboards, vendor registration, product management, commission tracking, order processing, and payment integration.',
      },
    },
    {
      '@type': 'Question',
      name: 'Will my ecommerce website be mobile-friendly and SEO-optimised?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Our ecommerce website development services include mobile-responsive layouts, SEO-friendly URLs, optimised product pages, meta tags, relevant structured data, and fast-loading website architecture.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you provide ecommerce website maintenance and technical support?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We offer ecommerce website maintenance, security updates, performance optimisation, bug fixes, and technical support based on the selected service agreement. Our team helps businesses maintain reliable online shopping platforms.',
      },
    },
  ],
}

const data = {
  badge: 'Ecommerce Development · Mumbai',
  h1: 'Ecommerce Website Development ',
  h1Accent: 'Company in Mumbai',
  lead: 'Custom Ecommerce Websites Designed to Grow Your Online Business',
  tagline:
    'Nakshatra Namaha Creations is a trusted Ecommerce Website Development Company in Mumbai, offering custom ecommerce website development services to help businesses sell online and manage orders.',
  desc:
    'As an experienced Ecommerce Website Development Company in Mumbai, we build SEO-friendly, mobile-responsive online stores using React JS, Next JS, Shopify, WooCommerce, and Magento, with secure payment gateway integration, inventory management, and fast checkout. Our scalable ecommerce solutions support D2C brands, retail stores, B2B ecommerce platforms, and multi-vendor marketplaces, backed by our in-house team and Thane West branch office.',
  stat1: '60+',
  stat1Label: 'Ecommerce Stores Delivered',
  statsHeading: 'Trusted Ecommerce Website Development Experts in Mumbai',
  trustPoints: [
    'PageSpeed 90+ Guaranteed',
    'Complete Source Code Ownership',
    'Fixed Pricing',
    'Zero Outsourcing',
  ],
  serviceName: 'ecommerce website development in Mumbai',
  h2Features: 'Complete Ecommerce Website Development Services in Mumbai',
  featuresIntro:
    'As a trusted Ecommerce Website Development Company in Mumbai, we provide end-to-end ecommerce web development services for startups, retailers, manufacturers, and enterprises. Our solutions include custom online store design, Shopify development, WooCommerce development, Magento integration, mobile commerce, and secure payment systems.',
  features: [
    {
      h3: 'Custom Ecommerce Website Design in Mumbai',
      desc: 'We create professional ecommerce website designs with mobile-responsive layouts, engaging product pages, intuitive navigation, and conversion-focused checkout experiences. Our custom ecommerce website design services help businesses build attractive online stores that reflect their brand identity.',
    },
    {
      h3: 'Online Store Development in Mumbai',
      desc: 'Our online store development services include product catalogues, shopping carts, inventory management, order processing, customer accounts, and admin dashboards. Using React JS and Next JS, we build scalable ecommerce websites designed for smooth shopping and business management.',
    },
    {
      h3: 'Shopify Website Development in Mumbai',
      desc: 'We provide Shopify ecommerce development services, including store setup, custom theme development, product management, payment gateway integration, and third-party app integrations. Our Shopify developers help businesses launch and manage professional online shopping websites.',
    },
    {
      h3: 'WooCommerce Website Development in Mumbai',
      desc: 'Our WooCommerce development services include custom WordPress ecommerce websites, theme customisation, plugin integration, payment gateway setup, and performance optimisation. We build flexible WooCommerce stores that simplify product management and online selling.',
    },
    {
      h3: 'Magento Ecommerce Development in Mumbai',
      desc: 'We deliver Magento ecommerce development services for businesses requiring advanced product management, multi-store functionality, B2B features, and ERP integration. Our Magento development solutions support large product catalogues and complex ecommerce operations.',
    },
    {
      h3: 'Ecommerce Mobile App Development in Mumbai',
      desc: 'We develop ecommerce mobile applications for Android and iOS using React Native. Our custom ecommerce app development services include product browsing, shopping carts, push notifications, order tracking, inventory synchronisation, and secure mobile payment integration.',
    },
    {
      h3: 'B2B Ecommerce Website Development in Mumbai',
      desc: 'Our B2B ecommerce development solutions help wholesalers, manufacturers, and distributors manage bulk orders, customer-specific pricing, minimum order quantities, GST invoicing, and business accounts. We develop scalable B2B ecommerce portals that streamline online purchasing.',
    },
    {
      h3: 'D2C Ecommerce Website Development in Mumbai',
      desc: 'We build custom D2C ecommerce websites for brands selling directly to customers. Our solutions include product catalogues, subscription options, loyalty programmes, discount codes, referral systems, and secure checkout to support customer engagement and repeat purchases.',
    },
    {
      h3: 'Multi-Vendor Ecommerce Marketplace Development',
      desc: 'Our multi-vendor marketplace development services help businesses manage multiple sellers through a single ecommerce platform. Features include seller registration, product management, vendor dashboards, commission tracking, order processing, and payment management.',
    },
  ],
  h2Why: 'Why Choose NNC as Your Ecommerce Website Development Company in Mumbai?',
  why: [
    {
      n: '01',
      h3: 'Mumbai Branch Office for Better Collaboration',
      body: 'With our branch office in Thane West, Mumbai, businesses can connect directly with our development team for project discussions, design reviews, and website planning. We offer personalised ecommerce website development services with clear communication throughout the project.',
    },
    {
      n: '02',
      h3: 'Expertise Across Multiple Ecommerce Platforms',
      body: 'We develop ecommerce websites using React JS, Next JS, Shopify, WooCommerce, and Magento. Whether you need a custom online store, a Shopify website, or an enterprise ecommerce platform, our developers recommend solutions based on your business goals.',
    },
    {
      n: '03',
      h3: 'Secure Payment Gateway Integration',
      body: 'Our ecommerce websites support Razorpay, UPI, net banking, cards, and eligible cash-on-delivery or EMI options. We focus on secure payment integration and convenient checkout experiences for Indian online shoppers.',
    },
    {
      n: '04',
      h3: 'High-Performance Ecommerce Website Development',
      body: 'We build fast-loading ecommerce websites with optimised product pages, responsive designs, and efficient code. Our PageSpeed 90+ contractual commitment supports performance-focused ecommerce development under agreed testing conditions.',
    },
    {
      n: '05',
      h3: 'Transparent Fixed-Price Ecommerce Development',
      body: 'Our fixed-price ecommerce website development approach includes clearly defined project requirements, agreed functionality, and transparent pricing. Businesses can plan their ecommerce development investment with confidence.',
    },
    {
      n: '06',
      h3: 'Experienced In-house Ecommerce Development Team',
      body: 'With 35+ in-house professionals and 60+ ecommerce stores delivered, we understand the development requirements of online retailers, D2C brands, and B2B businesses. As an Ecommerce Website Development Company in Mumbai, we focus on scalable functionality, responsive design, and long-term website usability.',
    },
  ],
  techStack: ['React JS', 'Next JS', 'Node JS', 'MongoDB', 'Shopify', 'WooCommerce', 'Razorpay', 'Shiprocket'],
  h2Tech: 'Modern Technology Stack for Ecommerce Website Development',
  h2Faq: 'Ecommerce Website Development in Mumbai - Frequently Asked Questions',
  faqs: [
    {
      q: 'Which is the best Ecommerce Website Development Company in Mumbai?',
      a: 'A reliable Ecommerce Website Development Company in Mumbai should provide custom website design, secure payment integration, responsive development, SEO-friendly architecture, and reliable technical support. Nakshatra Namaha Creations offers these services through its in-house development team, with a branch office in Thane West.',
    },
    {
      q: 'Do you offer Shopify and WooCommerce development in Mumbai?',
      a: 'Yes. We provide Shopify and WooCommerce website development services, including store setup, custom themes, product management, payment integration, plugin customisation, and ecommerce website maintenance.',
    },
    {
      q: 'How much does ecommerce website development cost in Mumbai?',
      a: 'Ecommerce website development costs depend on the platform, number of products, website design, payment gateway integration, inventory management, and custom features. We provide project-specific quotations based on your business requirements.',
    },
    {
      q: 'Can you develop D2C websites and B2B ecommerce platforms in Mumbai?',
      a: 'Yes. We build custom D2C ecommerce websites for consumer brands and B2B ecommerce platforms for manufacturers, wholesalers, and distributors. Our solutions can include bulk ordering, trade pricing, customer accounts, and secure payments.',
    },
    {
      q: 'Do you provide ecommerce mobile app development for Mumbai businesses?',
      a: 'Yes. We develop custom ecommerce mobile applications for Android and iOS using React Native. Our ecommerce apps can include product catalogues, order tracking, push notifications, shopping carts, and payment gateway integration.',
    },
    {
      q: 'Can you build a multi-vendor ecommerce marketplace in Mumbai?',
      a: 'Yes. We provide multi-vendor ecommerce marketplace development with seller dashboards, vendor registration, product management, commission tracking, order processing, and payment integration.',
    },
    {
      q: 'Will my ecommerce website be mobile-friendly and SEO-optimised?',
      a: 'Yes. Our ecommerce website development services include mobile-responsive layouts, SEO-friendly URLs, optimised product pages, meta tags, relevant structured data, and fast-loading website architecture.',
    },
    {
      q: 'Do you provide ecommerce website maintenance and technical support?',
      a: 'Yes. We offer ecommerce website maintenance, security updates, performance optimisation, bug fixes, and technical support based on the selected service agreement. Our team helps businesses maintain reliable online shopping platforms.',
    },
  ],
}

export default function EcommerceWebsiteDevelopmentMumbaiPage() {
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

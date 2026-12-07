import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Ecommerce App Development Company in Bangalore',
  description: 'Ecommerce App Development Company in Bangalore offering custom Android and iOS shopping apps with secure payments, order tracking and admin dashboards.',
  alternates: { canonical: `${SITE.url}/ecommerce-mobile-app-development` },
  keywords: 'Ecommerce App Development, Ecommerce Mobile App Development, Ecommerce App Development Services, Shopping App Development Services, Custom Ecommerce App Development, Online Shopping App Development, Cross-Platform Ecommerce App Development, Ecommerce Website and Mobile App Integration, B2B Ecommerce App Development, Ecommerce App Development in Bangalore',
  openGraph: {
    title: 'Ecommerce App Development Company in Bangalore',
    description: 'Ecommerce App Development Company in Bangalore offering custom Android and iOS shopping apps with secure payments, order tracking and admin dashboards.',
    url: `${SITE.url}/ecommerce-mobile-app-development`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'E-commerce Mobile App Development NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'E-commerce Mobile App Development',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'India',
  description: 'Ecommerce App Development Company in Bangalore offering custom Android and iOS shopping apps with secure payments, order tracking and admin dashboards.',
  url: `${SITE.url}/ecommerce-mobile-app-development`,
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'E-commerce Mobile Apps', item: `${SITE.url}/ecommerce-mobile-app-development` },
  ],
}

const data = {
  badge: 'E-commerce Mobile Apps',
  h1: 'Ecommerce App Development',
  h1Accent: 'Company in Bangalore',
  lead: 'Custom Ecommerce Mobile Apps for Android and iOS',
  tagline: 'Looking for a reliable Ecommerce App Development Company in Bangalore? Nakshatra Namaha Creations offers custom ecommerce app development services for D2C brands, retailers, online stores and B2B marketplaces.',
  desc: 'As an experienced Ecommerce App Development Company in Bangalore, we build Android and iOS shopping apps using React Native and Flutter. Our ecommerce mobile app development services include product catalogues, secure payment integration, shopping carts, order tracking, push notifications and admin dashboards. We deliver scalable ecommerce applications with fixed pricing, source code ownership and an experienced in-house team.',
  stat1: '35+',
  stat1Label: 'E-commerce Apps Delivered',
  serviceName: 'e-commerce mobile app development',
  h2Features: 'Ecommerce App Development Services for Online Businesses',
  featuresIntro:
    'Nakshatra Namaha Creations is an Ecommerce App Development Company in Bangalore providing custom shopping applications for online businesses. Our ecommerce app development services include product management, secure checkout, inventory synchronisation and customer engagement features.',
  features: [
    { h3: 'Product Catalogue and Variant Management', desc: 'Our shopping app development services include product catalogues, size and colour variants, advanced filters and in-app search, helping customers find products easily.' },
    { h3: 'Secure Payment Gateway Integration', desc: 'We integrate Razorpay with supported payment options, including UPI, credit/debit cards, net banking, wallets and eligible EMI services for convenient mobile checkout.' },
    { h3: 'Shopping Cart and Checkout Development', desc: 'Our online shopping app development includes persistent carts, saved addresses, guest checkout and repeat-order functionality for a smooth purchasing experience.' },
    { h3: 'Order Tracking and Push Notifications', desc: 'We build ecommerce apps with order tracking and push notifications for order confirmation, packing, shipping and delivery updates through integrated fulfilment systems.' },
    { h3: 'Wishlist and Customer Loyalty Features', desc: 'Our ecommerce app development services include wishlists, recently viewed products, referral codes and loyalty points to encourage repeat purchases and customer engagement.' },
    { h3: 'Ecommerce Website and Mobile App Integration', desc: 'We provide ecommerce website and mobile app integration with compatible Shopify, WooCommerce and existing online stores, supporting product, inventory and order synchronisation.' },
    { h3: 'Ecommerce Admin Dashboard Development', desc: 'Our custom ecommerce app development includes web-based dashboards to manage products, inventory, orders, customers and promotions from one platform.' },
    { h3: 'Coupons, Discounts and Flash Sales', desc: 'We develop shopping apps with percentage discounts, fixed-value coupons, BOGO offers and time-limited flash sales to support promotional campaigns.' },
    { h3: 'Ecommerce Analytics and Sales Reports', desc: 'Our ecommerce mobile app development services include cart abandonment, conversion funnel and customer analytics to help businesses monitor shopping behaviour and sales performance.' },
  ],
  h2Why: 'Why Choose Our Ecommerce App Development Company in Bangalore?',
  why: [
    { n: '01', h3: 'Cross-Platform Ecommerce Mobile App Development', body: 'Our cross-platform ecommerce app development uses React Native and Flutter to build Android and iOS shopping apps with a shared codebase, simplifying maintenance and updates.' },
    { n: '02', h3: 'Indian Payment Gateway Integration', body: 'We integrate Razorpay, UPI and supported Indian payment methods, including eligible EMI options and cash-on-delivery workflows based on business requirements.' },
    { n: '03', h3: 'Fixed Pricing and Project Scope', body: 'Our Ecommerce App Development Company in Bangalore provides fixed-price quotations covering agreed application features, integrations and development requirements.' },
    { n: '04', h3: 'Experienced In-House Developers', body: 'With 35+ in-house specialists, we provide ecommerce app development services using React Native, Flutter and modern backend technologies without outsourcing.' },
    { n: '05', h3: 'Regular App Builds and Testing', body: 'We provide regular APK and TestFlight builds for clients to review shopping flows, checkout functionality and user experience on compatible devices.' },
    { n: '06', h3: 'Experience Across 35+ Ecommerce Applications', body: 'Our team has delivered 35+ ecommerce apps for D2C brands, fashion businesses, grocery retailers, electronics sellers and B2B wholesale businesses.' },
  ],
  techStack: ['React Native', 'Flutter', 'Node JS', 'MongoDB', 'Razorpay', 'Firebase', 'OneSignal', 'AWS S3'],
  h2Tech: 'Ecommerce Mobile App Development Technology Stack',
  h2Faq: 'Ecommerce Mobile App Development – Frequently Asked Questions',
  faqs: [
    { q: 'What does an Ecommerce App Development Company in Bangalore do?', a: 'An Ecommerce App Development Company in Bangalore develops Android and iOS shopping apps with product catalogues, shopping carts, secure payments, order tracking and admin dashboards.' },
    { q: 'How much does ecommerce mobile app development cost in Bangalore?', a: 'The cost of ecommerce app development in Bangalore depends on design, features, integrations and backend requirements. Nakshatra Namaha Creations provides fixed-price quotations based on the project scope.' },
    { q: 'How long does it take to build an ecommerce mobile app?', a: 'Development time depends on the number of screens, product features, payment integrations and custom requirements. Our team provides a timeline after reviewing the project.' },
    { q: 'Do I need separate Android and iOS ecommerce applications?', a: 'Not necessarily. We use React Native and Flutter for cross-platform ecommerce app development, allowing Android and iOS applications to share much of their codebase.' },
    { q: 'Can you connect my ecommerce app with my existing website?', a: 'Yes. We offer ecommerce website and mobile app integration for compatible Shopify, WooCommerce and existing ecommerce platforms, including product, inventory and order synchronisation.' },
    { q: 'Which payment gateways can you integrate?', a: 'We integrate Razorpay with supported payment methods, including UPI, cards, net banking and eligible digital wallets, depending on merchant and provider requirements.' },
    { q: 'Can my ecommerce app include order tracking and notifications?', a: 'Yes. Our shopping app development services support order tracking and push notifications for purchases, shipping and delivery updates.'},
    { q: 'Will I own the source code of my ecommerce mobile app?', a: 'Yes. Nakshatra Namaha Creations provides source code ownership for custom-developed components according to the agreed project terms. Third-party services remain subject to their licences.'}
  ],
}

export default function EcommerceMobileAppPage() {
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

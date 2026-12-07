import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Ecommerce Website Development Company in Bangalore',
  description: 'NNC offers ecommerce website development in Bangalore with custom online stores, secure payment gateways, inventory management and SEO-friendly design.',
  alternates: { canonical: `${SITE.url}/ecommerce-website-development-company` },
  keywords: 'ecommerce website development company bangalore, online store development bangalore, ecommerce website design bangalore, react js ecommerce development, next js ecommerce',
  openGraph: {
    title: 'Ecommerce Website Development Company in Bangalore',
    description: 'NNC offers ecommerce website development in Bangalore with custom online stores, secure payment gateways, inventory management and SEO-friendly design.',
    url: `${SITE.url}/ecommerce-website-development-company`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'E-commerce Website Development NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'E-commerce Website Development',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'India',
  description: 'NNC offers ecommerce website development in Bangalore with custom online stores, secure payment gateways, inventory management and SEO-friendly design.',
  url: `${SITE.url}/ecommerce-website-development-company`,
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'E-commerce Website Development', item: `${SITE.url}/ecommerce-website-development-company` },
  ],
}

const data = {
  badge: 'Ecommerce Website Development',
  h1: 'Ecommerce Website Development ',
  h1Accent: 'Company in Bangalore',
  lead: 'Custom Online Stores Built to Sell and Grow Your Business',
  tagline: 'Nakshatra Namaha Creations is a trusted Ecommerce Website Development Company in Bangalore, offering custom ecommerce website development services for businesses of all sizes.',
  desc: 'As an experienced Ecommerce Website Development Company in Bangalore, we build SEO-friendly, mobile-responsive websites using React JS and Next JS, with secure payment gateway integration, inventory management, shopping carts, and fast checkout. Our custom ecommerce development solutions help D2C brands, retail businesses, and B2B ecommerce platforms grow with scalable functionality and complete source code ownership.',
  stat1: '60+',
  stat1Label: 'Ecommerce Stores Delivered',
  statsHeading: 'Trusted Ecommerce Website Development Experts in Bangalore',
  trustPoints: [
    'PageSpeed 90+ Guaranteed',
    'Complete Source Code Ownership',
    'Fixed Pricing',
    'Zero Outsourcing',
  ],
  serviceName: 'ecommerce website development',
  h2Features: 'Complete Ecommerce Website Development Services for Your Online Store',
  features: [
    { h3: 'Custom Product Catalogue & Variants', desc: 'Our ecommerce website development solutions include organised product catalogues with SKU management, product categories, size and colour variants, advanced search, and filtering options. Manage extensive product collections while providing customers with a smooth online shopping experience.' },
    { h3: 'Razorpay, Stripe & UPI Payment Gateway Integration', desc: 'We integrate secure payment gateways such as Razorpay and Stripe to support UPI payments, debit cards, credit cards, net banking, and other available payment options. Our ecommerce payment gateway integration services help businesses provide convenient and reliable checkout experiences.' },
    { h3: 'Order Management & Tracking', desc: 'Manage online orders through a centralised ecommerce admin dashboard with order processing, status updates, invoice generation, and shipment tracking. Our custom ecommerce website development solutions help businesses improve order fulfilment and customer communication.' },
    { h3: 'Inventory & Stock Management', desc: 'Simplify inventory management with real-time stock updates, product availability tracking, low-stock alerts, and automatic out-of-stock handling. Our ecommerce inventory management solutions help retailers and online businesses maintain accurate product information.' },
    { h3: 'Mobile-Friendly Ecommerce Website Design', desc: 'We create responsive ecommerce websites optimised for smartphones, tablets, and desktops. Features such as mobile-friendly navigation, streamlined checkout forms, and accessible shopping carts help customers browse products and complete purchases conveniently.' },
    { h3: 'Coupon Codes & Discount Management', desc: 'Attract customers with promotional offers, percentage discounts, fixed-price discounts, BOGO deals, and coupon codes. Our custom ecommerce website design services include flexible promotional tools to support seasonal campaigns, customer offers, and online sales.' },
    { h3: 'SEO-Friendly Ecommerce Website Development', desc: 'Our SEO-friendly ecommerce website development services include optimised product pages, search-friendly URLs, meta titles, canonical tags, and relevant product schema markup. These technical SEO features help search engines understand your online store and improve its foundation for organic visibility.' },
    { h3: 'Multi-Vendor Ecommerce Marketplace Development', desc: 'Build a scalable multi-vendor ecommerce platform with individual seller dashboards, product management, commission tracking, and payout management. Our custom marketplace development solutions support businesses planning to manage multiple vendors through one ecommerce website.' },
    { h3: 'Customer Account & Shopping Portal', desc: 'Improve customer convenience with secure account registration, order history, saved addresses, wishlists, repeat ordering, and loyalty features. Our ecommerce web development solutions help businesses deliver personalised online shopping experiences.' },
  ],
  h2Why: 'Why Choose NNC as Your Ecommerce Website Development Company in Bangalore?',
  why: [
    { n: '01', h3: 'Custom Ecommerce Development Without Templates', body: "We build custom ecommerce websites using React JS and Next JS instead of relying on ready-made Shopify or WooCommerce themes. Our tailored solutions provide flexibility, source code ownership, and control over your online store's design and functionality." },
    { n: '02', h3: 'Secure Indian Payment Gateway Integration', body: 'Our ecommerce websites support popular Indian payment methods, including UPI, Razorpay, net banking, and eligible EMI or cash-on-delivery options. We focus on secure payment integration and convenient checkout experiences for Indian customers.' },
    { n: '03', h3: 'High-Performance Ecommerce Websites', body: 'We develop fast-loading ecommerce websites with optimised product pages, responsive layouts, and efficient code. Our PageSpeed 90+ contractual commitment supports performance-focused ecommerce development, subject to agreed testing conditions.' },
    { n: '04', h3: 'Transparent Fixed-Price Ecommerce Development', body: 'Our fixed-price ecommerce website development approach provides clear project requirements, defined functionality, and transparent pricing. Businesses can plan their online store development investment with confidence.' },
    { n: '05', h3: 'Dedicated In-house Ecommerce Development Team', body: 'Our team of 35+ in-house specialists handles ecommerce website design, frontend development, backend development, testing, and deployment. With zero outsourcing, we maintain consistent communication and project quality.' },
    { n: '06', h3: 'Experience in Custom Ecommerce Website Development', body: 'With 60+ ecommerce stores delivered, we understand the requirements of D2C brands, retail businesses, B2B ecommerce platforms, and online marketplaces. As an Ecommerce Website Development Company in Bangalore, we focus on building reliable, scalable, and user-friendly online shopping experiences.' },
  ],
  techStack: ['React JS', 'Next JS', 'Node JS', 'MongoDB', 'Razorpay', 'Stripe', 'AWS S3', 'Redis'],
  h2Tech: 'Modern Technology Stack for Ecommerce Website Development',
  h2Faq: 'Frequently Asked Questions About Ecommerce Website Development',
  faqs: [
    { q: 'How much does ecommerce website development cost in Bangalore?', a: 'Ecommerce website development costs depend on design complexity, product catalogue size, payment gateway integration, inventory management, and custom features. Nakshatra Namaha Creations provides customised ecommerce website development quotations based on your business requirements.' },
    { q: 'How long does it take to develop an ecommerce website?', a: 'The development timeline depends on the number of products, website functionality, design requirements, and third-party integrations. A standard ecommerce website may take a few weeks, while custom ecommerce platforms with advanced features may require additional development time.' },
    { q: 'Which is the best Ecommerce Website Development Company in Bangalore?', a: 'A reliable Ecommerce Website Development Company in Bangalore should offer custom website design, secure payment integration, responsive development, SEO-friendly architecture, and technical support. Nakshatra Namaha Creations provides these services through its dedicated in-house ecommerce development team.' },
    { q: 'Can you migrate my existing Shopify or WooCommerce website?', a: 'Yes. We provide ecommerce website migration and redesign services for businesses looking to move from Shopify, WooCommerce, or other platforms to a custom ecommerce solution. Migration scope can include products, categories, customer data, and order records where supported.' },
    { q: 'Which payment gateway is best for ecommerce websites in India?', a: 'Razorpay is a popular option for Indian ecommerce websites because it supports UPI, cards, net banking, and other payment methods. We also offer Stripe integration for suitable business requirements, depending on payment availability and merchant eligibility.' },
    { q: 'Can an ecommerce website handle thousands of products?', a: 'Yes. Our custom ecommerce website development solutions can support extensive product catalogues, multiple categories, product variants, search filters, and inventory management. The final capacity depends on the selected infrastructure and website architecture.' },
    { q: 'Will I own the source code of my ecommerce website?', a: 'Yes. Nakshatra Namaha Creations provides source code ownership as part of the agreed custom ecommerce development deliverables. Ownership and handover conditions are defined in the project agreement.' },
    { q: 'Will my ecommerce website be mobile-friendly and SEO-optimised?', a: 'Yes. We develop responsive ecommerce websites with mobile-friendly product pages, streamlined checkout processes, SEO-friendly URLs, meta tags, and relevant structured data. These features help improve usability and create a strong technical foundation for search visibility.' },
  ],
}

export default function EcommerceWebsiteDevelopmentPage() {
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

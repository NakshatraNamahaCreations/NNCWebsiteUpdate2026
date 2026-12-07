import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'SaaS Development Company in Bangalore | NNC',
  description: 'SaaS Development Company in Bangalore offering custom SaaS platforms, multi-tenant architecture, subscription billing and secure cloud solutions.',
  alternates: { canonical: `${SITE.url}/saas-subscription-platforms/` },
  keywords: 'saas development company in bangalore, saas development, saas development services, custom saas development, saas product development, saas application development, saas platform development, multi tenant saas development, subscription management software development, saas subscription billing, b2b saas development, saas mvp development, saas software development, saas api development, saas dashboard development, saas migration services, enterprise saas development',
  openGraph: {
    title: 'SaaS Development Company in Bangalore | NNC',
    description: 'SaaS Development Company in Bangalore offering custom SaaS platforms, multi-tenant architecture, subscription billing and secure cloud solutions.',
    url: `${SITE.url}/saas-subscription-platforms/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'SaaS Development Company in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'SaaS Development Company in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'SaaS Development Company in Bangalore offering custom SaaS platforms, multi-tenant architecture, subscription billing and secure cloud solutions.',
  url: `${SITE.url}/saas-subscription-platforms/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'SaaS Development Company in Bangalore', item: `${SITE.url}/saas-subscription-platforms/` },
  ],
}

const data = {
  badge: 'SaaS Development Company in Bangalore',
  h1: 'SaaS Development ',
  h1Accent: ' Company in Bangalore',
  lead: 'Custom SaaS & Subscription Platforms for Growing Businesses',
  tagline: 'Looking for a reliable SaaS Development Company in Bangalore? Nakshatra Namaha Creations provides custom SaaS development services for startups, SMEs and enterprises looking to build scalable, subscription-based software platforms.',
  desc: 'As an experienced SaaS Development Company in Bangalore, we develop multi-tenant SaaS applications using Next JS, Node JS and cloud technologies. Our solutions include subscription billing, usage tracking, customer dashboards, role-based access, API integration and analytics. From SaaS startups to enterprise software platforms, we deliver custom solutions with fixed pricing, source code ownership and an experienced in-house development team.',
  stat1: '30+',
  stat1Label: 'SaaS Products Shipped',
  trustPoints: [
    'Custom SaaS Platform Development',
    'Complete Source Code Ownership',
    'Fixed Price',
    'Zero Outsourcing',
  ],
  serviceName: 'SaaS development',
  h2Features: 'SaaS Development Services for Modern Businesses',
  featuresIntro: 'Nakshatra Namaha Creations is a professional SaaS Development Company in Bangalore providing custom subscription platforms for startups and enterprises. Our SaaS development services include multi-tenant architecture, subscription management, billing automation, customer dashboards, API integrations and analytics.',
  features: [
    { h3: 'Multi-Tenant SaaS Development', desc: 'Our Multi Tenant SaaS Development services provide secure tenant isolation, authentication and data access controls. We build platforms that allow multiple customers to use one SaaS product while keeping their accounts and data appropriately separated.' },
    { h3: 'SaaS Subscription Billing Integration', desc: 'Our SaaS Subscription Billing solutions include Razorpay and Stripe integration for monthly and yearly plans, free trials, upgrades, downgrades and recurring payments. We also support GST invoicing, prorated billing and payment retry workflows based on provider capabilities.' },
    { h3: 'Usage Metering and Billing Management', desc: 'Our Subscription Management Software Development services include usage tracking, per-user pricing, API usage metering and configurable billing limits. Businesses can manage subscription plans, usage thresholds and additional charges through customised billing rules.' },
    { h3: 'User Roles and Single Sign-On', desc: 'Our Custom SaaS Development services include workspace invitations, user roles, permission management and supported single sign-on integrations. Features include owner, administrator and member access, Google Workspace authentication and optional SAML integration.' },
    { h3: 'Customer Dashboard Development', desc: 'Our SaaS Dashboard Development services provide customer portals for managing subscriptions, invoices, usage reports and team members. Customers can review account information and manage available subscription options through a user-friendly interface.' },
    { h3: 'Admin and Super-Admin Dashboard', desc: 'We develop SaaS administration dashboards for customer onboarding, subscription management, usage monitoring and trial management. Administrators can manage customers, issue eligible billing credits and review operational reports from a centralised platform.' },
    { h3: 'SaaS API Development and Webhooks', desc: 'Our SaaS API Development services include REST APIs, GraphQL integrations and signed webhooks for connecting third-party applications. These integrations allow SaaS products to exchange data with compatible business systems and external platforms.' },
    { h3: 'SaaS Analytics and Reporting', desc: 'Our SaaS Application Development services include dashboards for customer activation, engagement, retention and cohort analysis. These reports help businesses understand product usage, subscription performance and customer behaviour.' },
    { h3: 'Audit Logs and Data Security', desc: 'Our SaaS development services include activity logs, role-based permissions and security controls. Audit logs record important user actions and system events to support monitoring, accountability and enterprise security reviews.' },
  ],
  h2Why: 'Why Choose Our SaaS Development Company in Bangalore?',
  whyIntro: 'As an experienced SaaS Development Company in Bangalore, Nakshatra Namaha Creations offers custom SaaS product development with transparent pricing, scalable architecture and in-house expertise.',
  why: [
    { n: '01', h3: 'SaaS Architecture Built for Your Business', body: 'Our SaaS Development Company in Bangalore builds multi-tenant platforms with authentication, billing and usage management planned from the beginning. We create flexible software architecture to support future functionality and business growth.' },
    { n: '02', h3: 'Indian Subscription Billing Integration', body: 'Our SaaS Platform Development services include Razorpay subscriptions, GST invoicing and supported payment workflows. We also integrate Stripe for eligible international payment requirements, depending on the business model and provider availability.' },
    { n: '03', h3: 'Fixed Pricing and Defined Project Scope', body: 'Our SaaS Development Company in Bangalore provides fixed-price quotations based on agreed features, billing requirements and integrations. Clients receive a clear project scope and proposed development timeline before work begins.' },
    { n: '04', h3: 'Experienced In-House SaaS Developers', body: 'With 35+ in-house specialists, we provide SaaS Software Development using Next JS, Node JS, PostgreSQL and cloud technologies. Our team handles design, development, testing and deployment without outsourcing.' },
    { n: '05', h3: 'Scalable Cloud-Based SaaS Solutions', body: 'Our Enterprise SaaS Development services use cloud infrastructure, database optimisation and caching technologies to support growing application demands. We design systems around expected user activity, workload requirements and scalability needs.' },
    { n: '06', h3: 'Experience Across 30+ SaaS Products', body: 'Our team has shipped 30+ SaaS products for B2B workflows, clinics, fitness businesses, marketing operations and internal business platforms. We also provide B2B SaaS Development and SaaS MVP Development for businesses launching subscription-based products.' },
  ],
  techStack: ['Next JS', 'Node JS', 'PostgreSQL', 'Redis', 'Razorpay', 'Stripe', 'AWS', 'Docker'],
  h2Tech: 'SaaS Development Technology Stack',
  techIntro: 'Our SaaS Development Company in Bangalore uses modern technologies to build secure, scalable and maintainable subscription platforms.',
  h2Faq: 'SaaS Development - Frequently Asked Questions',
  faqs: [
    { q: 'What does a SaaS Development Company in Bangalore do?', a: 'A SaaS Development Company in Bangalore develops cloud-based software platforms that businesses can offer through subscription plans. Services include multi-tenant architecture, billing integration, customer dashboards, user management, APIs and analytics.' },
    { q: 'How much does SaaS platform development cost in Bangalore?', a: 'SaaS development costs depend on application features, multi-tenant architecture, billing requirements, integrations and platform complexity. Nakshatra Namaha Creations provides fixed-price quotations based on the agreed project scope.' },
    { q: 'How long does it take to build a SaaS product?', a: 'Development timelines depend on the number of modules, user roles, subscription features, integrations and testing requirements. Our team provides a proposed timeline after reviewing your SaaS product requirements.' },
    { q: 'Can you integrate Razorpay subscriptions and GST invoicing?', a: 'Yes. Our SaaS development services include Razorpay subscription integration, recurring payments and GST invoice generation. Available billing features depend on payment provider capabilities and applicable tax requirements.' },
    { q: 'Can you migrate my existing software to a SaaS platform?', a: 'Yes. Our SaaS Migration Services support converting compatible existing software into subscription-based platforms. Migration can include data assessment, architecture planning, subscription integration and user management based on the existing system.' },
    { q: 'Can you build a multi-tenant SaaS application?', a: 'Yes. Our SaaS Product Development services include multi-tenant architecture with tenant-specific data access, user authentication and subscription management. The architecture is designed according to customer isolation, security and scalability requirements.' },
    { q: 'Do you provide SaaS hosting and maintenance?', a: 'Yes. Our SaaS development services include cloud deployment and infrastructure configuration using AWS and Docker. Ongoing hosting, monitoring, maintenance and cloud charges depend on the agreed service requirements.' },
    { q: 'Will I own the source code of my SaaS application?', a: 'Yes. Nakshatra Namaha Creations provides source code ownership for custom-developed SaaS components according to the agreed project terms. Third-party integrations, licensed software and cloud services remain subject to their respective provider agreements.' },
  ],
}

export default function SaasSubscriptionPlatformsPage() {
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

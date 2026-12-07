import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'API Integration Services in Bangalore | NNC',
  description: 'API Integration Services in Bangalore for payment gateways, CRM, ERP, WhatsApp and shipping. Secure REST APIs, webhooks and custom integrations.',
  alternates: { canonical: `${SITE.url}/api-integrations/` },
  keywords: 'api integration services in bangalore, api integration, api integration services, api development services, third party api integration, rest api integration, graphql api integration, payment gateway integration, crm api integration, erp api integration, shipping api integration, whatsapp api integration, gst api integration, webhook integration, oauth api integration, api testing and monitoring, custom api development, api integration company in bangalore',
  openGraph: {
    title: 'API Integration Services in Bangalore | NNC',
    description: 'API Integration Services in Bangalore for payment gateways, CRM, ERP, WhatsApp and shipping. Secure REST APIs, webhooks and custom integrations.',
    url: `${SITE.url}/api-integrations/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'API Integration Services in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'API Integration Services in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'API Integration Services in Bangalore for payment gateways, CRM, ERP, WhatsApp and shipping. Secure REST APIs, webhooks and custom integrations.',
  url: `${SITE.url}/api-integrations/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'API Integration Services in Bangalore', item: `${SITE.url}/api-integrations/` },
  ],
}

const data = {
  badge: 'API Integration Services in Bangalore',
  h1: 'API Integration Services ',
  h1Accent: ' in Bangalore',
  lead: 'Custom API Integrations for Seamless Business Operations',
  tagline: 'Looking for reliable API Integration Services in Bangalore? Nakshatra Namaha Creations provides custom API development and integration services for startups, SMEs and enterprises looking to connect websites, applications and business software.',
  desc: 'Our API Integration Services in Bangalore include payment gateway integration, CRM and ERP connectivity, shipping APIs, WhatsApp integration, REST APIs, GraphQL and webhooks. We develop secure, scalable integrations with error handling, automated retries, monitoring and documentation, backed by fixed pricing, source code ownership and an experienced in-house team.',
  stat1: '200+',
  stat1Label: 'Integrations Shipped',
  trustPoints: [
    'Custom API Development & Integration',
    'Complete Source Code Ownership',
    'Fixed Price',
    'Zero Outsourcing',
  ],
  serviceName: 'API integration',
  h2Features: 'API Integration Services for Business Applications',
  featuresIntro: 'Nakshatra Namaha Creations provides professional API Integration Services in Bangalore to connect business applications, automate data exchange and simplify operations. Our API Development Services include REST API Integration, GraphQL API Integration, third-party integrations, authentication and webhook automation.',
  features: [
    { h3: 'Payment Gateway API Integration', desc: 'Our Payment Gateway Integration services connect websites and applications with Razorpay, Stripe, PayU, CCAvenue and Cashfree. We support one-time payments, subscriptions, refunds and settlement-related workflows based on payment provider capabilities.' },
    { h3: 'CRM and Marketing API Integration', desc: 'Our CRM API Integration services connect compatible Zoho, HubSpot, Salesforce, Freshworks and Mailchimp platforms. Features include lead synchronisation, contact management, duplicate detection and automated marketing triggers.' },
    { h3: 'ERP and Accounting API Integration', desc: 'Our ERP API Integration services connect business applications with Tally, Zoho Books, SAP Business One and QuickBooks. We develop invoice synchronisation, inventory updates, ledger imports and automated data exchange using supported integration methods.' },
    { h3: 'Shipping and Logistics API Integration', desc: 'Our Shipping API Integration services connect ecommerce platforms with Shiprocket, Delhivery, Blue Dart and iThink Logistics. Features include shipping label generation, order tracking, delivery updates and status webhook integration.' },
    { h3: 'WhatsApp and Communication API Integration', desc: 'Our WhatsApp API Integration services connect applications with WhatsApp Business API, Twilio, MSG91 and Exotel. We support OTP verification, transactional messages, customer notifications and approved campaign communication based on provider requirements.' },
    { h3: 'GST and Government API Integration', desc: 'Our GST API Integration services support GSTIN validation, e-invoicing, invoice reference number (IRN) generation, e-way bills and GST data exports. These integrations depend on authorised API access, applicable regulations and government system availability.' },
    { h3: 'Webhook Integration and Automation', desc: 'Our Webhook Integration services include secure webhook receivers, event dispatchers, retry mechanisms and duplicate-event handling. We implement signed webhooks and dead-letter queues to improve the reliability of event-driven application workflows.' },
    { h3: 'OAuth and Authentication Integration', desc: 'Our OAuth API Integration services support Google, Microsoft, Apple and compatible OAuth 2.0 authentication flows. Features include secure token storage, token refresh handling and multi-tenant authentication requirements.' },
    { h3: 'API Testing, Logging and Monitoring', desc: 'Our API Testing and Monitoring services include structured logs, error alerts, automated retries and integration health monitoring. We develop dashboards to track failed requests, review errors and replay eligible failed events.' },
  ],
  h2Why: 'Why Choose Our API Integration Services in Bangalore?',
  whyIntro: 'Nakshatra Namaha Creations delivers custom integrations with reliable architecture, transparent pricing and in-house development expertise.',
  why: [
    { n: '01', h3: 'Tested and Reliable API Integrations', body: 'Our API Integration Services in Bangalore include unit testing, integration testing and contract testing based on project requirements. We validate supported API functionality and error handling to identify issues before deployment.' },
    { n: '02', h3: 'Error Handling and Automatic Retry Mechanisms', body: 'Our Third Party API Integration solutions include retries, duplicate prevention, idempotency handling and dead-letter queues. These features help minimise data loss and manage temporary third-party service failures.' },
    { n: '03', h3: 'API Monitoring and Error Alerts', body: 'We configure monitoring, logging and failure alerts using compatible tools such as Sentry and Datadog. This helps businesses detect integration issues and respond to service interruptions more efficiently.' },
    { n: '04', h3: 'API Documentation and Technical Handover', body: 'Our Custom API Development services include documentation covering endpoints, authentication, request payloads, responses and error handling. We provide technical handover information to support future maintenance and updates.' },
    { n: '05', h3: 'Experienced In-House API Developers', body: 'Our API Integration Services in Bangalore are delivered by an in-house team of developers, UI designers and QA specialists. With 35+ specialists, we manage API development, testing and deployment without outsourcing.' },
    { n: '06', h3: 'Experience Across 200+ API Integrations', body: 'Our team has shipped 200+ integrations across payment gateways, CRM, ERP, shipping, communication and GST-related systems. As an API Integration Company in Bangalore, we develop solutions that connect existing software and simplify business processes.' },
  ],
  techStack: ['Node JS', 'Next JS', 'PostgreSQL', 'MongoDB', 'Redis', 'BullMQ', 'Sentry', 'AWS'],
  h2Tech: 'API Integration Technology Stack',
  techIntro: 'Our API Integration Services in Bangalore use modern backend technologies and monitoring tools to develop secure, maintainable and scalable integrations.',
  h2Faq: 'API Integration Services - Frequently Asked Questions',
  faqs: [
    { q: 'What are API Integration Services in Bangalore?', a: 'API Integration Services in Bangalore help businesses connect websites, mobile applications and third-party software through APIs. These integrations support automated data exchange between payment gateways, CRM systems, ERP platforms and other business tools.' },
    { q: 'How much does API integration cost in Bangalore?', a: 'API integration costs depend on the number of systems, authentication methods, data complexity, integrations and testing requirements. Nakshatra Namaha Creations provides fixed-price quotations based on the agreed project scope.' },
    { q: 'How long does API integration development take?', a: 'Development timelines depend on API complexity, documentation, authentication requirements and testing. Our team provides an estimated timeline after reviewing the systems and integration requirements.' },
    { q: 'Can you integrate legacy software that does not have an API?', a: "Yes, where technically feasible. Our API Integration Services can include alternative integration methods such as supported database connections or file-based data exchange. The approach depends on the legacy system's architecture, security permissions and available access." },
    { q: 'What happens if a third-party API fails?', a: 'We implement error logging, automated retries and failure alerts to manage supported integration errors. Temporary failures can be retried according to configured rules, while unresolved events can be reviewed through monitoring tools.' },
    { q: 'Do you provide ongoing API maintenance and monitoring?', a: 'Yes. Our API development services can include monitoring, troubleshooting, integration updates and maintenance based on agreed support requirements. Changes to third-party APIs may require additional development or configuration.' },
    { q: 'Can you integrate multiple APIs into one application?', a: 'Yes. Our API Integration Services in Bangalore support connecting multiple compatible systems through REST APIs, GraphQL and webhooks. Businesses can integrate payments, customer information, inventory, shipping and communication workflows into a centralised application.' },
    { q: 'Will I own the source code of my API integrations?', a: 'Yes. Nakshatra Namaha Creations provides source code ownership for custom-developed integration components according to the agreed project terms. Third-party APIs, software licences and cloud services remain subject to their respective provider agreements.' },
  ],
}

export default function APIIntegrationsPage() {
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

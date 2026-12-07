import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Custom CRM Development Company in Bangalore',
  description: 'Custom CRM Development Company in Bangalore offering tailored CRM software, lead management, sales automation, WhatsApp integration and fixed pricing.',
  alternates: { canonical: `${SITE.url}/custom-crm-systems/` },
  keywords: 'custom crm development company in bangalore, custom crm development, custom crm development services, crm software development, custom crm software, crm development company, crm development services in bangalore, lead management software, sales pipeline management software, customer relationship management software, crm integration services, crm software development company in bangalore, crm mobile app development, crm dashboard development, crm migration services, enterprise crm development',
  openGraph: {
    title: 'Custom CRM Development Company in Bangalore',
    description: 'Custom CRM Development Company in Bangalore offering tailored CRM software, lead management, sales automation, WhatsApp integration and fixed pricing.',
    url: `${SITE.url}/custom-crm-systems/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Custom CRM Development Company in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Custom CRM Development Company in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Custom CRM Development Company in Bangalore offering tailored CRM software, lead management, sales automation, WhatsApp integration and fixed pricing.',
  url: `${SITE.url}/custom-crm-systems/`,
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Custom CRM Development Company in Bangalore', item: `${SITE.url}/custom-crm-systems/` },
  ],
}

const data = {
  badge: 'Custom CRM Development Company in Bangalore',
  h1: 'Custom CRM Development ',
  h1Accent: ' Company in Bangalore',
  lead: 'Custom CRM Systems Built Around Your Business Workflow',
  tagline: 'Looking for a reliable Custom CRM Development Company in Bangalore? Nakshatra Namaha Creations provides custom CRM development services for startups, SMEs and enterprises looking to manage leads, sales, customers and business operations efficiently.',
  desc: 'As an experienced Custom CRM Development Company in Bangalore, we build tailored CRM software with lead management, sales pipelines, customer tracking, task automation, reporting dashboards and third-party integrations. Our custom CRM software solutions are designed around your business processes, with fixed pricing, complete source code ownership and an experienced in-house development team.',
  stat1: '70+',
  stat1Label: 'CRM Systems Deployed',
  trustPoints: [
    'Custom CRM Software Development',
    'Complete Source Code Ownership',
    'Fixed Price',
    'Zero Outsourcing',
  ],
  serviceName: 'custom CRM development',
  h2Features: 'Custom CRM Development Services for Your Business',
  featuresIntro: 'Nakshatra Namaha Creations is a professional Custom CRM Development Company in Bangalore offering tailored customer relationship management software for sales, service and operations teams. Our custom CRM development services include lead management, pipeline tracking, workflow automation, customer records, integrations and reporting dashboards.',
  features: [
    { h3: 'Lead Capture and Qualification Management', desc: 'Our Lead Management Software captures enquiries from websites, WhatsApp, email, calls and advertising campaigns. Features include lead assignment, duplicate detection, qualification stages and automated follow-ups to help sales teams manage potential customers.' },
    { h3: 'Custom Sales Pipeline Management', desc: 'Our Sales Pipeline Management Software provides customised deal stages, lead tracking, sales probabilities and pipeline views. Businesses can monitor opportunities and manage sales processes based on their workflows.' },
    { h3: 'Customer and Contact Management', desc: 'Our Customer Relationship Management Software centralises customer details, communication history, meetings, quotations, invoices and support tickets. Sales and service teams can access relevant customer information through a unified dashboard.' },
    { h3: 'Activity and Task Management', desc: 'We develop custom CRM systems with task assignments, meeting schedules, follow-up reminders and overdue notifications. Managers can monitor employee activities and track pending tasks through daily reporting dashboards.' },
    { h3: 'Quotation, Proposal and Invoice Management', desc: 'Our Custom CRM Development Services include quotation generation, branded proposals, invoice management and supported e-signature integrations. Businesses can manage sales documents and connect approved deals with invoicing workflows.' },
    { h3: 'WhatsApp, Email and Call Integration', desc: 'Our CRM Integration Services support WhatsApp Business API, email synchronisation and compatible cloud telephony systems. These integrations help businesses manage customer communication, call records and follow-ups from one platform.' },
    { h3: 'Role-Based Access and User Management', desc: 'We develop CRM software with user roles, access permissions and team hierarchies for sales representatives, managers and administrators. Businesses can control record visibility and manage employee access according to operational requirements.' },
    { h3: 'CRM Dashboard Development and Reporting', desc: 'Our CRM Dashboard Development services include sales reports, conversion tracking, pipeline forecasts and employee performance dashboards. Custom reports and Excel exports help businesses review sales activities and monitor performance.' },
    { h3: 'CRM Mobile App Development', desc: 'Our CRM Mobile App Development services provide Android and iOS applications for field sales and service teams. Features include offline lead capture, meeting notes, customer updates and quotation management, with synchronisation when connectivity is available.' },
  ],
  h2Why: 'Why Choose Our Custom CRM Development Company in Bangalore?',
  whyIntro: 'As an experienced Custom CRM Development Company in Bangalore, Nakshatra Namaha Creations provides CRM software development with customised workflows, transparent pricing and in-house expertise.',
  why: [
    { n: '01', h3: 'CRM Software Built for Your Workflow', body: 'Our Custom CRM Development Company in Bangalore builds software around your existing sales and operational processes. We customise lead stages, approval workflows, customer fields and reporting features instead of relying on generic CRM templates.' },
    { n: '02', h3: 'Source Code Ownership Without Per-User Licensing', body: 'Our custom CRM development solutions provide complete source code ownership according to the agreed project terms. Businesses can add users without proprietary per-seat CRM licensing charges, although hosting, maintenance and third-party services may have ongoing costs.' },
    { n: '03', h3: 'Third-Party CRM Integration Services', body: 'We integrate custom CRM systems with compatible business tools such as Tally, Zoho Books, WhatsApp Business, Razorpay, Shiprocket and cloud telephony platforms. These integrations help businesses connect sales, payments and customer communication workflows.' },
    { n: '04', h3: 'Fixed Pricing and Defined Project Scope', body: 'Our Custom CRM Development Company in Bangalore provides fixed-price quotations based on agreed modules, features and integrations. Clients receive a clear project scope and proposed timeline before development begins.' },
    { n: '05', h3: 'Experienced In-House CRM Developers', body: 'With 35+ in-house specialists, we provide CRM Development Services in Bangalore using modern frontend, backend and database technologies. Our team handles CRM design, development, testing and deployment without outsourcing.' },
    { n: '06', h3: 'Experience Across 70+ CRM Systems', body: 'Our team has deployed 70+ CRM systems for enterprise sales, service businesses, dealership networks, education, healthcare and B2B distribution. We provide Enterprise CRM Development solutions designed to support complex business workflows and customer management requirements.' },
  ],
  techStack: ['Next JS', 'Node JS', 'PostgreSQL', 'MongoDB', 'Redis', 'WhatsApp Business API', 'Razorpay', 'AWS'],
  h2Tech: 'Custom CRM Development Technology Stack',
  techIntro: 'Our Custom CRM Development Company in Bangalore uses modern technologies to build scalable, secure and maintainable customer management systems.',
  h2Faq: 'Custom CRM Development - Frequently Asked Questions',
  faqs: [
    { q: 'What does a Custom CRM Development Company in Bangalore do?', a: 'A Custom CRM Development Company in Bangalore develops tailored CRM software to manage leads, customers, sales pipelines, tasks and reporting. The software is designed around specific business workflows rather than standard CRM templates.' },
    { q: 'How much does custom CRM development cost in Bangalore?', a: 'Custom CRM development costs depend on modules, user roles, workflow complexity, integrations and reporting requirements. Nakshatra Namaha Creations provides fixed-price quotations based on the agreed project scope.' },
    { q: 'How long does it take to build a custom CRM system?', a: 'Development timelines depend on CRM features, user permissions, automation requirements, integrations and testing. Our team provides a project timeline after reviewing your business requirements.' },
    { q: 'Why choose custom CRM software instead of Salesforce, Zoho or HubSpot?', a: 'Custom CRM software allows businesses to build workflows, fields and reporting features around their requirements. Unlike subscription-based CRM platforms, a custom-built system can avoid recurring per-user software licensing, although infrastructure and maintenance costs may still apply.' },
    { q: 'Can you integrate WhatsApp and email with my CRM?', a: 'Yes. Our CRM software development services support WhatsApp Business API, email integration and compatible cloud telephony systems. These integrations help businesses manage customer messages, lead enquiries and follow-up activities.' },
    { q: 'Can you migrate data from my existing CRM software?', a: 'Yes. Our CRM Migration Services can support transferring compatible customer records, lead information and sales data from existing CRM platforms. Migration depends on data availability, export options and integration requirements.' },
    { q: 'Can you develop a CRM for multiple teams and business locations?', a: 'Yes. Our CRM Software Development Company in Bangalore builds systems with role-based access, team hierarchies, custom workflows and reporting dashboards. These features support sales and service teams working across multiple departments or locations.' },
    { q: 'Will I own the source code of my custom CRM system?', a: 'Yes. Nakshatra Namaha Creations provides source code ownership for custom-developed CRM components according to agreed project terms. Third-party integrations, software licences and cloud services remain subject to their respective provider agreements.' },
  ],
}

export default function CustomCRMSystemsPage() {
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

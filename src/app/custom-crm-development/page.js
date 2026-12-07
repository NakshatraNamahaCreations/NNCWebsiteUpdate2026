import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Custom CRM Development Company | NNC Digital',
  description: 'NNC Digital builds custom CRM software, SaaS platforms and business dashboards with React JS, Node JS, API integrations and zero outsourcing.',
  alternates: { canonical: `${SITE.url}/custom-crm-development` },
  keywords: 'custom crm development, custom crm software development, custom crm solutions, crm development company, crm software development, crm development services, custom crm systems, business software development, saas development, crm dashboard development, lead management software, sales pipeline management, crm integration services, crm automation software, industry-specific crm, crm data migration',
  openGraph: {
    title: 'Custom CRM Development Company | NNC Digital',
    description: 'NNC Digital builds custom CRM software, SaaS platforms and business dashboards with React JS, Node JS, API integrations and zero outsourcing.',
    url: `${SITE.url}/custom-crm-development`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Custom CRM Development NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Custom CRM Development',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'India',
  description: 'NNC Digital builds custom CRM software, SaaS platforms and business dashboards with React JS, Node JS, API integrations and zero outsourcing.',
  url: `${SITE.url}/custom-crm-development`,
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Custom CRM Development', item: `${SITE.url}/custom-crm-development` },
  ],
}

const data = {
  badge: 'Custom CRM Development',
  h1: 'Custom CRM Development',
  h1Accent: 'Purpose-Built Software for Your Business',
  lead: 'Custom CRM Systems, SaaS Platforms & Business Dashboards',
  tagline: 'Looking for reliable Custom CRM Development services for your business? NNC Digital builds custom CRM software, SaaS platforms and admin dashboards using React JS and Node JS.',
  desc: 'Our custom CRM software development solutions are designed around your business workflows, helping replace manual processes with customised digital systems. From lead management and sales pipeline automation to payment integrations and analytics dashboards, every project is developed in-house with fixed pricing, complete source code ownership and zero outsourcing.',
  stat1: '80+',
  stat1Label: 'CRM & Software Projects',
  trustPoints: [
    'PageSpeed 90+ Guaranteed',
    '100% Source Code Ownership',
    'Fixed Price',
    'Zero Outsourcing',
  ],
  serviceName: 'custom CRM development',
  h2Features: 'What We Build for You',
  featuresIntro: 'Our CRM development services cover business process automation, custom dashboards and system integrations. Every project is handled by permanent in-house specialists.',
  features: [
    { h3: 'Custom CRM for Any Sector', desc: 'We develop industry-specific CRM software, including sales CRMs, real estate platforms, healthcare management systems, logistics trackers and education portals.' },
    { h3: 'Lead Management & Sales Pipeline', desc: 'Capture leads from websites, inbound calls and advertising campaigns. Manage custom sales pipeline stages with automated alerts and follow-up reminders.' },
    { h3: 'Admin Dashboard & Analytics', desc: 'Get role-based dashboards for managers, executives and field staff, with real-time data, visual KPI reports and data exports.' },
    { h3: 'WhatsApp & SMS Automation', desc: 'Automate WhatsApp messages, booking confirmations, payment reminders and customer follow-ups through customised CRM workflows.' },
    { h3: 'Razorpay Payment Integration', desc: 'Integrate subscription billing, invoice generation, payment links and EMI collections with real-time payment status updates.' },
    { h3: 'Role-Based Access Control', desc: 'Manage permissions for administrators, managers, sales agents and field staff, ensuring every user accesses only the information they need.' },
    { h3: 'API Integrations with Existing Tools', desc: 'Connect your CRM with Tally, Zoho, Google Workspace, Slack, third-party logistics platforms and existing legacy systems through API integrations.' },
    { h3: 'Mobile-Responsive CRM Interface', desc: 'Allow field teams to update lead statuses, log calls and capture signatures directly from their phones without requiring a desktop.' },
    { h3: 'Data Migration from Existing Systems', desc: 'Move existing business data from spreadsheets, Zoho, Salesforce and legacy databases into your new custom CRM system.' },
  ],
  h2Why: 'Why Build a Custom CRM Instead of Buying One?',
  whyIntro: 'NNC Digital develops customised CRM software that matches your business processes, reduces manual work and gives you complete ownership of your software.',
  why: [
    { n: '01', h3: 'Fits Your Workflow Exactly - No Workarounds', body: 'Unlike ready-made CRM platforms, custom CRM software is developed around your business processes. Get the features, modules and workflows your team actually needs.' },
    { n: '02', h3: 'No Monthly SaaS Licences - You Own It', body: 'Avoid recurring Salesforce or Zoho licence fees. Your custom CRM involves a one-time development cost, with permanent ownership of the software.' },
    { n: '03', h3: 'Fixed Price Before Development Starts', body: 'Every CRM project begins with a discovery session and a fixed-price proposal. Get clear project scope and pricing without unexpected billing.' },
    { n: '04', h3: 'Source Code, Database & APIs 100% Yours', body: 'Receive complete source code, database and API ownership at delivery. Your team or any future developer can maintain and extend the software without vendor lock-in.' },
    { n: '05', h3: 'In-house React JS, Node JS & MongoDB Team', body: 'Our full-stack developers handle frontend dashboards, backend APIs and database development under one roof. No outsourced development.' },
    { n: '06', h3: '80+ Custom Software Projects Delivered', body: 'Our experience includes real estate CRMs, hospital management systems, logistics platforms, education portals and subscription-based software across 10+ industries.' },
  ],
  techStack: ['React JS', 'Node JS', 'Express JS', 'MongoDB', 'PostgreSQL', 'AWS', 'Razorpay API', 'WhatsApp API', 'Redis', 'REST APIs'],
  h2Tech: 'CRM Development Technology Stack',
  techIntro: 'We use industry-standard technologies to develop scalable CRM systems, business dashboards and custom software applications.',
  h2Faq: 'Custom CRM Development Frequently Asked Questions',
  faqs: [
    { q: 'How much does custom CRM development cost?', a: 'The cost depends on your business requirements, workflows, features, integrations and dashboard functionality. NNC provides a fixed-price proposal after understanding your project scope.' },
    { q: 'How long does it take to build a custom CRM?', a: 'The development timeline depends on the complexity of your CRM, required modules, integrations and workflows. NNC defines the project scope and timeline before development begins.' },
    { q: 'Is a custom CRM better than Salesforce or Zoho?', a: 'A custom CRM is suitable for businesses that need software designed around specific workflows. It avoids unused modules and recurring SaaS licence fees while providing complete source code ownership.' },
    { q: 'Can you integrate our existing tools with the new CRM?', a: 'Yes. NNC provides API integrations with Tally, Zoho, Google Workspace, Slack, third-party logistics platforms and existing legacy systems.' },
    { q: 'Can we add features to the CRM after delivery?', a: 'Yes. Since you receive complete source code ownership, your team or future developers can maintain and extend the CRM with additional features.' },
    { q: 'Will the CRM work on mobile for field teams?', a: 'Yes. Our mobile-responsive CRM interfaces allow field agents to update lead statuses, log calls and capture signatures directly from their phones.' },
    { q: 'Can you migrate our existing CRM data into a custom CRM?', a: 'Yes. NNC can migrate existing business data from spreadsheets, Zoho, Salesforce and legacy databases into your new custom CRM system.' },
    { q: 'What technologies do you use for custom CRM development?', a: 'NNC uses React JS, Node JS, Express JS, MongoDB, PostgreSQL, AWS and Redis, along with Razorpay API, WhatsApp API and REST APIs for integrations.' },
  ],
}

export default function CustomCrmDevelopmentPage() {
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

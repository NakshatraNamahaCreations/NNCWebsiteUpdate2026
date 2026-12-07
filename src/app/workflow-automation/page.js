import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Workflow Automation Company in Bangalore | NNC',
  description: 'Workflow Automation Company in Bangalore offering custom workflows, approval automation, CRM integration and business process automation. Get a quote.',
  alternates: { canonical: `${SITE.url}/workflow-automation/` },
  keywords: 'workflow automation company in bangalore, workflow automation, workflow automation services, custom workflow automation, business process automation, workflow automation development, workflow management software, approval workflow automation, business workflow automation, process automation services, workflow automation software, document workflow automation, hr workflow automation, sales workflow automation, crm workflow automation, workflow integration services, enterprise workflow automation',
  openGraph: {
    title: 'Workflow Automation Company in Bangalore | NNC',
    description: 'Workflow Automation Company in Bangalore offering custom workflows, approval automation, CRM integration and business process automation. Get a quote.',
    url: `${SITE.url}/workflow-automation/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Workflow Automation Company in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Workflow Automation Company in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Workflow Automation Company in Bangalore offering custom workflows, approval automation, CRM integration and business process automation.',
  url: `${SITE.url}/workflow-automation/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Workflow Automation Company in Bangalore', item: `${SITE.url}/workflow-automation/` },
  ],
}

const data = {
  badge: 'Workflow Automation Company in Bangalore',
  h1: 'Workflow Automation ',
  h1Accent: ' Company in Bangalore',
  lead: 'Custom Workflow Automation Solutions for Smarter Business Operations',
  tagline: 'Nakshatra Namaha Creations is a reliable Workflow Automation Company in Bangalore, offering custom workflow automation services for startups, SMEs and enterprises to improve operational efficiency.',
  desc: 'We develop business process automation solutions for HR, finance, sales, procurement and operations, including approval workflows, form automation, task notifications, document generation, reporting and third-party integrations. We deliver scalable workflow management software with fixed pricing, complete source code ownership and an experienced in-house development team.',
  stat1: '60+',
  stat1Label: 'Workflows Automated',
  trustPoints: [
    'Custom Workflow Automation',
    'Complete Source Code Ownership',
    'Fixed Price',
    'Zero Outsourcing',
  ],
  serviceName: 'workflow automation',
  h2Features: 'Workflow Automation Services for Modern Businesses',
  featuresIntro: 'Nakshatra Namaha Creations is a professional Workflow Automation Company in Bangalore providing custom automation solutions for business operations. Our Workflow Automation Services include approval management, automated triggers, system integrations, document processing and reporting dashboards.',
  features: [
    { h3: 'Multi-Step Approval Workflow Automation', desc: 'Our Approval Workflow Automation services include sequential and parallel approvals, task delegation, automatic escalation and SLA alerts. Businesses can streamline approval processes for purchase orders, leave requests, discounts and other internal operations.' },
    { h3: 'Form Builder and Automated Workflow Triggers', desc: 'Our Workflow Automation Development services include drag-and-drop forms, conditional fields and automated workflow triggers. Submitted forms can automatically initiate approval requests, assign tasks and notify relevant team members.' },
    { h3: 'Email, WhatsApp and Slack Notifications', desc: 'Our Business Workflow Automation solutions include automated notifications through email, WhatsApp, Slack and in-app alerts. Businesses can configure notifications for pending approvals, completed tasks, workflow updates and important deadlines.' },
    { h3: 'CRM, ERP and Business Software Integration', desc: 'Our Workflow Integration Services connect automation platforms with compatible CRM, ERP, HRMS, accounting software and payment gateways. We use API integrations to automate data exchange and reduce repetitive manual entry.' },
    { h3: 'Document Generation and E-Signature Integration', desc: 'Our Document Workflow Automation services support automated offer letters, invoices, purchase orders and agreements. We integrate compatible e-signature platforms such as DocuSign and Digio to simplify document approval and signing workflows.' },
    { h3: 'SLA Tracking and Automated Escalation', desc: 'Our Workflow Automation Software includes SLA tracking, deadline monitoring and automatic escalation rules. Businesses can configure notifications when tasks exceed defined timelines, helping managers identify delays and pending approvals.' },
    { h3: 'Audit Trails and Workflow Reporting', desc: 'Our Business Process Automation solutions include audit logs, activity tracking and workflow reporting dashboards. Businesses can monitor completed tasks, pending approvals and process bottlenecks through centralised reports.' },
    { h3: 'Role-Based Access and Permissions', desc: 'Our Enterprise Workflow Automation services include configurable user roles, workflow permissions and access controls. Administrators can manage access to workflows, approval stages and sensitive business information based on employee responsibilities.' },
    { h3: 'Mobile Workflow Approval Applications', desc: 'We develop mobile approval applications that allow managers to review, approve or reject requests from supported mobile devices. Features include task notifications, approval history and offline request queues with synchronisation when connectivity is restored.' },
  ],
  h2Why: 'Why Choose Our Workflow Automation Company in Bangalore?',
  whyIntro: 'As an experienced Workflow Automation Company in Bangalore, Nakshatra Namaha Creations provides custom workflow automation services with transparent pricing, in-house expertise and business-focused solutions.',
  why: [
    { n: '01', h3: 'Custom Automation Built for Your Business', body: 'Our Workflow Automation Company in Bangalore develops automation systems based on your existing operational processes. We customise approval stages, user roles, workflow conditions and task assignments instead of relying on predefined templates.' },
    { n: '02', h3: 'Improve Efficiency with Business Process Automation', body: 'Our Process Automation Services help businesses reduce repetitive manual activities, improve task visibility and monitor approval turnaround times. We identify opportunities to streamline operations and measure improvements based on the agreed workflow requirements.' },
    { n: '03', h3: 'Integration with Existing Business Software', body: 'Our CRM Workflow Automation services support integration with compatible platforms such as Zoho, Tally, SAP, HubSpot and WhatsApp Business. Businesses can connect existing tools without replacing their current software infrastructure.' },
    { n: '04', h3: 'Fixed Pricing and Defined Project Scope', body: 'Our Workflow Automation Company in Bangalore provides fixed-price quotations based on agreed workflows, automation rules and integrations. Clients receive a defined project scope and proposed development timeline before work begins.' },
    { n: '05', h3: 'Experienced In-House Developers', body: 'With 35+ in-house specialists, our team manages workflow automation design, development, testing and deployment without outsourcing. We use modern frontend, backend and database technologies to build reliable business automation systems.' },
    { n: '06', h3: 'Experience Across 60+ Automated Workflows', body: 'Our team has automated 60+ business workflows, including leave approvals, vendor onboarding, invoice processing, purchase orders and quality assurance sign-offs. We also provide HR Workflow Automation and Sales Workflow Automation solutions for different business requirements.' },
  ],
  techStack: ['Next JS', 'Node JS', 'PostgreSQL', 'MongoDB', 'Redis', 'Twilio', 'WhatsApp Business API', 'AWS'],
  h2Tech: 'Workflow Automation Technology Stack',
  techIntro: 'Our Workflow Automation Company in Bangalore uses modern technologies to develop secure, scalable and maintainable business automation solutions.',
  h2Faq: 'Workflow Automation - Frequently Asked Questions',
  faqs: [
    { q: 'What does a Workflow Automation Company in Bangalore do?', a: 'A Workflow Automation Company in Bangalore develops software that automates repetitive business processes such as approvals, task assignments, notifications and document management. These solutions help businesses reduce manual work and manage workflows more efficiently.' },
    { q: 'How much does workflow automation development cost in Bangalore?', a: 'Workflow automation costs depend on the number of processes, approval stages, integrations and custom features. Nakshatra Namaha Creations provides fixed-price quotations based on the agreed project scope.' },
    { q: 'How long does it take to develop workflow automation software?', a: 'Development timelines depend on workflow complexity, automation rules, integrations and testing requirements. Our team provides a proposed timeline after reviewing your business processes and requirements.' },
    { q: 'Why choose custom workflow automation over Zoho Creator, Kissflow or Monday?', a: 'Custom workflow automation allows businesses to build approval rules, user permissions and integrations around their existing processes. It can provide greater flexibility than standard software templates, depending on business complexity and long-term requirements.' },
    { q: 'Can you integrate workflow automation with WhatsApp and CRM software?', a: 'Yes. Our workflow automation services support WhatsApp Business API and compatible CRM integrations. Businesses can automate notifications, lead assignments, task updates and follow-up activities through connected systems.' },
    { q: 'Can non-technical employees manage workflow automation?', a: 'Yes. Our custom workflow management software can include admin controls for updating supported workflow rules, notifications and approval assignments. Changes to advanced functionality or integrations may require developer assistance.' },
    { q: 'Can workflow automation support multiple departments and approval levels?', a: 'Yes. Our enterprise workflow automation solutions support multi-step approvals, team hierarchies, role-based permissions and SLA tracking. These features help HR, finance, procurement and operations teams coordinate business processes.' },
    { q: 'Will I own the source code of my workflow automation software?', a: 'Yes. Nakshatra Namaha Creations provides source code ownership for custom-developed workflow automation components according to the agreed project terms. Third-party software, APIs and cloud services remain subject to their respective provider agreements.' },
  ],
}

export default function WorkflowAutomationPage() {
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

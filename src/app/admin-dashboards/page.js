import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Admin Dashboard Development Company in Bangalore',
  description: 'Admin Dashboard Development Company in Bangalore offering custom admin panels, real-time analytics, role-based access and business dashboards. Get a quote.',
  alternates: { canonical: `${SITE.url}/admin-dashboards/` },
  keywords: 'admin dashboard development company in bangalore, admin dashboard development, admin dashboard development services, custom admin dashboard development, admin panel development, custom admin panel development, dashboard development services, business dashboard development, react js dashboard development, next js dashboard development, real time dashboard development, data analytics dashboard development, operations dashboard development, crm dashboard development, erp dashboard integration, internal tool development, admin dashboard developers in bangalore',
  openGraph: {
    title: 'Admin Dashboard Development Company in Bangalore',
    description: 'Admin Dashboard Development Company in Bangalore offering custom admin panels, real-time analytics, role-based access and business dashboards. Get a quote.',
    url: `${SITE.url}/admin-dashboards/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Admin Dashboard Development Company in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Admin Dashboard Development Company in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Admin Dashboard Development Company in Bangalore offering custom admin panels, real-time analytics, role-based access and business dashboards.',
  url: `${SITE.url}/admin-dashboards/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Admin Dashboard Development Company in Bangalore', item: `${SITE.url}/admin-dashboards/` },
  ],
}

const data = {
  badge: 'Admin Dashboard Development Company in Bangalore',
  h1: 'Admin Dashboard Development ',
  h1Accent: ' Company in Bangalore',
  lead: 'Custom Admin Panels and Business Dashboards for Smarter Operations',
  tagline: 'Looking for a reliable Admin Dashboard Development Company in Bangalore? Nakshatra Namaha Creations provides custom admin dashboard development services for startups, SMEs and enterprises looking to manage business operations efficiently.',
  desc: 'As an experienced Admin Dashboard Development Company in Bangalore, we build custom admin panels, internal tools and business dashboards using React JS and Next JS. Our solutions include real-time analytics, role-based access, data management, workflow automation, reports and third-party integrations. We deliver scalable admin dashboards with fixed pricing, complete source code ownership and an experienced in-house development team.',
  stat1: '50+',
  stat1Label: 'Dashboards Delivered',
  trustPoints: [
    'Custom Admin Panel Development',
    'Complete Source Code Ownership',
    'Fixed Price',
    'Zero Outsourcing',
  ],
  serviceName: 'admin dashboard development',
  h2Features: 'Admin Dashboard Development Services for Businesses',
  featuresIntro: 'Nakshatra Namaha Creations is a professional Admin Dashboard Development Company in Bangalore providing customised dashboards for sales, finance, operations and management teams. Our Admin Dashboard Development Services include data visualisation, user permissions, reporting, workflow management and API integrations.',
  features: [
    { h3: 'Role-Based Access and Permissions', desc: 'Our Custom Admin Panel Development services include owner, admin, manager and read-only access with configurable permissions. Businesses can control access to modules, records and fields based on user roles and responsibilities.' },
    { h3: 'Advanced Data Tables and Management', desc: 'Our Admin Panel Development services include searchable, sortable and filterable data tables with pagination, inline editing and bulk actions. These features help businesses manage large datasets and daily operational records efficiently.' },
    { h3: 'Real-Time Charts and KPI Dashboards', desc: 'Our Real Time Dashboard Development services provide live charts and KPI tracking for sales, revenue, inventory and support activities. We use WebSockets and compatible integrations to display updated business information in one dashboard.' },
    { h3: 'CSV and Excel Data Export', desc: 'Our Data Analytics Dashboard Development solutions support CSV and Excel exports for business reports and filtered records. Users can download relevant data for analysis, reporting and record management.' },
    { h3: 'Audit Logs and Activity Tracking', desc: 'Our Custom Admin Dashboard Development includes audit logs to record user actions, changes and timestamps. These features help businesses monitor activities, review system changes and improve operational accountability.' },
    { h3: 'CRM, ERP and API Integration', desc: 'Our CRM Dashboard Development and ERP Dashboard Integration services connect dashboards with compatible CRM, ERP, payment and delivery platforms. We use REST APIs, GraphQL and webhooks to centralise information from existing business systems.' },
    { h3: 'Approval and Workflow Management', desc: 'Our Internal Tool Development services include multi-step approval workflows for refunds, discounts, leave requests and other business processes. Administrators can manage approvals, track requests and streamline internal operations.' },
    { h3: 'Scheduled Reports and Alerts', desc: 'Our Business Dashboard Development solutions include automated reports and notifications through supported email, Slack and WhatsApp integrations. Businesses can configure alerts for important updates, pending activities and reporting schedules.' },
    { h3: 'Responsive and Dark Mode Dashboards', desc: 'Our React JS Dashboard Development and Next JS Dashboard Development services provide responsive interfaces for desktop, tablet and mobile devices. We also support dark mode interfaces for comfortable dashboard usage across different working environments.' },
  ],
  h2Why: 'Why Choose Our Admin Dashboard Development Company in Bangalore?',
  whyIntro: 'As an experienced Admin Dashboard Development Company in Bangalore, Nakshatra Namaha Creations delivers customised dashboards with transparent pricing, in-house expertise and business-focused functionality.',
  why: [
    { n: '01', h3: 'Dashboards Built for Business Operations', body: 'Our Operations Dashboard Development services focus on simplifying daily workflows through intuitive interfaces, quick navigation, bulk actions and configurable data views. We design dashboards around the requirements of the teams using them.' },
    { n: '02', h3: 'Scalable Dashboard Architecture', body: 'We develop dashboards with server-side pagination, indexed queries, caching and efficient data handling. These techniques help applications manage growing datasets while maintaining responsive performance.' },
    { n: '03', h3: 'Fixed Pricing and Defined Project Scope', body: 'Our Admin Dashboard Development Company in Bangalore provides fixed-price quotations based on agreed features, user roles, integrations and reporting requirements. Clients receive a clear project scope and timeline before development begins.' },
    { n: '04', h3: 'Experienced In-House Developers', body: 'With 35+ in-house specialists, our Admin Dashboard Developers in Bangalore handle design, development and testing without outsourcing. We use modern frontend, backend and database technologies to develop reliable business dashboards.' },
    { n: '05', h3: 'Integration with Existing Business Systems', body: 'Our Dashboard Development Services support integration with existing CRM, ERP, payment gateway and delivery systems through compatible APIs. Businesses can access important operational information without replacing their existing software.' },
    { n: '06', h3: 'Experience Across 50+ Dashboards', body: 'Our team has delivered 50+ dashboards for sales, finance, operations, customer support and management teams. We develop business dashboards for retail, SaaS, logistics, healthcare and manufacturing organisations.' },
  ],
  techStack: ['React JS', 'Next JS', 'Node JS', 'PostgreSQL', 'MongoDB', 'Redis', 'WebSockets', 'AWS'],
  h2Tech: 'Admin Dashboard Development Technology Stack',
  techIntro: 'Our Admin Dashboard Development Company in Bangalore uses modern technologies to develop scalable, responsive and maintainable dashboards.',
  h2Faq: 'Admin Dashboard Development - Frequently Asked Questions',
  faqs: [
    { q: 'What does an Admin Dashboard Development Company in Bangalore do?', a: 'An Admin Dashboard Development Company in Bangalore builds custom admin panels and business dashboards to manage data, users, workflows and reports. These solutions help businesses monitor operations and access important information through a centralised interface.' },
    { q: 'How much does admin dashboard development cost in Bangalore?', a: 'Admin dashboard development costs depend on features, user roles, data complexity, integrations and reporting requirements. Nakshatra Namaha Creations provides fixed-price quotations based on the agreed project scope.' },
    { q: 'How long does it take to develop a custom admin dashboard?', a: 'Development timelines depend on the number of modules, dashboard complexity, user permissions and integrations. Our team provides an estimated timeline after reviewing your requirements.' },
    { q: 'Can the dashboard integrate with my existing CRM or ERP?', a: 'Yes. Our Admin Dashboard Development Services support integration with compatible CRM, ERP and third-party business systems through available APIs. Integration requirements depend on the existing software and data access permissions.' },
    { q: 'Can non-technical users create and export reports?', a: 'Yes. We develop dashboards with configurable filters, reporting tools and CSV or Excel export options. Custom report-building features can be included based on project requirements.' },
    { q: 'Are your admin dashboards mobile-friendly?', a: 'Yes. Our Custom Admin Dashboard Development solutions include responsive layouts for desktop, tablet and mobile screens. We also support dark mode and mobile-friendly navigation.' },
    { q: 'Can you develop real-time dashboards with custom KPIs?', a: 'Yes. Our Real Time Dashboard Development services include live data visualisation, KPI monitoring and reporting. We use WebSockets and supported data integrations to display relevant business information.' },
    { q: 'Will I own the source code of my admin dashboard?', a: 'Yes. Nakshatra Namaha Creations provides source code ownership for custom-developed dashboard components according to the agreed project terms. Third-party software, APIs and cloud services remain subject to their respective provider agreements.' },
  ],
}

export default function AdminDashboardsPage() {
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

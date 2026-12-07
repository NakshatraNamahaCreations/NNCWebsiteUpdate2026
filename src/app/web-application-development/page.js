import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Web Application Development Company | NNC',
  description: 'NNC offers custom web application development services for SaaS platforms, enterprise portals and business tools using React JS, Next JS and Node JS.',
  alternates: { canonical: `${SITE.url}/web-application-development` },
  keywords: 'web application development services, custom web application development, web app development company, web development services, custom web development, saas application development, enterprise web application development, full stack web development, react js development, node js development, web portal development, progressive web app development, cloud-based web applications, business web application development',
  openGraph: {
    title: 'Web Application Development Company | NNC',
    description: 'NNC offers custom web application development services for SaaS platforms, enterprise portals and business tools using React JS, Next JS and Node JS.',
    url: `${SITE.url}/web-application-development`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Web Application Development NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Web Application Development',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'India',
  description: 'NNC offers custom web application development services for SaaS platforms, enterprise portals and business tools using React JS, Next JS and Node JS.',
  url: `${SITE.url}/web-application-development`,
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Web Application Development', item: `${SITE.url}/web-application-development` },
  ],
}

const data = {
  badge: 'Web Application Development',
  h1: 'Web Application Development ',
  h1Accent: 'Company',
  lead: 'Custom SaaS Platforms, Portals & Enterprise Web Applications',
  tagline: 'Looking for a reliable Web Application Development Company? Nakshatra Namaha Creations provides custom web application development services using React JS, Next JS, and Node JS, from MVP development to enterprise-grade business applications.',
  desc: 'As an experienced Web Application Development Company, we build SaaS platforms, customer portals, booking systems, data management tools, admin dashboards, and enterprise workflow applications. Our full-stack development team handles frontend development, backend systems, APIs, and databases. From startups to established enterprises, we deliver scalable web applications through our dedicated in-house team with fixed pricing, zero outsourcing, and complete source code ownership.',
  stat1: '80+',
  stat1Label: 'Web Applications Delivered',
  statsHeading: 'Trusted Web Application Development Experts',
  trustPoints: [
    'PageSpeed 90+ Guaranteed',
    'Source Code Yours',
    'Fixed Price',
    'Zero Outsourcing',
  ],
  serviceName: 'web application development',
  h2Features: 'Types of Web Applications We Build',
  featuresIntro:
    'As a trusted Web Application Development Company, we offer custom web application development services for businesses requiring more than a standard website. Our in-house developers create SaaS applications, customer portals, booking systems, management dashboards, and enterprise applications using modern web technologies.',
  features: [
    { h3: 'SaaS Platforms & Subscription Applications', desc: 'We develop custom SaaS platforms with subscription management, recurring billing cycles, feature access controls, and multi-tier user access. Our SaaS application development services use Next JS with Razorpay or Stripe integration for subscription-based platforms.' },
    { h3: 'Customer & Vendor Portal Development', desc: 'Our web portal development services include custom portals for customers, vendors, partners, and field agents. We build role-based dashboards with user access controls and permissions to help businesses manage information and activities through a centralised platform.' },
    { h3: 'Booking & Appointment Management Systems', desc: 'We build custom booking web applications featuring real-time availability calendars, appointment scheduling, booking workflows, automated reminders, and payment collection. These applications help service businesses manage bookings through an organised digital system.' },
    { h3: 'Data Management & Admin Dashboards', desc: 'Our custom dashboard development services help businesses manage leads, orders, inventory, and employee information. We create centralised admin dashboards and data management applications that replace manual spreadsheet-based workflows.' },
    { h3: 'API Development & Third-Party Integrations', desc: 'We provide REST API development and third-party integration services to connect web applications with WhatsApp, Razorpay, Tally, and SMS gateways. Our API integration solutions also support webhook-driven automation for business workflows.' },
    { h3: 'Enterprise Workflow Applications', desc: 'Our enterprise web application development services include multi-department workflow systems, approval chains, document management, and audit trails. These custom enterprise applications help larger organisations manage their internal processes through a centralised platform.' },
    { h3: 'Real-Time Dashboards & Analytics', desc: 'We develop real-time web dashboards for operational data, sales information, and business analytics. Using WebSockets and server-sent events, our applications display live data updates through interactive dashboards.' },
    { h3: 'Multi-Tenant SaaS Application Development', desc: 'Our multi-tenant SaaS development services support white-label applications and platforms serving multiple client organisations. Each organisation receives an isolated data environment within the application.' },
    { h3: 'Progressive Web App (PWA) Development', desc: 'We build Progressive Web Apps with installable interfaces, offline capabilities, and supported push notifications. Our PWA development solutions provide app-like functionality through compatible web browsers without requiring app store installation.' },
  ],
  h2Why: 'Why Choose NNC as Your Web Application Development Company?',
  why: [
    { n: '01', h3: 'Complete In-house Full Stack Development', body: 'Our full-stack developers work with React JS, Node JS, MongoDB, and PostgreSQL. From frontend and backend development to API integrations and database management, every stage is handled by our in-house team without outsourcing.' },
    { n: '02', h3: 'Fixed-Price Custom Web Application Development', body: 'We provide fixed-price quotations after understanding your project requirements through a discovery session. The application scope is finalised before development begins, helping businesses manage project budgets without sprint-based billing.' },
    { n: '03', h3: 'Scalable AWS Cloud Deployment', body: 'Our cloud-based web application development services use AWS infrastructure with auto-scaling, load balancing, and managed database services. This approach supports applications as business requirements and user activity grow.' },
    { n: '04', h3: 'Complete Source Code & Application Ownership', body: 'We provide complete source code, database access, and infrastructure credentials at project handover. Businesses retain ownership of their custom web applications without depending on a third-party SaaS platform.' },
    { n: '05', h3: 'Weekly Development Updates & Staging Access', body: 'Our development process includes weekly progress updates and access to a staging environment. Clients can review application features during development and provide feedback before final delivery.' },
    { n: '06', h3: 'Technical Documentation & Post-Launch Support', body: 'We provide technical documentation, administrator training, and a 30-day support period after web application delivery. This helps businesses understand their applications and manage operations after deployment.' },
  ],
  techStack: ['React JS', 'Next JS', 'Node JS', 'Express JS', 'MongoDB', 'PostgreSQL', 'AWS', 'Redis', 'WebSockets', 'Razorpay API'],
  h2Tech: 'Web Application Development Technology Stack',
  h2Faq: 'Web Application Development Frequently Asked Questions',
  faqs: [
    { q: 'How much does web application development cost?', a: 'The cost of custom web application development depends on the project requirements and application complexity. Nakshatra Namaha Creations provides fixed-price quotations after a discovery session, with the project scope finalised before development begins.' },
    { q: 'How long does it take to build a web application?', a: "The development timeline depends on the application's features and requirements. Our development process includes project planning, in-house development, weekly staging updates, and application review before delivery." },
    { q: 'Can you build an MVP first and scale it later?', a: 'Yes. We develop custom web applications from MVPs to enterprise-grade systems using React JS, Next JS, and Node JS. Our scalable architecture and AWS cloud deployment support future application growth.' },
    { q: 'Do you develop multi-tenant SaaS platforms?', a: 'Yes. We build multi-tenant SaaS applications with isolated client data environments, subscription management, billing cycles, and role-based access. We also develop white-label SaaS platforms.' },
    { q: 'Which technologies do you use for web application development?', a: 'Our technology stack includes React JS, Next JS, Node JS, Express JS, MongoDB, PostgreSQL, AWS, Redis, WebSockets, and Razorpay API for custom web application development.' },
    { q: 'Who owns the source code after web application delivery?', a: 'Clients receive complete source code ownership, database access, and infrastructure credentials at handover. Nakshatra Namaha Creations provides these deliverables as part of its custom web application development services.' },
    { q: 'What types of web applications does your company develop?', a: 'As a Web Application Development Company, we build SaaS platforms, customer and vendor portals, booking systems, data management dashboards, enterprise workflow applications, real-time dashboards, multi-tenant platforms, and Progressive Web Apps.' },
    { q: 'Do you provide technical support after web application development?', a: 'Yes. We provide technical documentation, administrator training, and a 30-day post-delivery support period. Our in-house development team also provides application updates throughout the development process.' },
  ],
}

export default function WebApplicationDevelopmentPage() {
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

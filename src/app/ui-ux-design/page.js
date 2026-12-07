import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'UI UX Design Company in Bangalore | NNC',
  description: 'UI UX Design Company in Bangalore offering website and app design, user research, wireframes, Figma prototypes and design systems. Get a free quote.',
  alternates: { canonical: `${SITE.url}/ui-ux-design/` },
  keywords: 'ui ux design company in bangalore, ui ux design services in bangalore, ui ux design agency in bangalore, ui ux designers in bangalore, ui design services, ux design services, website ui ux design, mobile app ui ux design, saas ui ux design, web application ui design, user experience design, user interface design, user research and analysis, ux research services, user flow design, information architecture design, wireframe design services, high fidelity ui design, interactive prototyping, figma ui ux design, design system development, developer handoff services, usability testing services, website redesign services, ui ux design cost in bangalore',
  openGraph: {
    title: 'UI UX Design Company in Bangalore | NNC',
    description: 'UI UX Design Company in Bangalore offering website and app design, user research, wireframes, Figma prototypes and design systems. Get a free quote.',
    url: `${SITE.url}/ui-ux-design/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'UI UX Design Company in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'UI UX Design Company in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'UI UX Design Company in Bangalore offering website and app design, user research, wireframes, Figma prototypes and design systems.',
  url: `${SITE.url}/ui-ux-design/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'UI UX Design Company in Bangalore', item: `${SITE.url}/ui-ux-design/` },
  ],
}

const data = {
  badge: 'UI UX Design Company in Bangalore',
  h1: 'UI UX Design Company ',
  h1Accent: ' in Bangalore',
  lead: 'Professional UI/UX Design for Websites, Mobile Apps and SaaS Platforms',
  tagline: 'Nakshatra Namaha Creations is a reliable UI UX Design Company in Bangalore, offering professional UI/UX design services for startups, SMEs, SaaS businesses and enterprises.',
  desc: 'We create user-friendly interfaces for websites, mobile apps, SaaS platforms and business applications. Our in-house design team handles user research, wireframes, interactive prototypes, Figma design systems and developer handoff with fixed pricing and clear deliverables.',
  stat1: '300+',
  stat1Label: 'Products Designed',
  trustPoints: [
    'Custom Web & Mobile UI/UX Design',
    'Interactive Figma Prototypes',
    'Fixed Project Pricing',
    'Zero Outsourcing',
  ],
  serviceName: 'UI UX design',
  h2Features: 'UI UX Design Services in Bangalore for Web and Mobile Apps',
  featuresIntro: 'Nakshatra Namaha Creations is a professional UI UX Design Company in Bangalore offering complete user interface and user experience design solutions. Our UI UX Design Services in Bangalore include user research, wireframes, interface design, interactive prototypes, design systems and usability testing.',
  features: [
    { h3: 'User Research and Analysis', desc: 'Our User Research and Analysis services include target audience research, user interviews and competitor benchmarking. We provide UX Research Services to understand user requirements, identify usability challenges and guide design decisions.' },
    { h3: 'User Flow and Information Architecture Design', desc: 'Our User Flow Design services map the steps users take while navigating websites and applications. We also provide Information Architecture Design to organise content, navigation and application features for easier accessibility.' },
    { h3: 'Wireframe Design Services', desc: 'Our Wireframe Design Services include low-fidelity layouts for websites, mobile applications and SaaS platforms. We develop wireframes to define screen structure, navigation and functionality before moving into detailed UI design.' },
    { h3: 'High-Fidelity User Interface Design', desc: 'Our High Fidelity UI Design services include detailed application screens, layouts, colours, typography and interactive elements. We provide User Interface Design for different application states, including loading, empty, error and success screens.' },
    { h3: 'Interactive Prototyping and UI Testing', desc: 'Our Interactive Prototyping services include clickable Figma prototypes that demonstrate screen transitions and user interactions. These prototypes help clients review design functionality before development begins.' },
    { h3: 'Figma Design System Development', desc: 'Our Figma UI UX Design services include reusable components, typography styles, colour variables and design tokens. We provide Design System Development to maintain visual consistency across websites, mobile applications and SaaS products.' },
    { h3: 'UI UX Developer Handoff Services', desc: 'Our Developer Handoff Services include Figma design files, component specifications, interaction notes and design tokens. We prepare design assets that help developers implement approved interfaces with fewer design-related clarifications.' },
    { h3: 'Usability Testing and UX Improvements', desc: 'Our Usability Testing Services include evaluating prototypes and existing digital products to identify navigation and interaction issues. We provide recommendations to improve User Experience Design based on observed usability challenges.' },
    { h3: 'Accessibility and WCAG Review', desc: 'Our UX Design Services include accessibility reviews covering colour contrast, keyboard navigation, focus states and touch target sizes. We evaluate relevant interfaces against applicable WCAG guidelines and recommend improvements to support accessible digital experiences.' },
  ],
  h2Why: 'Why Choose Our UI UX Design Company in Bangalore?',
  whyIntro: 'As an experienced UI UX Design Company in Bangalore, Nakshatra Namaha Creations provides custom interface design with user-focused research, in-house expertise and transparent project management.',
  why: [
    { n: '01', h3: 'User-Focused Product Design', body: 'Our UI UX Design Company in Bangalore focuses on user journeys, navigation, interaction patterns and usability. We develop interfaces based on user requirements and business objectives rather than visual appearance alone.' },
    { n: '02', h3: 'Reusable Design Systems', body: 'Our SaaS UI UX Design services include reusable design components, typography systems, colours and layouts. These design systems help businesses maintain consistent interfaces as products expand.' },
    { n: '03', h3: 'Development-Ready UI UX Designs', body: 'Our UI Design Services include detailed screen designs, interaction specifications and reusable components. We prepare Figma files for efficient implementation in compatible web and mobile development frameworks.' },
    { n: '04', h3: 'Design and Development Under One Roof', body: 'Our UI UX Design Agency in Bangalore combines design expertise with website and mobile app development capabilities. We provide Website UI UX Design, Mobile App UI UX Design and Web Application UI Design with coordinated development support.' },
    { n: '05', h3: 'Fixed Pricing and Defined Revisions', body: 'Our UI UX Design Company in Bangalore provides quotations based on the number of screens, product complexity and design requirements. Clients receive a defined scope, revision terms and proposed timeline before design work begins.' },
    { n: '06', h3: 'Experience Across 300+ Products', body: 'Our team has designed 300+ digital products across SaaS, ecommerce, fintech, healthcare, education and enterprise applications. Our UI UX Designers in Bangalore create responsive interfaces for different industries and digital platforms.' },
  ],
  techStack: ['Figma', 'FigJam', 'Adobe XD', 'ProtoPie', 'Maze', 'UserTesting', 'Lottie', 'Principle'],
  h2Tech: 'UI UX Design Tools and Technologies',
  techIntro: 'Our UI UX Design Company in Bangalore uses professional design and prototyping tools to create user-friendly interfaces and development-ready design systems.',
  h2Faq: 'UI UX Design - Frequently Asked Questions',
  faqs: [
    { q: 'What does a UI UX Design Company in Bangalore do?', a: 'A UI UX Design Company in Bangalore creates user-friendly interfaces for websites, mobile apps and software platforms, including user research, wireframing, interface design, interactive prototypes, design systems and usability testing.' },
    { q: 'How much does UI UX design cost in Bangalore?', a: 'UI UX Design Cost in Bangalore depends on screen count, project complexity, user research, prototype requirements and design deliverables. We provide fixed-price quotations based on project scope.' },
    { q: 'How long does a UI UX design project take?', a: 'Design timelines depend on product complexity, screen count, research requirements and feedback cycles. We provide estimated timelines based on project requirements.' },
    { q: 'Do you provide user research or only UI design?', a: 'Our UI UX Design Services in Bangalore include user research, competitor analysis, user flows, wireframes and interface design, focusing on usability and visual design.' },
    { q: 'Can NNC also develop the website or mobile app after designing it?', a: 'Yes. Nakshatra Namaha Creations provides website development, mobile app development and custom software services based on approved UI/UX designs and project scope.' },
    { q: 'What files will I receive after UI UX design?', a: 'Deliverables include Figma design files, wireframes, interactive prototypes, reusable components and design specifications based on agreed project requirements.' },
    { q: 'Do you redesign existing websites and applications?', a: 'Yes. Our Website Redesign Services include user experience reviews, updated layouts, navigation improvements and interface redesign for websites, mobile apps and SaaS platforms.' },
    { q: 'Will I own the final UI UX designs and Figma files?', a: 'Design ownership, usage rights and editable Figma file handover follow the agreed project contract. Third-party fonts, illustrations, icons and licensed assets follow their respective licence terms.' },
  ],
}

export default function UIUXDesignPage() {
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

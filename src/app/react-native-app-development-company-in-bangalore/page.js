import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'React Native App Development Company in Bangalore',
  description:
    'React Native App Development Company in Bangalore offering custom Android and iOS apps, expert developers, app migration and fixed-price solutions.',
  alternates: {
    canonical: `${SITE.url}/react-native-app-development-company-in-bangalore`,
  },
  keywords:
    'react native app development company in bangalore, react native developers bangalore, hire react native developers bangalore, react native services bangalore, javascript mobile app development bangalore, react native agency bangalore',
  openGraph: {
    title: 'React Native App Development Company in Bangalore',
    description:
      'React Native App Development Company in Bangalore offering custom Android and iOS apps, expert developers, app migration and fixed-price solutions.',
    url: `${SITE.url}/react-native-app-development-company-in-bangalore`,
    type: 'website',
    images: [
      {
        url: SITE.teamPhoto,
        width: 1200,
        height: 630,
        alt: 'React Native App Development Company in Bangalore – NNC Digital',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@nncbengaluru',
    title: 'React Native App Development Company in Bangalore | NNC Digital',
    description:
      'React Native App Development Company in Bangalore offering custom Android and iOS apps, expert developers, app migration and fixed-price solutions.',
    images: [SITE.teamPhoto],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'React Native App Development Company in Bangalore',
  provider: {
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.url,
    telephone: SITE.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '7th Floor, Magnolia, Prestige Shantiniketan',
      addressLocality: 'Bangalore',
      addressRegion: 'Karnataka',
      postalCode: '560048',
      addressCountry: 'IN',
    },
  },
  areaServed: [
    { '@type': 'City', name: 'Bangalore' },
    { '@type': 'City', name: 'Whitefield' },
    { '@type': 'City', name: 'Electronic City' },
    { '@type': 'City', name: 'Koramangala' },
    { '@type': 'City', name: 'Indiranagar' },
  ],
  serviceType: [
    'React Native App Development',
    'JavaScript Mobile App Development',
    'Cross Platform App Development',
    'React Native Consulting',
  ],
  description:
    'React Native app development company in Bangalore — cross platform Android and iOS apps using React Native and JavaScript for Bangalore businesses. One codebase, both platforms.',
  url: `${SITE.url}/react-native-app-development-company-in-bangalore`,
  offers: [
    {
      '@type': 'Offer',
      name: 'React Native App Development Bangalore — Starter',
      price: '40000',
      priceCurrency: 'INR',
      description: 'React Native cross platform app for Android and iOS — core features, navigation, API integration and store submissions.',
    },
    {
      '@type': 'Offer',
      name: 'React Native App Development Bangalore — Growth',
      price: '90000',
      priceCurrency: 'INR',
      description: 'Full React Native app with complex features — Redux/Context state management, offline support, push notifications and third-party integrations.',
    },
  ],
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    {
      '@type': 'ListItem',
      position: 3,
      name: 'Mobile App Development Company in Bangalore',
      item: `${SITE.url}/mobile-app-development-company-in-bangalore`,
    },
    {
      '@type': 'ListItem',
      position: 4,
      name: 'React Native App Development Company in Bangalore',
      item: `${SITE.url}/react-native-app-development-company-in-bangalore`,
    },
  ],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Which is the best React Native app development company in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "NNC Digital is among Bangalore's top-rated React Native app development companies — 2500+ projects delivered, 4.9★ Google rating, headquartered in Whitefield, Bangalore. We build cross platform Android and iOS apps using React Native and JavaScript for startups, SMEs and enterprise clients.",
      },
    },
    {
      '@type': 'Question',
      name: 'What is React Native and why choose it for app development in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "React Native is Facebook's open-source JavaScript framework for building native Android and iOS apps from a single codebase. For Bangalore businesses it means faster development, lower cost than building two separate native apps and the ability to reuse JavaScript skills across web and mobile. NNC builds production React Native apps used by thousands of users.",
      },
    },
    {
      '@type': 'Question',
      name: 'Do you build React Native apps for both Android and iOS in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. NNC builds React Native apps for Android and iOS in Bangalore from a single JavaScript codebase. Shared business logic, navigation and API layer — with platform-specific UI adjustments where needed to meet Android Material Design and iOS Human Interface Guidelines.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I hire React Native developers from NNC in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. NNC provides hire React Native developers services in Bangalore — dedicated React Native developers available on project or monthly retainer basis. In-house team with daily progress reports, code reviews and full IP ownership. No freelancers, no offshore outsourcing.',
      },
    },
    {
      '@type': 'Question',
      name: 'What React Native services does NNC provide in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'NNC provides full React Native services in Bangalore — new app development, React Native migration (from native Android/iOS to React Native), performance optimisation, React Native upgrades, third-party library integration, push notifications, payment gateway integration and Play Store/App Store submission.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does React Native app development cost in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A React Native cross platform app for Android and iOS in Bangalore starts from ₹40,000 — covering core features, navigation, API integration and store submissions for both platforms. Full React Native apps with complex features typically cost ₹90,000–₹2,50,000. Fixed-price — no hourly billing.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you have a React Native development office in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. NNC Digital is headquartered in Bangalore at Prestige Shantiniketan, Whitefield, Bangalore 560048. Visit us to review your React Native app wireframes, test on real Android and iOS devices and meet the JavaScript mobile development team.',
      },
    },
  ],
}

const data = {
  badge: 'React Native Development · Bangalore',
  h1: 'React Native App Development',
  h1Accent: 'Company in Bangalore',
  lead: 'Custom React Native Apps for Android and iOS',
  tagline:
    'Looking for a reliable React Native App Development Company in Bangalore? Nakshatra Namaha Creations provides custom React Native app development services for startups, SMEs and enterprises.',
  desc:
    'As an experienced React Native App Development Company in Bangalore, we build cross-platform Android and iOS applications using React Native, JavaScript and TypeScript. Our services include custom app development, API integration, app migration, performance optimisation and app store deployment. We deliver scalable mobile applications with fixed pricing, complete source code ownership and an experienced in-house development team.',
  stat1: '2500+',
  stat1Label: 'Projects Delivered',
  serviceName: 'React Native app development in Bangalore',
  h2Features: 'React Native App Development Services in Bangalore',
  featuresIntro:
    'Nakshatra Namaha Creations is a professional React Native App Development Company in Bangalore providing custom mobile application solutions for businesses. Our React Native app development services cover cross-platform development, dedicated developers, app migration, integrations and app store deployment.',
  features: [
    {
      h3: 'React Native App Development for Android and iOS',
      desc: 'Our React Native app development services help businesses build Android and iOS applications using a shared JavaScript codebase. We create responsive interfaces, reusable components and platform-specific UI adjustments for a consistent mobile experience.',
    },
    {
      h3: 'React Native Developers Bangalore',
      desc: 'Our experienced React Native Developers Bangalore team works with React Native CLI, Expo, React Navigation, Redux, Context API, Reanimated and NativeBase. We focus on clean architecture, maintainable code and reliable mobile application performance.',
    },
    {
      h3: 'Hire React Native Developers Bangalore',
      desc: 'Looking to Hire React Native Developers Bangalore? NNC provides dedicated developers for custom projects and monthly retainer requirements. Our in-house team supports application development, code reviews, regular reporting and source code ownership.',
    },
    {
      h3: 'React Native Migration Services',
      desc: 'Our React Native Migration Services help businesses migrate existing Android or iOS applications to React Native. We provide code audits, migration planning, phased development and testing to support a unified mobile application codebase.',
    },
    {
      h3: 'JavaScript Mobile App Development Bangalore',
      desc: 'Our JavaScript Mobile App Development Bangalore services use React Native to develop mobile applications with reusable components and shared business logic. This approach helps teams familiar with JavaScript and React simplify application development and maintenance.',
    },
    {
      h3: 'React Native Performance Optimisation',
      desc: 'Our React Native Performance Optimisation services include JavaScript profiling, Hermes configuration, image caching, list virtualisation and lazy loading. We optimise application responsiveness, navigation and rendering performance based on project requirements.',
    },
    {
      h3: 'React Native API and Third-Party Integrations',
      desc: 'Our React Native app development services include Razorpay, Stripe, Firebase, Google Maps, social login, biometric authentication and SMS OTP integration. We also develop custom native modules and API connections based on application functionality.',
    },
    {
      h3: 'React Native State Management',
      desc: 'We implement state management using Redux Toolkit, Zustand and React Context according to application complexity. Our development approach focuses on reusable components, structured data handling and maintainable application architecture.',
    },
    {
      h3: 'React Native App Store Deployment',
      desc: 'Our Android and iOS App Development services include Play Store and App Store submission support. We handle release builds, code signing, store listings, screenshots, metadata, TestFlight testing and post-launch monitoring.',
    },
  ],
  h2Why: 'Why Choose Our React Native App Development Company in Bangalore?',
  why: [
    {
      n: '01',
      h3: 'Bangalore-Based React Native Development Team',
      body: 'Our React Native Agency Bangalore operates from our Bengaluru head office, allowing clients to interact with developers, review app interfaces and test applications on real devices.',
    },
    {
      n: '02',
      h3: 'Cross-Platform App Development',
      body: "Our Cross Platform App Development approach uses a shared codebase to build Android and iOS applications, reducing duplicated development work and simplifying maintenance.",
    },
    {
      n: '03',
      h3: ' In-House React Native Developers',
      body: 'Our React Native App Development Company in Bangalore handles development through an in-house team of developers, UI designers and QA specialists without outsourcing',
    },
    {
      n: '04',
      h3: 'Complete Mobile App Development Solutions',
      body: 'Our team provides UI/UX design, React Native development, Node JS backend development, REST APIs, database integration and deployment services.',
    },
    {
      n: '05',
      h3: 'Fixed Pricing and Defined Project Scope',
      body: 'We offer fixed-price quotations based on agreed application features, integrations and development requirements, providing clarity on project scope and timeline.',
    },
    {
      n: '06',
      h3: 'Experience Across 2500+ Projects',
      body: 'With 2500+ projects delivered and a 4.9-star Google rating, our team has experience developing digital solutions for ecommerce, logistics, healthcare, fintech and enterprise businesses.',
    },
  ],
  techStack: ['React Native', 'JavaScript', 'TypeScript', 'Redux Toolkit', 'Firebase', 'Expo', 'React Navigation', 'Node JS'],
  h2Tech: 'React Native Development Technology Stack',
  h2Faq: 'React Native App Development - Frequently Asked Questions',
  faqs: [
    {
      q: 'Which is the best React Native App Development Company in Bangalore?',
      a: "Nakshatra Namaha Creations is a React Native App Development Company in Bangalore offering custom Android and iOS development, dedicated developers, API integrations and app store deployment with fixed-price quotations.",
    },
    {
      q: 'Do you develop React Native apps for Android and iOS?',
      a: 'Yes. Our React Native app development services support Android and iOS applications using a shared JavaScript or TypeScript codebase, with platform-specific adjustments where required.',
    },
    {
      q: 'Can I hire dedicated React Native developers from NNC?',
      a: 'Yes. You can hire our React Native App Developers for project-based development or monthly retainer requirements, with code reviews and regular development updates.',
    },
    {
      q: 'Do you offer React Native migration services?',
      a: 'Yes. Our React Native migration services include application assessment, code audits, migration planning, development and testing for compatible existing applications.',
    },
    {
      q: 'How much does React Native app development cost in Bangalore?',
      a: 'React Native app development costs depend on app complexity, features, UI/UX design, backend integrations and deployment requirements. We provide fixed-price quotations based on the project scope.',
    },
    {
      q: 'How long does React Native app development take?',
      a: 'Development time depends on application features, number of screens, integrations and testing requirements. Our team provides a project timeline after reviewing your requirements.',
    },
    { q: 'Do you provide React Native app maintenance and performance optimisation?', a: 'Yes. Our React Native Services Bangalore offering includes performance optimisation, debugging, application updates and maintenance based on agreed project requirements.'},
    { q: 'Do you have a React Native development office in Bangalore?', a: 'Yes. Our Bengaluru head office is located at Darshan Plaza, 1st Floor, Channasandra, Bengaluru - 560 098. Clients can contact our team for project discussions and development consultations.'}
  ],
}

export default function ReactNativeAppDevelopmentBangalorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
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

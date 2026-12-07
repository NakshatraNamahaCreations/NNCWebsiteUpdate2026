import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Mobile App Development Company in Mumbai | NNC',
  description:
    'Mobile App Development Company in Mumbai offering custom Android, iOS, Flutter and React Native apps. Fixed pricing, in-house team and source code ownership.',
  alternates: {
    canonical: `${SITE.url}/mobile-app-development-company-in-mumbai`,
  },
  keywords:
    'Mobile App Development Mumbai, Mobile App Development Services in Mumbai, Custom Mobile App Development Mumbai, React Native App Development Mumbai, Flutter App Development Mumbai, On Demand App Development Mumbai, Enterprise Mobile App Development Mumbai, Startup App Development Mumbai, MVP App Development Mumbai, Ecommerce Mobile App Development Mumbai, iOS and Android App Development Mumbai, Hire Mobile App Developers Mumbai, Cross Platform App Development Mumbai, Mobile App Developers in Mumbai, Mobile App Development Cost in Mumbai',
  openGraph: {
    title: 'Mobile App Development Company in Mumbai | NNC',
    description:
      'Mobile App Development Company in Mumbai offering custom Android, iOS, Flutter and React Native apps. Fixed pricing, in-house team and source code ownership.',
    url: `${SITE.url}/mobile-app-development-company-in-mumbai`,
    type: 'website',
    images: [
      {
        url: SITE.teamPhoto,
        width: 1200,
        height: 630,
        alt: 'Mobile App Development Company in Mumbai – NNC Digital',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@nncbengaluru',
    title: 'Mobile App Development Company in Mumbai | NNC',
    description:
      'Mobile App Development Company in Mumbai offering custom Android, iOS, Flutter and React Native apps. Fixed pricing, in-house team and source code ownership.',
    images: [SITE.teamPhoto],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Mobile App Development Company in Mumbai',
  provider: {
    '@type': 'Organization',
    name: SITE.name,
    url: SITE.url,
    telephone: SITE.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Lodha Signet, Kolshet Road, Thane West',
      addressLocality: 'Mumbai',
      addressRegion: 'Maharashtra',
      postalCode: '400607',
      addressCountry: 'IN',
    },
  },
  areaServed: [
    { '@type': 'City', name: 'Mumbai' },
    { '@type': 'City', name: 'Thane' },
    { '@type': 'City', name: 'Navi Mumbai' },
    { '@type': 'City', name: 'Andheri' },
    { '@type': 'City', name: 'BKC' },
    { '@type': 'City', name: 'Powai' },
  ],
  serviceType: [
    'Mobile App Development',
    'iOS App Development',
    'Android App Development',
    'React Native App Development',
    'Flutter App Development',
    'On Demand App Development',
    'Enterprise Mobile App Development',
    'Startup App Development',
    'MVP App Development',
    'Custom Mobile App Development',
  ],
  description:
    'Custom iOS and Android mobile app development for Mumbai businesses — React Native, Flutter, on-demand apps, enterprise platforms, startup MVPs and ecommerce apps. Branch office in Thane West.',
  url: `${SITE.url}/mobile-app-development-company-in-mumbai`,
  offers: [
    {
      '@type': 'Offer',
      name: 'MVP App Development Mumbai',
      price: '75000',
      priceCurrency: 'INR',
      description: 'React Native MVP app with up to 8 screens, basic backend and Play Store deployment.',
    },
    {
      '@type': 'Offer',
      name: 'Business App Development Mumbai',
      price: '175000',
      priceCurrency: 'INR',
      description: 'Full-featured React Native or Flutter app with admin panel, payment gateway and analytics.',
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
      name: 'Mobile App Development',
      item: `${SITE.url}/mobile-app-development-company-in-bangalore`,
    },
    {
      '@type': 'ListItem',
      position: 4,
      name: 'Mobile App Development Company in Mumbai',
      item: `${SITE.url}/mobile-app-development-company-in-mumbai`,
    },
  ],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Which is the best Mobile App Development Company in Mumbai?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Nakshatra Namaha Creations is a Mobile App Development Company in Mumbai offering custom Android and iOS applications, React Native, Flutter, startup MVPs and enterprise solutions. We provide fixed-price quotations, source code ownership and in-house development services.",
      },
    },
    {
      '@type': 'Question',
      name: 'How much does mobile app development cost in Mumbai?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Mobile App Development Cost in Mumbai depends on application features, UI/UX design, backend integrations and development complexity. Nakshatra Namaha Creations provides fixed-price quotations based on your project requirements.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long does it take to develop a mobile app in Mumbai?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Development timelines depend on application complexity, features and integrations. A focused startup MVP may have a shorter development cycle than a large enterprise application. Our team provides an estimated timeline after reviewing the project scope.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you develop React Native and Flutter apps in Mumbai?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We develop cross-platform Android and iOS applications using React Native and Flutter. Our services include custom UI design, API integration, backend development, testing and deployment.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I hire dedicated mobile app developers from NNC?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. NNC offers MVP app development for Mumbai startups — a focused build of your core feature set, ready for Play Store and App Store submission within 6–8 weeks. Fixed scope, fixed price. Ideal for validating your product before raising funding.Yes. NNC provides dedicated mobile app developers for project-based development and retainer requirements. Our team supports custom applications, integrations, testing and maintenance based on agreed project terms.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you handle Play Store and App Store submissions?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We assist with application builds, code signing, store listings, screenshots, metadata and submission to Google Play and the Apple App Store. Final publication depends on the respective app store\'s review process.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you provide mobile app maintenance and support?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Our mobile app development services include debugging, performance improvements, application updates and post-launch support based on agreed maintenance requirements.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you have a mobile app development office in Mumbai?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Our Mumbai branch office is located at Lodha Signet, Kolshet Road, Thane West, Mumbai - 400607. Clients across Mumbai, Thane and Navi Mumbai can contact our team for app development consultations and project discussions.',
      },
    },
  ],
}

const data = {
  badge: 'Mobile App Development · Mumbai',
  h1: 'Mobile App Development',
  h1Accent: 'Company in Mumbai',
  lead: 'Custom Android & iOS Mobile Apps for Startups and Enterprises',
  tagline:
    'Nakshatra Namaha Creations is a reliable Mobile App Development Company in Mumbai, offering custom mobile app development services for startups, SMEs and enterprises across Mumbai, Thane and Navi Mumbai.',
  desc:
    'We develop Android and iOS applications using React Native and Flutter, including custom app development, startup MVPs, on-demand applications, ecommerce apps and enterprise mobile solutions. We deliver scalable mobile applications with fixed pricing, source code ownership, regular APK/TestFlight builds and an experienced in-house team.',
  stat1: '100+',
  stat1Label: 'Mobile Apps Delivered',
  serviceName: 'mobile app development in Mumbai',
  h2Features: 'Complete Mobile App Development Services in Mumbai',
  featuresIntro:
    'Nakshatra Namaha Creations is a professional Mobile App Development Company in Mumbai offering custom Android and iOS application development for businesses. Our Mobile App Development Services in Mumbai include cross-platform development, on-demand apps, startup MVPs, enterprise applications and app store deployment.',
  features: [
    {
      h3: 'Custom Mobile App Development Mumbai',
      desc: 'Our Custom Mobile App Development Mumbai services deliver tailored Android and iOS applications with business-specific features, responsive interfaces and API integrations. We develop applications based on your requirements, from initial design to testing and deployment.',
    },
    {
      h3: 'React Native App Development Mumbai',
      desc: 'Our React Native App Development Mumbai services use a shared JavaScript codebase to build Android and iOS applications. We create reusable components, responsive interfaces and scalable mobile solutions that simplify development and maintenance.',
    },
    {
      h3: 'Flutter App Development Mumbai',
      desc: 'Our Flutter App Development Mumbai services use Flutter and Dart to create cross-platform Android and iOS applications. We develop responsive mobile interfaces, custom widgets and animations for consistent user experiences.',
    },
    {
      h3: 'On Demand App Development Mumbai',
      desc: 'Our On Demand App Development Mumbai services include mobile apps for delivery, home services, logistics and service marketplaces. Features include service booking, real-time tracking, payment integration, push notifications and provider dashboards.',
    },
    {
      h3: 'Enterprise Mobile App Development Mumbai',
      desc: 'Our Enterprise Mobile App Development Mumbai services help businesses manage internal workflows and operations. We develop applications with role-based access, CRM/ERP integration, offline functionality, multi-location support and security controls.',
    },
    {
      h3: 'Startup App Development Mumbai',
      desc: 'Our Startup App Development Mumbai services help founders turn business ideas into functional mobile applications. We also provide MVP App Development Mumbai services focused on essential features, user experience, testing and preparing applications for initial launch.',
    },
    {
      h3: 'Ecommerce Mobile App Development Mumbai',
      desc: 'Our Ecommerce Mobile App Development Mumbai services include shopping apps with product catalogues, inventory synchronisation, Razorpay/UPI payments and order tracking. We develop mobile shopping applications for D2C brands, retailers and online businesses.',
    },
    {
      h3: 'iOS and Android App Development Mumbai',
      desc: 'Our iOS and Android App Development Mumbai services cover native and cross-platform mobile applications. We provide app development, testing, App Store Optimisation (ASO), Play Store and App Store submission support, and post-launch updates.',
    },
    {
      h3: 'Hire Mobile App Developers Mumbai',
      desc: 'Looking to Hire Mobile App Developers Mumbai? NNC provides dedicated mobile developers for project-based and retainer requirements. Our in-house team supports React Native, Flutter, backend development, testing and ongoing application updates.',
    },
  ],
  h2Why: 'Why Choose Our Mobile App Development Company in Mumbai?',
  why: [
    {
      n: '01',
      h3: 'Mumbai Branch Office in Thane West',
      body: 'Our Mumbai branch office is located at Lodha Signet, Thane West, allowing clients to arrange in-person project discussions and review application requirements. We serve businesses across Mumbai, Thane and Navi Mumbai.',
    },
    {
      n: '02',
      h3: 'Regular APK and TestFlight Builds',
      body: 'We provide weekly APK and TestFlight builds during development, allowing clients to test application features and review progress on compatible Android and iOS devices.',
    },
    {
      n: '03',
      h3: 'React Native and Flutter Expertise',
      body: 'Our Cross Platform App Development Mumbai services use React Native and Flutter to build Android and iOS applications with shared codebases. We recommend suitable technologies based on application features, performance requirements and project scope.',
    },
    {
      n: '04',
      h3: 'Fixed Pricing and Project Scope',
      body: 'Our Mobile App Development Company in Mumbai provides fixed-price quotations based on agreed features, integrations and development requirements. Clients receive a defined project scope and timeline before development begins.',
    },
    {
      n: '05',
      h3: 'Experienced In-House Developers',
      body: 'With 35+ in-house specialists, our team manages mobile app design, development and testing without outsourcing Our Mobile App Developers in Mumbai service connects businesses with NNC\'s in-house development expertise and Mumbai branch-office support..',
    },
    {
      n: '06',
      h3: 'Experience Across 100+ Mobile Applications',
      body: 'Our team has delivered 100+ mobile apps for ecommerce, healthcare, logistics, fintech, on-demand services and enterprise businesses. We focus on developing maintainable applications with reliable functionality and user-friendly interfaces.',
    },
  ],
  techStack: ['React Native', 'Flutter', 'Node JS', 'MongoDB', 'Firebase', 'Razorpay', 'AWS', 'Fastlane'],
  h2Tech: 'Mobile App Development Technology Stack',
  h2Faq: 'Mobile App Development Mumbai - Frequently Asked Questions',
  faqs: [
    {
      q: 'Which is the best Mobile App Development Company in Mumbai?',
      a: "Nakshatra Namaha Creations is a Mobile App Development Company in Mumbai offering custom Android and iOS applications, React Native, Flutter, startup MVPs and enterprise solutions. We provide fixed-price quotations, source code ownership and in-house development services.",
    },
    {
      q: 'How much does mobile app development cost in Mumbai?',
      a: 'Mobile App Development Cost in Mumbai depends on application features, UI/UX design, backend integrations and development complexity. Nakshatra Namaha Creations provides fixed-price quotations based on your project requirements.',
    },
    {
      q: 'How long does it take to develop a mobile app in Mumbai?',
      a: 'Development timelines depend on application complexity, features and integrations. A focused startup MVP may have a shorter development cycle than a large enterprise application. Our team provides an estimated timeline after reviewing the project scope.',
    },
    {
      q: 'Do you build React Native and Flutter apps in Mumbai?',
      a: 'Yes. NNC has in-house React Native and Flutter specialists in Mumbai. We recommend the right framework after reviewing your requirements, budget and existing tech stack.',
    },
    {
      q: 'Can I hire dedicated app developers in Mumbai from NNC?',
      a: 'Yes. You can hire dedicated mobile app developers from NNC Mumbai on a project or retainer basis. All are full-time NNC employees — not freelancers. You can meet them at our Thane West office.',
    },
    {
      q: 'Will you handle Play Store and App Store submission?',
      a: 'Yes — completely. NNC manages the full submission process including store listing, screenshots, metadata, review responses and release management on both Google Play Store and Apple App Store.',
    },
  ],
}

export default function MobileAppDevelopmentMumbaiPage() {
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

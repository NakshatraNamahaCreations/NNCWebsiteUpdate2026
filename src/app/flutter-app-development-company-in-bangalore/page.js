import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Flutter App Development Company in Bangalore',
  description:
    'Flutter App Development Company in Bangalore offering custom Android, iOS and web apps. Hire Flutter developers with fixed pricing and full source code ownership.',
  alternates: {
    canonical: `${SITE.url}/flutter-app-development-company-in-bangalore`,
  },
  keywords:
    'Flutter App Development, Flutter App Development Services, Flutter Developers Bangalore, Hire Flutter Developers Bangalore, Flutter App Development Bangalore, Dart App Development Bangalore, Cross Platform App Development Bangalore, Flutter Web Development Bangalore, Flutter App Development Services Bangalore, Flutter App Developers, Custom Flutter App Development, Flutter Mobile App Development, Flutter App Development Cost in Bangalore',
  openGraph: {
    title: 'Flutter App Development Company in Bangalore',
    description:
      'Flutter App Development Company in Bangalore offering custom Android, iOS and web apps. Hire Flutter developers with fixed pricing and full source code ownership.',
    url: `${SITE.url}/flutter-app-development-company-in-bangalore`,
    type: 'website',
    images: [
      {
        url: SITE.teamPhoto,
        width: 1200,
        height: 630,
        alt: 'Flutter App Development Company in Bangalore – NNC Digital',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@nncbengaluru',
    title: 'Flutter App Development Company in Bangalorel',
    description:
      'Flutter App Development Company in Bangalore offering custom Android, iOS and web apps. Hire Flutter developers with fixed pricing and full source code ownership.',
    images: [SITE.teamPhoto],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Flutter App Development Company in Bangalore',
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
    'Flutter App Development',
    'Cross Platform App Development',
    'Dart App Development',
    'Flutter Web Development',
    'Flutter Mobile App Development',
  ],
  description:
    'Flutter app development company in Bangalore — cross platform Android and iOS apps, Flutter web development and Dart app development for Bangalore businesses. One codebase, all platforms.',
  url: `${SITE.url}/flutter-app-development-company-in-bangalore`,
  offers: [
    {
      '@type': 'Offer',
      name: 'Flutter App Development Bangalore — Starter',
      price: '45000',
      priceCurrency: 'INR',
      description: 'Flutter cross platform app for Android and iOS — core features, Material/Cupertino UI, API integration and Play Store + App Store submission.',
    },
    {
      '@type': 'Offer',
      name: 'Flutter App Development Bangalore — Growth',
      price: '100000',
      priceCurrency: 'INR',
      description: 'Full Flutter app with complex features — state management, offline support, custom animations, third-party integrations and Flutter web version.',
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
      name: 'Flutter App Development Company in Bangalore',
      item: `${SITE.url}/flutter-app-development-company-in-bangalore`,
    },
  ],
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Which is the best Flutter app development company in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "NNC Digital is among Bangalore's top-rated Flutter app development companies — 2500+ projects delivered, 4.9★ Google rating, headquartered in Whitefield, Bangalore. We build cross platform Flutter apps for Android, iOS and web using Dart for startups, SMEs and enterprise clients.",
      },
    },
    {
      '@type': 'Question',
      name: 'What is Flutter and why choose it for app development in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Flutter is Google's open-source UI framework that lets you build Android, iOS and web apps from a single Dart codebase. For Bangalore businesses it means faster development, lower cost than building separate native apps and a consistent UI across all platforms. NNC builds production Flutter apps that are indistinguishable from native in look and performance.",
      },
    },
    {
      '@type': 'Question',
      name: 'Do you build cross platform apps for Android and iOS in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. NNC builds cross platform app development in Bangalore using Flutter — one Dart codebase delivering native-quality Android and iOS apps simultaneously. Ideal for Bangalore startups and SMEs who need both platforms without the cost of two separate native builds.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer Flutter web development in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. NNC provides Flutter web development in Bangalore — extending your Flutter mobile app to a responsive web application from the same codebase. Ideal for SaaS dashboards, admin panels and progressive web apps that need to run on both mobile and browser.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer Dart app development services in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. NNC builds Flutter apps using Dart — the language that powers Flutter. Our Bangalore Flutter developers are experienced in Dart\'s null safety, async/await patterns, Dart isolates for background processing and Dart\'s strong typing system for maintainable codebases.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does Flutter app development cost in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A Flutter cross platform app for Android and iOS in Bangalore starts from ₹45,000 — covering core features, UI, API integration and store submissions for both platforms. Full Flutter apps with complex features and Flutter web typically cost ₹1,00,000–₹3,00,000. Fixed-price — no hourly billing.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you have a Flutter development office in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. NNC Digital is headquartered in Bangalore at Prestige Shantiniketan, Whitefield, Bangalore 560048. Visit us to review your Flutter app wireframes, test on real Android and iOS devices and meet the Flutter development team building your application.',
      },
    },
  ],
}

const data = {
  badge: 'Flutter App Development · Bangalore',
  h1: 'Flutter App Development',
  h1Accent: 'Company in Bangalore',
  lead: 'Custom Flutter Apps for Android, iOS and Web',
  tagline:
    'Nakshatra Namaha Creations is a reliable Flutter App Development Company in Bangalore, offering custom Flutter app development services for startups, SMEs and enterprises.',
  desc:
    'We build cross-platform Android, iOS and web applications using Flutter and Dart, including custom app development, UI/UX design, API integrations, Flutter web development and app store deployment. We deliver scalable mobile applications with fixed pricing, complete source code ownership and an experienced in-house development team.',
  stat1: '2500+',
  stat1Label: 'Projects Delivered',
  serviceName: 'Flutter app development in Bangalore',
  h2Features: 'Flutter App Development Services in Bangalore',
  featuresIntro:
    'Nakshatra Namaha Creations is a professional Flutter App Development Company in Bangalore providing custom mobile and web application solutions. Our Flutter app development services include cross-platform development, dedicated developers, Dart programming, backend integration and app performance optimisation.',
  features: [
    {
      h3: 'Flutter App Development Bangalore - Android & iOS',
      desc: 'Our Flutter App Development Bangalore services help businesses develop Android and iOS applications using a shared Dart codebase. We build responsive interfaces, reusable widgets and platform-specific functionality for a consistent mobile experience.',
    },
    {
      h3: 'Flutter Developers Bangalore',
      desc: "Our experienced Flutter Developers Bangalore team works with Flutter SDK, Dart, Riverpod, BLoC, custom widgets and animation frameworks. We focus on clean architecture, maintainable code and reliable application performance.",
    },
    {
      h3: ' Flutter App Development Services Bangalore',
      desc: 'Our Flutter App Development Services Bangalore cover UI/UX design, application development, backend API integration, device testing, Play Store and App Store submission and post-launch support.',
    },
    {
      h3: 'Dart App Development Bangalore',
      desc: "Our Dart App Development Bangalore services use null-safe Dart, asynchronous programming and structured application architecture. We develop maintainable Flutter applications with efficient API communication and reusable business logic.",
    },
    {
      h3: 'Cross Platform App Development Bangalore',
      desc: 'Our Cross Platform App Development Bangalore services use Flutter to create Android, iOS and compatible web applications from a shared codebase. This approach simplifies updates and reduces duplicated development work across platforms.',
    },
    {
      h3: 'Hire Flutter Developers Bangalore',
      desc: 'Looking to Hire Flutter Developers Bangalore? NNC provides dedicated Flutter app developers for project-based development and monthly retainer requirements. Our in-house team supports custom development, code reviews, regular progress updates and source code ownership.',
    },
    {
      h3: 'Flutter Web Development Bangalore',
      desc: 'Our Flutter Web Development Bangalore services help businesses extend Flutter applications to responsive web platforms. We develop web applications for SaaS dashboards, admin panels and business management systems using Flutter\'s shared development architecture.',
    },
    {
      h3: 'Flutter State Management',
      desc: 'Our custom Flutter app development includes state management using Riverpod, BLoC and Provider based on application requirements. We follow structured coding practices to create testable components and maintainable application logic.',
    },
    {
      h3: 'Flutter App API and Third-Party Integrations',
      desc: 'Our Flutter mobile app development services include Razorpay, Stripe, Firebase, Google Maps, social login, SMS OTP, REST APIs and WebSocket integrations. We connect applications with backend systems and third-party services based on business requirements.',
    },
  ],
  h2Why: 'Why Choose Our Flutter App Development Company in Bangalore?',
  why: [
    {
      n: '01',
      h3: 'Bangalore-Based Flutter Development Team',
      body: 'Our Flutter app developers work from our Bengaluru office, allowing clients to discuss requirements, review application interfaces and test apps on compatible Android and iOS devices.',
    },
    {
      n: '02',
      h3: 'Cross-Platform Mobile App Development',
      body: "We use Flutter and Dart to develop Android and iOS applications through a shared codebase, simplifying development and ongoing maintenance.",
    },
    {
      n: '03',
      h3: 'In-House Flutter Developers',
      body: 'Our Flutter App Development Company in Bangalore handles projects through an in-house team of developers, UI designers and QA specialists without outsourcing.',
    },
    {
      n: '04',
      h3: 'Complete Flutter App Development Solutions',
      body: 'We provide UI/UX design, Flutter development, Node JS backend development, REST APIs, database integration and deployment services.',
    },
    {
      n: '05',
      h3: 'Fixed Pricing and Project Scope',
      body: 'Our Flutter App Development Company in Bangalore provides fixed-price quotations based on agreed features, integrations and development requirements.',
    },
    {
      n: '06',
      h3: 'Experience Across 2500+ Projects',
      body: 'With 2500+ projects delivered and a 4.9-star Google rating, our team has experience developing digital solutions for ecommerce, logistics, healthcare, fintech and enterprise businesses.',
    },
  ],
  techStack: ['Flutter', 'Dart', 'Riverpod', 'BLoC', 'Firebase', 'REST APIs', 'Google Play Console', 'App Store Connect'],
  h2Tech: 'Flutter App Development Technology Stack',
  h2Faq: 'Flutter App Development - Frequently Asked Questions',
  faqs: [
    {
      q: 'Which is the best Flutter App Development Company in Bangalore?',
      a: "Nakshatra Namaha Creations is a Flutter App Development Company in Bangalore providing custom Android, iOS and web applications, dedicated developers, API integrations and app deployment with fixed-price quotations.",
    },
    {
      q: 'Do you develop cross-platform apps using Flutter?',
      a: 'Yes. Our Flutter app development services support Android and iOS applications using a shared Dart codebase, with platform-specific adjustments where required.',
    },
    {
      q: 'Can I hire dedicated Flutter developers from NNC?',
      a: 'Yes. You can hire our Flutter App Developers for project-based development or monthly retainers, with regular progress updates and code reviews.',
    },
    {
      q: 'Do you offer Flutter web development in Bangalore?',
      a: 'Yes. Our Flutter web development services include responsive web applications, SaaS dashboards, admin panels and business platforms.',
    },
    {
      q: 'How much does Flutter app development cost in Bangalore?',
      a: 'Flutter App Development Cost in Bangalore depends on application features, UI/UX design, integrations and backend requirements. We provide fixed-price quotations based on project scope.',
    },
    {
      q: 'How long does Flutter app development take?',
      a: 'The timeline depends on application complexity, number of screens, integrations and testing requirements. Our team provides an estimated schedule after reviewing the project.',
    },
    { q: 'Do you provide Flutter app maintenance and support?', a:'Yes. Our Flutter app development services include debugging, application updates, performance improvements and post-launch support based on agreed requirements.'},
    { q: 'Do you have a Flutter development office in Bangalore?', a: 'Yes. Our Bengaluru head office is located at Darshan Plaza, 1st Floor, Channasandra, Bengaluru – 560 098. Clients can contact our team for consultations and project discussions.'}
  ],
}

export default function FlutterAppDevelopmentBangalorePage() {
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

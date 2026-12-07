import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'iOS and Android App Development Company in Bangalore',
  description: 'iOS and Android App Development Company in Bangalore offering Swift, Kotlin, Flutter and React Native apps with fixed pricing and source code ownership.',
  alternates: { canonical: `${SITE.url}/ios-android-app-development` },
  keywords: 'ios android app development bangalore, native app development, swift app development, kotlin app development, cross platform mobile app',
  openGraph: {
    title: 'iOS and Android App Development Company in Bangalore',
    description: 'iOS and Android App Development Company in Bangalore offering Swift, Kotlin, Flutter and React Native apps with fixed pricing and source code ownership.',
    url: `${SITE.url}/ios-android-app-development`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'iOS & Android App Development NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'iOS and Android App Development',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'India',
  description: 'iOS and Android App Development Company in Bangalore offering Swift, Kotlin, Flutter and React Native apps with fixed pricing and source code ownership.',
  url: `${SITE.url}/ios-android-app-development`,
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'iOS & Android Apps', item: `${SITE.url}/ios-android-app-development` },
  ],
}

const data = {
  badge: 'iOS & Android Apps',
  h1: 'iOS and Android App Development',
  h1Accent: 'Company in Bangalore',
  lead: 'Custom Native and Cross-Platform Mobile Apps',
  tagline: 'Looking for a reliable iOS and Android App Development Company in Bangalore? Nakshatra Namaha Creations provides custom mobile app development services for startups, SMEs and enterprises.',
  desc: 'As an experienced iOS and Android App Development Company in Bangalore, we develop native iOS applications using Swift and native Android apps using Kotlin, along with cross-platform solutions using React Native and Flutter. Our services include UI/UX design, API integration, offline functionality, payment integration and app store deployment. We deliver scalable mobile applications with fixed pricing, complete source code ownership and an experienced in-house development team.',
  stat1: '150+',
  stat1Label: 'Mobile Apps Delivered',
  serviceName: 'iOS and Android app development',
  h2Features: 'iOS and Android App Development Services in Bangalore',
  featuresIntro:
    'Nakshatra Namaha Creations is a professional iOS and Android App Development Company in Bangalore providing custom applications for businesses across different industries. Our mobile app development services include native development, cross-platform applications, offline functionality, authentication, payment integration and app store deployment.',
  features: [
    { h3: 'Native iOS App Development Using Swift', desc: 'Our Native iOS App Development services use Swift and SwiftUI to build responsive iPhone applications. We develop custom iOS apps with supported Apple technologies such as ARKit, HealthKit, Core ML and widgets for advanced functionality and platform integration.' },
    { h3: 'Native Android App Development Using Kotlin', desc: 'Our Native Android App Development services use Kotlin and Jetpack Compose to create reliable Android applications. We build Android apps with support for Wear OS, background services and device-specific functionality based on project requirements.' },
    { h3: 'Cross Platform App Development', desc: 'Our Cross Platform App Development services use React Native and Flutter to build Android and iOS applications with shared codebases. This approach simplifies application development, updates and maintenance while supporting consistent experiences across both platforms.' },
    { h3: 'Offline-First Mobile App Development', desc: 'Our Custom Mobile App Development services include local data storage, offline access and synchronisation when connectivity returns. These features are suitable for field service, logistics and business applications operating in areas with limited internet connectivity.' },
    { h3: 'Push Notification Integration', desc: 'We integrate Firebase Cloud Messaging (FCM) and Apple Push Notification service (APNs) for application notifications. Features include user-level notifications, audience targeting and in-app notification centres to support customer communication.' },
    { h3: 'Biometric and Social Login Integration', desc: 'Our mobile applications support Face ID, Touch ID, fingerprint authentication, Google login, Apple login and phone OTP verification. We implement suitable authentication options based on platform support and application requirements.' },
    { h3: 'Mobile App Payment Gateway Integration', desc: 'Our iOS and Android App Development services include Razorpay, UPI, Stripe and supported in-app purchase integrations. We configure payment functionality according to the application\'s business model and applicable Apple and Google payment policies.' },
    { h3: 'Mobile App Analytics and Crash Reporting', desc: 'We integrate Firebase Analytics, Mixpanel and Crashlytics to monitor application usage, engagement and crashes. These tools help businesses understand user behaviour and identify application performance issues.' },
    { h3: 'Play Store and App Store Submission', desc: 'Our Android App Development and iOS App Development services include application publishing support. We assist with release builds, code signing, store screenshots, metadata, App Store Optimisation (ASO), testing and submission to Google Play and the Apple App Store.' },
  ],
  h2Why: 'Why Choose Our iOS and Android App Development Company in Bangalore?',
  why: [
    { n: '01', h3: 'Native and Cross-Platform Development Expertise', body: 'Our team recommends native Swift and Kotlin development for applications requiring deeper platform integration, and React Native or Flutter where shared-codebase development is suitable We select technologies based on application functionality, performance requirements and project scope.' },
    { n: '02', h3: 'Regular App Builds and Testing', body: 'We provide regular TestFlight and APK builds during development, allowing clients to review features and test applications on compatible iOS and Android devices.' },
    { n: '03', h3: 'Experienced In-House Mobile App Developers', body: 'Our iOS and Android App Development Company in Bangalore has 35+ in-house specialists working across development, design and quality assurance. Our Mobile App Developers in Bangalore manage projects without outsourcing.' },
    { n: '04', h3: 'Complete Mobile App Development Solutions', body: 'We provide React Native App Development, Flutter App Development, native development, UI/UX design, Node JS backend development, API integration and deployment services. Our team handles frontend and backend development through a coordinated project workflow.' },
    { n: '05', h3: 'Fixed Pricing and Defined Project Scope', body: 'Our iOS and Android App Development Company in Bangalore provides fixed-price quotations based on agreed features, integrations and development requirements. Clients receive a proposed project scope and timeline before development begins.' },
    { n: '06', h3: 'Experience Across 150+ Mobile Applications', body: 'With 150+ mobile apps delivered, our team has experience building applications for ecommerce, healthcare, fintech, education, logistics and on-demand services. We focus on reliable functionality, maintainable code and user-friendly mobile experiences.' },
  ],
  techStack: ['Swift', 'Kotlin', 'React Native', 'Flutter', 'Node JS', 'Firebase', 'Razorpay', 'AWS'],
  h2Tech: 'iOS and Android App Development Technology Stack',
  h2Faq: 'iOS and Android App Development - Frequently Asked Questions',
  faqs: [
    { q: 'What does an iOS and Android App Development Company in Bangalore do?', a: 'An iOS and Android App Development Company in Bangalore develops native and cross-platform mobile applications for businesses. Services include UI/UX design, app development, API integration, payment gateways, testing and app store deployment.' },
    { q: 'Should I choose native or cross-platform mobile app development?', a: 'Native development using Swift or Kotlin is suitable for applications requiring deep platform integration. Cross-platform development using React Native or Flutter is suitable for many business applications that benefit from a shared codebase.' },
    { q: 'How much does iOS and Android app development cost in Bangalore?', a: 'Mobile App Development Cost in Bangalore depends on application complexity, features, design, backend integration and platform requirements. Nakshatra Namaha Creations provides fixed-price quotations based on the agreed project scope.' },
    { q: 'How long does mobile app development take?', a: 'Development time depends on application features, number of screens, integrations and testing requirements. Our team provides a project timeline after reviewing your requirements.' },
    { q: 'Do you handle Play Store and App Store submissions?', a: 'Yes. Our Mobile App Development Services include release builds, code signing, app listings, screenshots, metadata and submission support. Final publication depends on Apple and Google\'s review and approval processes.' },
    { q: 'Do you offer iPhone and Android application development?', a: 'Yes. Our iPhone App Development and Android Application Development services include native and cross-platform applications with backend and third-party integrations.' },
    { q: 'Do you provide mobile app maintenance after launch?', a: 'Yes. We provide post-launch support, debugging, performance improvements and application updates based on agreed maintenance requirements.'},
    { q: 'Will I own the source code of my mobile application?', a: 'Yes. Nakshatra Namaha Creations provides source code ownership for custom-developed application components according to the agreed project terms. Third-party services, APIs and licensed technologies remain subject to their respective provider agreements.'}
  ],
}

export default function IosAndroidAppPage() {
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

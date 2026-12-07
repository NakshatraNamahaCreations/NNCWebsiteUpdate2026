import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'On Demand App Development Company in Bangalore',
  description: 'On Demand App Development Company in Bangalore building customer, partner and admin apps with GPS tracking, booking and payment integration.',
  alternates: { canonical: `${SITE.url}/on-demand-service-apps` },
  keywords: 'On Demand App Development Services, On Demand Service App Development, Home Service App Development, Service Booking App Development, Delivery App Development, Service Marketplace App Development, Urban Company Like App Development, On Demand Mobile App Development, React Native App Development, Flutter App Development',
  openGraph: {
    title: 'On Demand App Development Company in Bangalore',
    description: 'On Demand App Development Company in Bangalore building customer, partner and admin apps with GPS tracking, booking and payment integration.',
    url: `${SITE.url}/on-demand-service-apps`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'On-demand Service App Development NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'On-demand Service App Development',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'India',
  description: 'On Demand App Development Company in Bangalore building customer, partner and admin apps with GPS tracking, booking and payment integration.',
  url: `${SITE.url}/on-demand-service-apps`,
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'On-demand Service Apps', item: `${SITE.url}/on-demand-service-apps` },
  ],
}

const data = {
  badge: 'On-demand Service Apps',
  h1: 'On Demand App Development',
  h1Accent: 'Company in Bangalore',
  lead: 'Custom On-Demand Service Apps for Booking, Delivery and Service Marketplaces',
  tagline: 'Looking for a reliable On Demand App Development Company in Bangalore? Nakshatra Namaha Creations offers custom on demand app development services for home services, delivery businesses, ride-hailing platforms and service marketplaces.',
  desc: 'As an experienced On Demand App Development Company in Bangalore, we build customer apps, service partner apps and admin dashboards using React Native, Flutter and Node JS, featuring real-time GPS tracking, automated service matching, appointment scheduling, payment gateway integration and push notifications.\n \n From startups to established businesses managing online bookings, we deliver scalable on-demand mobile applications with fixed pricing, source code ownership and an experienced in-house development team.',
  stat1: '45+',
  stat1Label: 'On-demand Platforms Shipped',
  serviceName: 'on-demand service app development',
  h2Features: 'On Demand App Development Services for Your Business',
  featuresIntro:
    'Nakshatra Namaha Creations is a professional On Demand App Development Company in Bangalore providing complete mobile app solutions for service-based businesses and online marketplaces. Our on demand app development services include customer booking applications, service provider apps, admin dashboards and backend systems designed to manage bookings, service requests, payments and daily business operations.',
  features: [
    { h3: 'Customer App Development for iOS and Android', desc: 'We build user-friendly customer booking apps that allow customers to explore services, schedule appointments, track service partners and make secure payments. Our on-demand customer apps include service discovery, booking management, order tracking, payment options, ratings and reviews, creating a convenient experience from booking to service completion.' },
    { h3: 'Service Partner App Development', desc: 'Our service provider app development solutions help drivers, technicians and service professionals manage assigned jobs through a dedicated mobile application. Features include job notifications, booking acceptance or rejection, navigation, service status updates, earnings tracking and payout history. These functions help service partners manage daily work efficiently.' },
    { h3: 'Admin Dashboard Development', desc: 'We develop web-based admin panels for on-demand apps that provide centralised control over customers, service partners, bookings, payments and business operations. Administrators can manage service categories, pricing zones, partner availability, customer enquiries, disputes and operational reports from one dashboard.' },
    { h3: 'Real-Time GPS Tracking Integration', desc: 'Our GPS tracking app development solutions integrate location tracking through Google Maps API and related technologies. Customers can view the location of assigned service partners, while administrators can monitor active jobs and estimated arrival times when location permissions and connectivity are available.' },
    { h3: 'Automated Dispatch and Service Matching', desc: 'We develop on-demand service booking apps with automated dispatch and matching functionality. Service requests can be assigned based on partner location, availability, ratings and specialisation. This helps businesses coordinate service providers and manage bookings more efficiently.' },
    { h3: 'Payment Gateway and Wallet Integration', desc: 'Our on demand mobile app development services include payment integrations using Razorpay, UPI, cards, net banking and supported digital wallet options. We also develop partner earnings, commission management and payout workflows according to the business model and payment provider capabilities.' },
    { h3: 'Appointment Scheduling and Slot Booking', desc: 'Our service booking app development solutions support same-day bookings, advance appointments, service availability and time-slot management. Administrators can configure booking schedules, cancellation policies and rescheduling rules to manage appointments across different services and locations.' },
    { h3: 'Ratings, Reviews and Reporting', desc: 'We integrate customer feedback, service partner ratings, review moderation and reporting dashboards into on-demand applications. These features help businesses track customer satisfaction, review service performance and manage feedback through a centralised system.' },
    { h3: 'Push Notifications and SMS Integration', desc: 'Our on demand app development services support push notifications and SMS alerts for booking confirmations, service assignments, partner arrivals, payment updates and service completion. These notifications keep customers and service partners informed throughout the booking process, subject to notification permissions and messaging service availability.' },
  ],
  h2Why: 'Why Choose Our On-Demand App Development Company in Bangalore?',
  why: [
    { n: '01', h3: 'Complete On-Demand App Development Solutions', body: 'We develop customer apps, service partner apps, admin dashboards and backend systems as part of a connected service platform. Our team handles app interfaces, booking workflows, dispatch functionality and database integration, helping businesses manage their application development through one service provider.' },
    { n: '02', h3: 'Cross-Platform Mobile App Development', body: 'Our cross-platform app development services use React Native and Flutter to develop applications for Android and iOS through shared codebases. This approach can simplify development and ongoing maintenance while providing consistent application functionality across supported devices.' },
    { n: '03', h3: 'Indian Payment Gateway Integration', body: 'We integrate Razorpay, UPI and supported payment methods into on-demand service apps. Our development scope can include cash-on-service options, partner earnings, commission calculations and GST invoicing workflows based on business requirements.' },
    { n: '04', h3: 'Fixed Price and Defined Project Scope', body: 'Our On Demand App Development Company in Bangalore provides fixed-price quotations based on clearly defined application requirements. The project scope covers agreed features, integrations and platform requirements, helping businesses plan development costs before the project begins.' },
    { n: '05', h3: 'Regular App Testing and Development Updates', body: 'We provide regular APK and TestFlight builds during development so clients can review application screens, test booking flows and share feedback on actual devices. This approach supports ongoing communication and helps identify necessary improvements before launch.' },
    { n: '06', h3: 'Experienced In-House App Developers', body: 'With 35+ in-house specialists and 45+ on-demand platforms shipped, our team has experience developing applications for home services, grocery delivery, laundry services, salon-at-home bookings, car washing, ride-hailing and B2B service marketplaces. We focus on delivering applications that support practical business operations and long-term maintenance.' },
  ],
  techStack: ['React Native', 'Flutter', 'Node JS', 'MongoDB', 'PostgreSQL', 'Google Maps API', 'Razorpay', 'Firebase', 'Socket.io', 'AWS'],
  h2Tech: 'Technologies We Use for On Demand App Development',
  h2Faq: 'On Demand App Development - Frequently Asked Questions',
  faqs: [
    { q: ' What does an On Demand App Development Company in Bangalore do?', a: 'An On Demand App Development Company in Bangalore develops customer apps, service partner apps and admin dashboards with booking management, payment integration and real-time service tracking.' },
    { q: 'How much does on demand app development cost in Bangalore?', a: 'The cost depends on application complexity, booking features, payment integrations, GPS tracking and backend requirements. We provide fixed-price quotations based on your project scope.' },
    { q: 'How long does it take to develop an on-demand service app?', a: 'The development timeline depends on application complexity, user roles, integrations and testing requirements. We provide a project timeline based on your requirements.' },
    { q: 'Do I need separate customer, service partner and admin apps?', a: 'It depends on your business model. Some businesses require only a customer app and admin dashboard, while service marketplaces may need a dedicated service partner app.' },
    { q: 'Can you develop an on-demand app for multiple cities and service zones?', a: 'Yes. Our custom on demand app development services support multi-city operations, location-specific service availability, partner assignments, pricing zones and booking management.' },
    { q: 'How does real-time GPS tracking work in an on-demand application?', a: 'Real-time GPS tracking uses device location services, mapping APIs and backend communication to track service partners and active bookings, subject to connectivity and device permissions.' },
    { q: 'Can you integrate Razorpay, UPI and partner payouts into my app?', a: 'Yes. We integrate Razorpay, UPI, cards and net banking, along with commission calculations, partner earnings reports and payout workflows, subject to payment provider capabilities.'},
    { q: 'Will I own the source code of my on-demand service app?', a: 'Yes. Nakshatra Namaha Creations provides source code ownership for custom-developed applications as per agreed project terms. Third-party APIs and licensed services follow their respective provider agreements.'}
  ],
}

export default function OnDemandServiceAppsPage() {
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

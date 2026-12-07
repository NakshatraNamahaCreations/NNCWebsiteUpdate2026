import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Progressive Web App Development Company Bangalore',
  description: 'Progressive Web App Development Company in Bangalore offering custom PWAs with offline access, push notifications and responsive design. Get a free quote.',
  alternates: { canonical: `${SITE.url}/progressive-web-app-development` },
  keywords: 'progressive web app development company bangalore, pwa development india, pwa developer bangalore, next js pwa development, installable web app development',
  openGraph: {
    title: 'Progressive Web App Development Company Bangalore',
    description: 'Progressive Web App Development Company in Bangalore offering custom PWAs with offline access, push notifications and responsive design. Get a free quote.',
    url: `${SITE.url}/progressive-web-app-development`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Progressive Web App Development NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Progressive Web App Development',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'India',
  description: 'Progressive Web App Development Company in Bangalore offering custom PWAs with offline access, push notifications and responsive design. Get a free quote.',
  url: `${SITE.url}/progressive-web-app-development`,
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Progressive Web App Development', item: `${SITE.url}/progressive-web-app-development` },
  ],
}

const data = {
  badge: 'Progressive Web App Development',
  h1: 'Progressive Web App Development',
  h1Accent: 'Company in Bangalore',
  lead: 'The Best of Web and Mobile in One Application',
  tagline: "Looking for a reliable Progressive Web App Development Company? Nakshatra Namaha Creations builds fast, responsive and installable PWAs using React JS, Next JS and modern web technologies.",
  desc: "As an experienced Progressive Web App Development Company in Bangalore, we develop custom PWAs with offline access, push notifications on supported devices and seamless mobile experiences. Our PWA development services offer fixed pricing, source code ownership and dedicated in-house expertise. ",
  stat1: '30+',
  stat1Label: 'PWAs Delivered',
  serviceName: 'progressive web app development',
  h2Features: 'Progressive Web App Development Services for Modern Businesses',
  featuresIntro:
    'At Nakshatra Namaha Creations, our Progressive Web App Development Company builds custom web applications designed for speed, accessibility and user engagement. Our PWA development services combine responsive web design with features such as offline access, browser-based installation, push notifications and device integrations, depending on platform compatibility.',
  features: [
    { h3: 'Installable Progressive Web Apps', desc: 'Our custom PWA development solutions allow users to install supported web applications directly from their browsers. Customers can add your application to their home screen without a traditional app store download, making it easier to access your services.' },
    { h3: 'Offline Web App Development', desc: "We develop offline-ready Progressive Web Apps using service workers and caching technologies. Frequently accessed pages and selected application data can remain available without an active internet connection, helping users continue supported activities during connectivity interruptions." },
    { h3: 'Push Notification Integration', desc: 'Our push notification web app development services help businesses share updates, alerts and reminders with users. Web push notifications are supported on compatible browsers and installed applications, including eligible Home Screen web apps on iOS 16.4 and later, with user permission.' },
    { h3: 'App-Shell Architecture', desc: 'We build PWAs with app-shell architecture to deliver faster navigation and responsive user interfaces. Essential interface components can load independently of changing content, creating a smoother experience when users revisit the application.' },
    { h3: 'Offline Data Storage and Synchronisation', desc: 'Our PWA development services support local data storage and synchronisation strategies. Forms and selected user actions can be stored while offline and submitted when connectivity returns. Synchronisation methods are designed according to browser compatibility and application requirements.' },
    { h3: 'Device API Integration', desc: 'We develop web applications that can access supported device features such as cameras, geolocation and file handling. These integrations help businesses build interactive applications while reducing the need for platform-specific native development.' },
    { h3: 'Mobile-Responsive and Touch-Optimised Design', desc: 'Our mobile-friendly Progressive Web Apps feature responsive layouts, intuitive navigation, touch-friendly controls and optimised screen sizes. Each application is designed for convenient use across supported Android, iOS, tablet and desktop environments.' },
    { h3: 'PageSpeed and PWA Performance Optimisation', desc: "Our Progressive Web App Development Company focuses on loading performance, efficient resource management and responsive interfaces. We use PageSpeed Insights and Lighthouse performance audits alongside separate checks for PWA installation, offline functionality and browser compatibility." },
    { h3: 'Single Codebase for Multiple Platforms', desc: 'Our cross-platform web app development approach uses a shared codebase for web, mobile and desktop experiences. This simplifies updates, reduces duplicated development work and makes ongoing maintenance more manageable.' },
  ],
  h2Why: 'Why Choose Our Progressive Web App Development Company in Bangalore?',
  why: [
    { n: '01', h3: 'Efficient Development with a Single Codebase', body: 'Our Progressive Web App developers use Next JS and React JS to develop applications for multiple devices. A shared web codebase can reduce development complexity compared with maintaining separate native applications where the required functionality is supported by browsers.' },
    { n: '02', h3: 'Direct Deployment Without Mandatory App Store Approval', body: 'Progressive Web Apps can be deployed through a website URL without mandatory Play Store or App Store submission. Businesses can release web updates directly, making application maintenance and feature improvements more flexible.' },
    { n: '03', h3: 'Easy Browser-Based Installation', body: 'Users can access your PWA through a URL and add it to their home screen on compatible devices. This simplifies access and reduces the need for a traditional application download.' },
    { n: '04', h3: 'Cost-Effective PWA Development', body: 'Our custom Progressive Web App development services help businesses avoid unnecessary duplication of platform-specific development. With one web codebase, suitable applications can be easier to maintain and update across supported devices.' },
    { n: '05', h3: 'SEO-Friendly Web Applications', body: "We develop SEO-friendly Progressive Web Apps with crawlable content, appropriate rendering, structured metadata and performance optimisation. Publicly accessible pages can be optimised for Google Search, helping potential customers discover your business online." },
    { n: '06', h3: 'Experienced In-House Development Team', body: "With 35+ in-house specialists and 30+ PWAs delivered, our team manages design, development and testing without outsourcing. We focus on reliable project execution, fixed-price quotations and long-term maintainability." },
  ],
  techStack: ['Next JS', 'React JS', 'Service Workers', 'Web App Manifest', 'Workbox', 'Node JS', 'MongoDB', 'AWS', 'Push API', 'IndexedDB'],
  h2Tech: 'Technologies We Use for Progressive Web App Development',
  h2Faq: 'Progressive Web App Development - Frequently Asked Questions',
  faqs: [
    { q: 'What does a Progressive Web App Development Company do?', a: 'A Progressive Web App Development Company designs and develops web applications that combine website accessibility with mobile app-like capabilities. These applications can support offline access, browser-based installation, responsive interfaces and push notifications on compatible devices.' },
    { q: 'How much does Progressive Web App development cost in Bangalore?', a: "PWA development costs depend on application complexity, design requirements, backend integrations, offline functionality and other features. Nakshatra Namaha Creations provides fixed-price quotations based on the project scope." },
    { q: 'Can a Progressive Web App replace a native mobile application?', a: "A PWA can be a suitable alternative for businesses that primarily need web-based services, responsive interfaces, offline access and supported device features. Applications requiring advanced native functionality may still benefit from Android or iOS app development." },
    { q: 'Do Progressive Web Apps work on iPhones and iOS devices?', a: "Yes. Progressive Web Apps work on supported iOS browsers and can be added to the Home Screen. Features vary by iOS version and browser. For example, web push notifications are available for eligible Home Screen web apps on iOS 16.4 and later with user permission." },
    { q: 'Can users install a PWA without visiting an app store?', a: "Yes. Users can access a PWA through its website URL and install it using supported browser features. The installation process differs between Android, iOS and desktop browsers, but traditional app store submission is not mandatory for web distribution." },
    { q: 'What is the difference between a PWA and a mobile website?', a: "A mobile website is designed for responsive browsing on smartphones. A Progressive Web App can provide additional functionality such as installation, offline caching, app-like navigation and push notifications, depending on the device and browser." },
    { q: 'Can NNC develop the backend and APIs for my PWA?', a: 'Yes. Our PWA development services include backend development and API integrations using technologies such as Node JS and MongoDB. These solutions support application data management and communication between the frontend and backend.'},
    { q: 'Are Progressive Web Apps SEO-friendly?', a: 'Yes. Progressive Web Apps can be optimised for search engines when they use crawlable content, suitable rendering methods, relevant metadata and efficient page performance. We use Next JS and modern SEO practices to support the visibility of publicly accessible PWA pages.'}
  ],
}

export default function ProgressiveWebAppDevelopmentPage() {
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

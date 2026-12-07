import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'CMS Development Company in Bangalore | NNC',
  description: 'CMS Development Company in Bangalore offering custom CMS, WordPress and headless CMS solutions. Build fast, SEO-friendly content platforms with NNC.',
  alternates: { canonical: `${SITE.url}/cms-content-platforms` },
  keywords: 'cms development services, cms website development, custom cms development, headless cms development, wordpress development, cms website development company, content management system development, strapi cms development, sanity cms development, seo-friendly cms website development, cms development company in bangalore',
  openGraph: {
    title: 'CMS Development Company in Bangalore | NNC',
    description: 'CMS Development Company in Bangalore offering custom CMS, WordPress and headless CMS solutions. Build fast, SEO-friendly content platforms with NNC.',
    url: `${SITE.url}/cms-content-platforms`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'CMS Development NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'CMS Development Company in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'India',
  description: 'CMS Development Company in Bangalore offering custom CMS, WordPress and headless CMS solutions. Build fast, SEO-friendly content platforms with NNC.',
  url: `${SITE.url}/cms-content-platforms`,
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'CMS & Content Platforms', item: `${SITE.url}/cms-content-platforms` },
  ],
}

const data = {
  badge: 'CMS & Content Platforms',
  h1: 'CMS Development Company ',
  h1Accent: 'in Bangalore',
  lead: 'Custom CMS, Headless CMS & Content Platform Development Services',
  tagline: 'Looking for a reliable CMS Development Company in Bangalore to manage and publish your website content efficiently? Nakshatra Namaha Creations provides professional CMS development services, including headless CMS development, custom WordPress development and fully customised content management platforms for businesses, publishers and marketing teams.',
  desc: 'As an experienced CMS Development Company in Bangalore, we build fast, secure and SEO-friendly content management systems using Next JS, Strapi, Sanity, WordPress and Node JS. Our custom CMS development solutions help businesses manage website content, control user access, automate publishing workflows and maintain multiple websites from an easy-to-use dashboard. From business websites and content portals to enterprise CMS platforms, we deliver scalable solutions with PageSpeed 90+ performance, fixed pricing and complete source code ownership.',
  stat1: '40+',
  stat1Label: 'CMS Platforms Delivered',
  statsHeading: 'Trusted CMS Development Experts in Bangalore',
  trustPoints: [
    'PageSpeed 90+ Guaranteed',
    'Complete Source Code Ownership',
    'Fixed Price',
    'Zero Outsourcing',
  ],
  serviceName: 'CMS and content platform development',
  h2Features: 'Custom CMS Development Services for Business Websites',
  featuresIntro:
    'Nakshatra Namaha Creations is a professional CMS Development Company in Bangalore providing complete content management system development services for businesses that need flexible, user-friendly and scalable digital platforms. Our CMS website development services include content publishing tools, SEO management, user permissions, media handling and third-party integrations. Every CMS platform is designed to simplify content updates and reduce dependency on developers.',
  features: [
    { h3: 'Headless CMS Development', desc: 'Our headless CMS development services use Strapi, Sanity and Contentful with Next JS frontends to build flexible, high-performance content platforms. Businesses can manage content centrally and deliver it across websites, mobile applications and other digital channels through API-based integrations.' },
    { h3: 'Custom WordPress Development', desc: 'We provide custom WordPress development services with fully customised themes, plugins and content management functionality. Our WordPress CMS solutions help businesses manage pages, blogs, media and website content without relying on complicated page builders or pre-designed templates.' },
    { h3: 'Role-Based Content Publishing Workflow', desc: 'Our custom CMS development services include role-based access for writers, editors, reviewers and administrators. Businesses can manage content drafts, approvals, scheduled publishing and user permissions through a centralised content management dashboard.' },
    { h3: 'Rich Content Editor', desc: 'We build content management systems with flexible block-based editors, allowing teams to create and update pages using text, images, galleries, videos, code blocks and customised content components. The editor follows your brand design while simplifying everyday content management.' },
    { h3: 'SEO-Friendly CMS Website Development', desc: 'Our SEO-friendly CMS development services include editable meta titles, meta descriptions, canonical URLs, Open Graph tags and structured data settings. Marketing teams can manage important on-page SEO elements directly from the CMS dashboard without requiring developer assistance.' },
    { h3: 'Media Library and CDN Integration', desc: 'Our CMS website development solutions include organised media libraries, image optimisation, lazy loading and CDN delivery. Businesses can manage images and other media files efficiently while supporting faster loading speeds and better website performance.' },
    { h3: 'Multi-Site and Multi-Language CMS Development', desc: 'We provide multi-language CMS development and multi-site content management solutions for businesses operating across multiple brands, regions and languages. Content teams can manage translations, regional content and multiple websites through a centralised administration system.' },
    { h3: 'API-First CMS Development', desc: 'Our API-first CMS development services allow businesses to access and distribute content through JSON APIs. This supports integration with mobile apps, third-party platforms, digital displays and other applications that require consistent content delivery.' },
    { h3: 'CMS Analytics and Content Insights', desc: 'We develop content management platforms with analytics and reporting dashboards that help businesses monitor website traffic, content engagement and publishing performance. These insights help marketing and editorial teams make informed content decisions.' },
  ],
  h2Why: 'Why Choose Our CMS Development Company in Bangalore?',
  why: [
    { n: '01', h3: 'Custom Headless and Traditional CMS Solutions', body: 'We develop both traditional and headless content management systems based on your business needs. Our team recommends WordPress for familiar content management workflows and Strapi or Sanity for performance-focused, multi-channel content platforms.' },
    { n: '02', h3: 'Easy Content Management Without Developers', body: 'Our CMS development services allow content teams to create, edit, schedule and publish website content independently. Every CMS project includes documentation and a training session to help your team manage content confidently.' },
    { n: '03', h3: 'PageSpeed 90+ Performance Guarantee', body: 'Our CMS Development Company in Bangalore builds performance-focused websites using Next JS, image optimisation, static generation and caching techniques. PageSpeed 90+ is included as a defined performance commitment for applicable projects.' },
    { n: '04', h3: 'Fixed Pricing and Clear Project Scope', body: 'We provide custom CMS website development services with clearly defined project scope and fixed pricing. Businesses receive transparent quotations before development begins, helping them plan their CMS investment without unexpected project costs.' },
    { n: '05', h3: 'Experienced In-House CMS Developers', body: 'Our team includes 35+ in-house specialists across development, UI design and quality assurance. Every CMS website development project is handled by our internal team without outsourcing or white-labelling.' },
    { n: '06', h3: 'Experience Across 40+ CMS Platforms', body: 'With 40+ CMS platforms delivered, our CMS Development Company in Bangalore has experience building content-focused solutions for news websites, D2C brands, corporate knowledge bases and documentation portals.' },
  ],
  techStack: ['Next JS', 'Strapi', 'Sanity', 'WordPress', 'Node JS', 'MongoDB', 'PostgreSQL', 'Cloudinary'],
  h2Tech: 'Technologies We Use for CMS Website Development',
  h2Faq: 'Frequently Asked Questions About CMS Development',
  faqs: [
    { q: 'What does a CMS Development Company in Bangalore do?', a: 'A CMS Development Company in Bangalore designs and develops content management systems that allow businesses to create, edit, organise and publish website content without advanced technical knowledge. These solutions include WordPress CMS, headless CMS and fully customised content management platforms.' },
    { q: 'What is the difference between a headless CMS and a traditional CMS?', a: 'A traditional CMS, such as WordPress, generally combines content management and website presentation in one platform. A headless CMS separates content management from the frontend and delivers content through APIs, making it suitable for websites, mobile apps and multiple digital channels.' },
    { q: 'How much does CMS website development cost in Bangalore?', a: 'The cost of CMS website development in Bangalore depends on platform selection, custom features, design requirements, integrations and content management complexity. Nakshatra Namaha Creations offers fixed-price quotations based on the project scope.' },
    { q: 'How long does it take to develop a custom CMS website?', a: 'The development timeline for a custom CMS website depends on the number of content types, user roles, publishing workflows, integrations and design requirements. Our team provides a defined project timeline after reviewing your requirements.' },
    { q: 'Can you migrate my existing WordPress or Drupal website?', a: 'Yes. We can assess existing WordPress or Drupal websites for migration to a new CMS platform. The migration scope can include content, media, URL mapping and necessary configurations based on the current website structure.' },
    { q: 'Do I need technical knowledge to manage CMS website content?', a: 'No. Our CMS development services focus on user-friendly administration dashboards that allow non-technical users to update pages, publish blogs, manage images and organise content. We also provide CMS training and documentation.' },
    { q: 'Will my CMS website be SEO-friendly and mobile-responsive?', a: 'Yes. We develop SEO-friendly CMS websites with responsive layouts, editable metadata, canonical URL controls, schema markup support and performance optimisation. Our approach helps businesses maintain important SEO elements through their content management dashboard.' },
    { q: 'Will I own the source code of my custom CMS website?', a: 'Yes. Nakshatra Namaha Creations provides source code ownership for custom-developed components according to the agreed project scope. Any third-party platform licences or proprietary services remain subject to their respective terms.' },
  ],
}

export default function CMSContentPlatformsPage() {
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

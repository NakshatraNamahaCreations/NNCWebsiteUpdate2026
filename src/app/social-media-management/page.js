import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Social Media Management Agency in Bangalore | NNC',
  description: 'Social Media Management Agency in Bangalore offering Instagram, Facebook, LinkedIn and YouTube management, reels, content creation and reporting.',
  alternates: { canonical: `${SITE.url}/social-media-management/` },
  keywords: 'social media management agency in bangalore, social media management services in bangalore, social media marketing agency in bangalore, social media marketing services, social media management company in bangalore, instagram management services, facebook page management, linkedin marketing services, youtube channel management, social media content creation, social media content calendar, instagram reels marketing, social media post design, linkedin personal branding, social media caption writing, community management services, social media hashtag research, social media video production, social media analytics and reporting',
  openGraph: {
    title: 'Social Media Management Agency in Bangalore | NNC',
    description: 'Social Media Management Agency in Bangalore offering Instagram, Facebook, LinkedIn and YouTube management, reels, content creation and reporting.',
    url: `${SITE.url}/social-media-management/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Social Media Management Agency in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Social Media Management Agency in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Social Media Management Agency in Bangalore offering Instagram, Facebook, LinkedIn and YouTube management, reels, content creation and reporting.',
  url: `${SITE.url}/social-media-management/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Social Media Management Agency in Bangalore', item: `${SITE.url}/social-media-management/` },
  ],
}

const data = {
  badge: 'Social Media Management Agency in Bangalore',
  h1: 'Social Media Management Agency ',
  h1Accent: ' in Bangalore',
  lead: 'Professional Social Media Management for Business Growth',
  tagline: 'Looking for a reliable Social Media Management Agency in Bangalore? Nakshatra Namaha Creations provides social media management services for startups, SMEs, established brands and business owners looking to improve their online presence.',
  desc: 'As an experienced Social Media Management Agency in Bangalore, we manage Instagram, Facebook, LinkedIn and YouTube accounts with content planning, creative design, Reels, carousels, captions, publishing and performance reporting. Our in-house team delivers customised social media strategies with consistent branding, planned content calendars and transparent monthly reporting.',
  stat1: '80+',
  stat1Label: 'Brands Managed',
  trustPoints: [
    'Instagram, Facebook, LinkedIn & YouTube Management',
    'In-House Content & Video Production',
    'Fixed Monthly Deliverables',
    'Zero Outsourcing',
  ],
  serviceName: 'social media management',
  h2Features: 'Social Media Management Services in Bangalore',
  featuresIntro: 'Nakshatra Namaha Creations is a professional Social Media Management Agency in Bangalore offering complete social media solutions for businesses and personal brands. Our Social Media Management Services in Bangalore include content strategy, graphic design, video production, platform management, community engagement and monthly performance reports.',
  features: [
    { h3: 'Monthly Social Media Content Calendar', desc: 'Our Social Media Content Calendar services help businesses plan posts, Reels, Stories and campaigns in advance. We prepare platform-specific content schedules and share them for client approval before publishing.' },
    { h3: 'Instagram Reels and Video Content', desc: 'Our Instagram Reels Marketing services include short-form video planning, editing and content creation for Instagram, YouTube Shorts and LinkedIn. Our in-house editors and motion designers produce videos aligned with your brand identity and content strategy.' },
    { h3: 'Carousel and Social Media Post Design', desc: 'Our Social Media Post Design services include branded carousels, infographics, promotional creatives and static posts. We create platform-specific visuals to maintain consistent branding and communicate important business information.' },
    { h3: 'LinkedIn Personal Branding and Thought Leadership', desc: "Our LinkedIn Marketing Services help founders, executives and businesses build a professional presence. We provide LinkedIn Personal Branding support through thought leadership posts, carousels and newsletters written to reflect the client's expertise and communication style." },
    { h3: 'Platform-Specific Social Media Caption Writing', desc: "Our Social Media Caption Writing services include captions tailored for Instagram, Facebook, LinkedIn and YouTube. We develop relevant messaging, keywords and calls to action based on each platform's audience and content format." },
    { h3: 'Social Media Community Management', desc: 'Our Community Management Services include monitoring comments, direct messages and brand mentions. We help businesses manage audience interactions and respond to enquiries according to agreed response guidelines.' },
    { h3: 'Hashtag Research and Social Media SEO', desc: 'Our Social Media Hashtag Research services focus on relevant industry hashtags, content keywords and audience search behaviour. We also optimise applicable LinkedIn and YouTube content for improved discoverability.' },
    { h3: 'Reel Scripting and Video Shoot Support', desc: 'Our Social Media Video Production services include Reel concepts, scripting, video editing and shoot coordination. We support founder-led videos, business promotional content and branded short-form videos through remote or on-site production arrangements.' },
    { h3: 'Social Media Analytics and Monthly Reporting', desc: 'Our Social Media Analytics and Reporting services track reach, engagement, follower growth and top-performing content. We provide monthly reports using platform insights and compatible Looker Studio dashboards to evaluate content performance.' },
  ],
  h2Why: 'Why Choose Our Social Media Management Agency in Bangalore?',
  whyIntro: 'As an experienced Social Media Management Agency in Bangalore, Nakshatra Namaha Creations combines content strategy, creative production and social media account management through one in-house team.',
  why: [
    { n: '01', h3: 'Social Media Strategy and Content Creation', body: 'Our Social Media Management Agency in Bangalore handles content planning, design, publishing and reporting. We develop platform-specific strategies based on your brand, target audience and communication goals.' },
    { n: '02', h3: 'In-House Reels and Video Production', body: 'Our Social Media Content Creation services include Instagram Reels, YouTube Shorts, LinkedIn videos and branded promotional content. Our in-house video editors and motion designers develop short-form content without outsourcing production.' },
    { n: '03', h3: 'Fixed Monthly Content Deliverables', body: 'We define the number of posts, Reels, Stories and other content deliverables based on the agreed monthly package. This provides clarity on content production, publishing schedules and approval requirements.' },
    { n: '04', h3: 'Transparent Social Media Performance Reporting', body: 'Our Social Media Management Company in Bangalore tracks reach, engagement, audience growth and content performance. We review platform insights to identify opportunities for improving future content.' },
    { n: '05', h3: 'Experienced In-House Creative Team', body: 'With 35+ in-house specialists, our team includes content writers, graphic designers, video editors and digital marketing professionals. Our Social Media Marketing Services are managed through coordinated planning and production workflows.' },
    { n: '06', h3: 'Experience Managing 80+ Brands', body: 'Our team has managed social media for 80+ brands across ecommerce, education, healthcare, real estate, B2B SaaS and personal branding. As a Social Media Marketing Agency in Bangalore, we develop content strategies tailored to different industries and business audiences.' },
  ],
  techStack: ['Instagram', 'Facebook', 'LinkedIn', 'YouTube', 'Buffer', 'Canva', 'Adobe Premiere Pro', 'Looker Studio'],
  h2Tech: 'Social Media Management Platforms and Tools',
  techIntro: 'Our Social Media Management Agency in Bangalore uses popular social platforms and creative tools to plan, publish and measure content.',
  h2Faq: 'Social Media Management - Frequently Asked Questions',
  faqs: [
    { q: 'What does a Social Media Management Agency in Bangalore do?', a: 'A Social Media Management Agency in Bangalore manages business social media accounts through content planning, creative design, publishing, audience engagement and reporting. These services help businesses maintain a consistent online presence across platforms such as Instagram, Facebook, LinkedIn and YouTube.' },
    { q: 'How much does social media management cost in Bangalore?', a: 'Social media management costs depend on the platforms, number of monthly posts, video requirements and community management services. Nakshatra Namaha Creations provides quotations based on the agreed monthly content deliverables and service scope.' },
    { q: 'How many posts and Reels do you create per month?', a: 'The number of posts, Reels, Stories and carousels depends on the selected social media management package. We define the content quantity, platform distribution and publishing schedule before starting the project.' },
    { q: 'Do you manage Instagram, Facebook, LinkedIn and YouTube?', a: 'Yes. Our Social Media Management Services in Bangalore include Instagram, Facebook, LinkedIn and YouTube management. We develop platform-specific content, captions and publishing strategies based on your business requirements.' },
    { q: 'Do you provide paid social media advertising?', a: 'Our social media management services focus on content planning, publishing and audience engagement. Nakshatra Namaha Creations also provides Facebook and Instagram advertising services, which can be included under a separately agreed advertising scope.' },
    { q: 'How does the social media content approval process work?', a: 'Our team prepares a monthly content calendar with proposed posts, designs, Reels and captions. The calendar is shared for review and approval before scheduled publishing.' },
    { q: 'Do business owners need to appear in social media videos?', a: 'No. We can create graphics, carousels, promotional videos and other content formats without requiring business owners to appear on camera. For founder-led content, we also provide Reel scripting and shoot support.' },
    { q: 'Who owns the social media accounts and content?', a: 'Businesses retain ownership of their Instagram, Facebook, LinkedIn and YouTube accounts. Content ownership and usage rights are defined in the agreed project terms, while third-party music, stock media and other licensed assets remain subject to their respective licences.' },
  ],
}

export default function SocialMediaManagementPage() {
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

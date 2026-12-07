import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Facebook and Instagram Ads Agency in Bangalore',
  description: 'Facebook and Instagram Ads Agency in Bangalore offering Meta Ads, lead generation, creative design, retargeting and conversion tracking. Get a free quote.',
  alternates: { canonical: `${SITE.url}/facebook-instagram-ads/` },
  keywords: 'facebook and instagram ads agency in bangalore, facebook ads agency in bangalore, instagram ads agency in bangalore, meta ads agency in bangalore, facebook advertising services, instagram advertising services, meta ads management services, facebook ads management, instagram ads management, social media advertising, meta lead generation ads, facebook lead generation ads, instagram marketing services, ecommerce facebook ads, meta ads campaign management, meta pixel integration, meta conversions api, facebook remarketing ads, instagram reels ads, whatsapp ads campaigns, meta ads cost in bangalore',
  openGraph: {
    title: 'Facebook and Instagram Ads Agency in Bangalore',
    description: 'Facebook and Instagram Ads Agency in Bangalore offering Meta Ads, lead generation, creative design, retargeting and conversion tracking. Get a free quote.',
    url: `${SITE.url}/facebook-instagram-ads/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Facebook and Instagram Ads Agency in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Facebook and Instagram Ads Agency in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Facebook and Instagram Ads Agency in Bangalore offering Meta Ads, lead generation, creative design, retargeting and conversion tracking.',
  url: `${SITE.url}/facebook-instagram-ads/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Facebook and Instagram Ads Agency in Bangalore', item: `${SITE.url}/facebook-instagram-ads/` },
  ],
}

const data = {
  badge: 'Facebook and Instagram Ads Agency in Bangalore',
  h1: 'Facebook and Instagram Ads Agency ',
  h1Accent: ' in Bangalore',
  lead: 'Meta Advertising Solutions That Generate Leads and Drive Sales',
  tagline: 'Looking for a reliable Facebook and Instagram Ads Agency in Bangalore? Nakshatra Namaha Creations provides professional Meta advertising services for startups, SMEs, ecommerce brands and service businesses.',
  desc: 'As an experienced Facebook and Instagram Ads Agency in Bangalore, we manage Facebook and Instagram campaigns focused on lead generation, customer engagement, online sales and app promotions. Our services include audience targeting, ad creatives, Meta Pixel integration, conversion tracking and campaign optimisation. We deliver customised Meta Ads strategies through an experienced in-house team, with transparent reporting and a focus on measurable business results.',
  stat1: '₹40Cr+',
  stat1Label: 'Meta Ad Spend Managed',
  trustPoints: [
    'Facebook & Instagram Advertising',
    'In-House Creative & Marketing Team',
    'Conversion Tracking & Analytics',
    'Transparent Campaign Management',
  ],
  serviceName: 'Facebook and Instagram advertising',
  h2Features: 'Facebook and Instagram Advertising Services in Bangalore',
  featuresIntro: 'Nakshatra Namaha Creations is a professional Facebook and Instagram Ads Agency in Bangalore offering Meta advertising solutions for businesses looking to improve brand visibility, generate leads and increase sales. Our Meta Ads Management Services include lead generation, ecommerce advertising, app promotions, creative development, remarketing and conversion tracking.',
  features: [
    { h3: 'Facebook and Instagram Lead Generation Campaigns', desc: 'Our Meta Lead Generation Ads help businesses collect enquiries through Instant Forms, WhatsApp conversations and landing pages. We create Facebook Lead Generation Ads with audience targeting, lead forms and campaign optimisation focused on relevant customer enquiries.' },
    { h3: 'Ecommerce and Catalogue Sales Advertising', desc: 'Our Ecommerce Facebook Ads services include product catalogue campaigns, dynamic product advertising and eligible Advantage+ sales campaigns. We help ecommerce brands promote products, reach potential customers and optimise campaigns for online purchases.' },
    { h3: 'Mobile App Install and Engagement Campaigns', desc: 'Our Meta Ads Campaign Management services include mobile app installation and engagement campaigns. We develop advertising strategies focused on app installs, registrations, purchases and supported in-app conversion events.' },
    { h3: 'In-House Ad Creative Design', desc: 'Our Facebook Advertising Services include static banners, carousel ads, videos, Reels and Stories created by our in-house design team. We also provide Instagram Reels Ads and creative variations to test different messages, visuals and calls to action.' },
    { h3: 'Advanced Audience Targeting and Retargeting', desc: 'Our Instagram Advertising Services include audience research, eligible lookalike audiences, interest targeting and remarketing strategies. We also manage Facebook Remarketing Ads to reconnect with eligible users who have previously interacted with your website or business.' },
    { h3: 'Meta Pixel and Conversions API Integration', desc: 'Our Meta Pixel Integration and Meta Conversions API services support website event tracking and server-side conversion measurement. We configure supported conversion events and deduplication to improve data quality while following applicable privacy and consent requirements.' },
    { h3: 'WhatsApp Lead Generation Ads', desc: 'Our WhatsApp Ads Campaigns help businesses connect with potential customers through click-to-WhatsApp advertising. We configure campaigns that direct eligible users to WhatsApp conversations for service enquiries, product information and customer communication.' },
    { h3: 'Meta Ads Landing Page Development', desc: 'Our Instagram Ads Management services can include campaign-specific landing pages with clear messaging, responsive designs and enquiry forms. These landing pages support lead generation by providing relevant information and straightforward calls to action.' },
    { h3: 'Meta Ads Performance Reporting', desc: 'Our Facebook Ads Management services include weekly reports and monthly performance reviews. We track advertising spend, leads, cost per lead, conversions and return on ad spend using Meta Ads Manager and supported analytics tools.' },
  ],
  h2Why: 'Why Choose Our Facebook and Instagram Ads Agency in Bangalore?',
  whyIntro: 'As an experienced Facebook and Instagram Ads Agency in Bangalore, Nakshatra Namaha Creations delivers Meta advertising campaigns with in-house creative expertise, audience targeting and performance-focused reporting.',
  why: [
    { n: '01', h3: 'Creative Design and Meta Ads Management Under One Roof', body: 'Our Facebook and Instagram Ads Agency in Bangalore combines advertising strategy, media buying, graphic design and video editing through one in-house team. We develop fresh creative variations to maintain campaign relevance and reduce ad fatigue.' },
    { n: '02', h3: 'Meta Pixel and Conversion Tracking Expertise', body: 'Our Meta Ads Agency in Bangalore provides Meta Pixel and Conversions API implementation with supported event tracking and deduplication. These integrations help businesses measure customer actions and analyse campaign performance more effectively.' },
    { n: '03', h3: 'Focus on Quality Leads and Conversions', body: 'Our Social Media Advertising strategies focus on relevant enquiries, conversions and customer acquisition rather than impressions alone. Where suitable lead feedback is available, we use it to assess lead quality and improve targeting.' },
    { n: '04', h3: 'Transparent Meta Ads Management Pricing', body: 'Our Facebook and Instagram Ads Agency in Bangalore provides clearly defined management fees based on campaign requirements. We offer fixed monthly retainers or agreed percentage-based pricing, with advertising budgets communicated separately.' },
    { n: '05', h3: 'Experienced In-House Marketing Specialists', body: 'With 35+ in-house specialists, our team handles Meta advertising, creative design, video editing and performance reporting without outsourcing. Our Instagram Ads Agency in Bangalore supports businesses with coordinated campaign planning and execution.' },
    { n: '06', h3: 'Meta Advertising Experience Across Industries', body: 'Our team has managed Meta advertising campaigns across ecommerce, fashion, education, real estate, healthcare and mobile applications. As a Facebook Ads Agency in Bangalore, we develop advertising strategies tailored to different audiences, campaign objectives and business requirements.' },
  ],
  techStack: ['Meta Ads Manager', 'Meta Pixel', 'Conversions API', 'WhatsApp Business', 'Google Analytics 4', 'Looker Studio', 'Meta Catalogue Manager', 'Server-side GTM'],
  h2Tech: 'Meta Ads Tools and Technologies',
  techIntro: 'Our Facebook and Instagram Ads Agency in Bangalore uses advertising and analytics tools to manage campaigns, track conversions and measure performance.',
  h2Faq: 'Facebook and Instagram Ads - Frequently Asked Questions',
  faqs: [
    { q: 'What does a Facebook and Instagram Ads Agency in Bangalore do?', a: 'A Facebook and Instagram Ads Agency in Bangalore creates, manages and optimises advertising campaigns across Facebook and Instagram. Services include audience targeting, creative design, lead generation, remarketing, conversion tracking and performance reporting.' },
    { q: 'How much does Facebook and Instagram advertising cost in Bangalore?', a: 'Meta Ads Cost in Bangalore depends on your industry, target audience, competition, campaign objective and advertising budget. Nakshatra Namaha Creations provides management quotations based on your requirements, with advertising spend charged separately.' },
    { q: 'What is the minimum advertising budget for Meta Ads?', a: 'The recommended budget depends on your campaign goals, audience size, target location and competition. Our team suggests a suitable starting budget after reviewing your business and advertising requirements.' },
    { q: 'How often do you create new Facebook and Instagram ad creatives?', a: 'Our Meta Ads Management Services include regular creative development and testing. We can provide weekly variations of static ads, carousels, Reels and Stories according to the agreed campaign scope.' },
    { q: 'Can you run Facebook and Instagram ads for WhatsApp leads?', a: 'Yes. Our Meta advertising services include click-to-WhatsApp campaigns designed to encourage customers to contact your business. We configure relevant audience targeting, ad creatives and messaging destinations based on campaign requirements.' },
    { q: 'Do you provide Instagram influencer marketing campaigns?', a: 'Our Instagram Marketing Services focus on paid advertising, audience targeting, creative production and campaign management. Influencer collaborations can be discussed separately based on your marketing requirements and agreed service scope.' },
    { q: 'Do you provide Meta Pixel and Conversions API setup?', a: 'Yes. We provide Meta Pixel and supported Conversions API integration for tracking website events and advertising conversions. We also configure event deduplication where applicable and review available data to support campaign optimisation.' },
    { q: 'Who owns the Meta Ads Manager account?', a: 'Businesses can retain ownership and administrative access to their Meta advertising accounts and associated business assets. Nakshatra Namaha Creations manages advertising campaigns through agreed account permissions so clients can monitor campaign activity and results.' },
  ],
}

export default function FacebookInstagramAdsPage() {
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

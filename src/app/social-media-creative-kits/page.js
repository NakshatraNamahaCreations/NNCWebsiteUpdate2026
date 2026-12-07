import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Social Media Creative Design Services in Bangalore',
  description: 'Social Media Creative Design Services in Bangalore for Instagram posts, carousels, stories, Reel covers and editable Canva templates. Get a free quote.',
  alternates: { canonical: `${SITE.url}/social-media-creative-kits/` },
  keywords: 'social media creative design services in bangalore, social media graphic design, social media post design, social media creative design, social media design services, instagram post design, facebook post design, linkedin post design, social media carousel design, instagram story design, instagram highlight cover design, instagram reel cover design, youtube thumbnail design, social media banner design, social media campaign creatives, social media marketing creatives, canva template design, figma social media templates, editable social media templates, social media branding design, social media content design, motion graphics design, social media design packages',
  openGraph: {
    title: 'Social Media Creative Design Services in Bangalore',
    description: 'Social Media Creative Design Services in Bangalore for Instagram posts, carousels, stories, Reel covers and editable Canva templates. Get a free quote.',
    url: `${SITE.url}/social-media-creative-kits/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Social Media Creative Design Services in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Social Media Creative Design Services in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Social Media Creative Design Services in Bangalore for Instagram posts, carousels, stories, Reel covers and editable Canva templates.',
  url: `${SITE.url}/social-media-creative-kits/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Social Media Creative Design Services in Bangalore', item: `${SITE.url}/social-media-creative-kits/` },
  ],
}

const data = {
  badge: 'Social Media Creative Design Services in Bangalore',
  h1: 'Social Media Creative Design Services ',
  h1Accent: ' in Bangalore',
  lead: 'Professional Social Media Creatives, Templates and Branding Kits',
  tagline: 'Nakshatra Namaha Creations offers professional Social Media Creative Design Services in Bangalore, providing custom social media graphic design services for startups, SMEs, ecommerce brands and established businesses.',
  desc: 'We create Instagram posts, Facebook creatives, LinkedIn carousels, Stories, Reel thumbnails and campaign graphics. Our in-house design team delivers brand-consistent designs with editable Canva and Figma templates to maintain a professional social media presence.',
  stat1: '350+',
  stat1Label: 'Creative Kits Delivered',
  trustPoints: [
    'Custom Social Media Creative Design',
    'Editable Canva & Figma Templates',
    'Fixed Project Pricing',
    'Zero Outsourcing',
  ],
  serviceName: 'social media creative design',
  h2Features: 'Social Media Creative Design Services for Businesses',
  featuresIntro: 'Nakshatra Namaha Creations provides professional Social Media Creative Design Services in Bangalore for businesses looking to create consistent and engaging social media visuals. Our Social Media Design Services include post templates, carousels, Stories, thumbnails, campaign graphics and editable branding assets.',
  features: [
    { h3: 'Instagram, Facebook and LinkedIn Post Design', desc: 'Our Social Media Post Design services include promotional posts, product announcements, testimonials and business updates. We provide Instagram Post Design, Facebook Post Design and LinkedIn Post Design with platform-specific layouts and brand-consistent graphics.' },
    { h3: 'Social Media Carousel Design', desc: 'Our Social Media Carousel Design services include multi-slide creatives for product showcases, educational content, business insights and case studies. We create clear layouts, consistent typography and attractive visuals for engaging social media presentations.' },
    { h3: 'Instagram Story and Highlight Cover Design', desc: 'Our Instagram Story Design services include branded Story templates for promotions, announcements, questions and audience engagement. We also provide Instagram Highlight Cover Design to maintain a consistent appearance across business Instagram profiles.' },
    { h3: 'Instagram Reel Covers and YouTube Thumbnails', desc: 'Our Instagram Reel Cover Design services include branded thumbnails with relevant visuals, typography and layouts. We also provide YouTube Thumbnail Design for videos and Shorts, helping businesses maintain recognisable visual branding.' },
    { h3: 'Quote and Testimonial Graphic Design', desc: 'Our Social Media Graphic Design services include customer testimonial cards, quote graphics and business announcement posts. We develop layouts using brand colours, fonts and consistent design elements.' },
    { h3: 'Social Media Campaign Creative Kits', desc: 'Our Social Media Campaign Creatives include announcement posts, promotional graphics, countdown Stories and campaign carousels. We create Social Media Marketing Creatives aligned with product launches, seasonal promotions and marketing campaigns.' },
    { h3: 'Editable Canva and Figma Templates', desc: 'Our Canva Template Design services provide reusable templates for social media teams. We also create Figma Social Media Templates with editable text, images and design elements for convenient updates.' },
    { h3: 'Brand-Consistent Social Media Design', desc: 'Our Social Media Branding Design services use your brand colours, typography, logo and visual guidelines. We develop reusable creative kits that maintain consistency across different social media platforms.' },
    { h3: 'Platform-Specific Social Media Creative Sizes', desc: 'Our Social Media Content Design services include platform-appropriate dimensions for Instagram, Facebook, LinkedIn, Pinterest and YouTube. We provide Social Media Banner Design and post layouts for feeds, Stories, Reel covers and other supported formats.' },
  ],
  h2Why: 'Why Choose Our Social Media Creative Design Services in Bangalore?',
  whyIntro: 'Nakshatra Namaha Creations offers Social Media Creative Design Services in Bangalore with professional designs, reusable templates and transparent project pricing.',
  why: [
    { n: '01', h3: 'Reusable Social Media Creative Kits', body: 'Our Social Media Creative Design Services in Bangalore focus on complete design kits rather than individual posts. Businesses receive reusable templates that support regular content creation without designing every post from scratch.' },
    { n: '02', h3: 'Editable Canva and Figma Designs', body: 'Our Editable Social Media Templates allow marketing teams to update text, replace images and customise approved layouts. This helps businesses maintain creative consistency while managing routine content internally.' },
    { n: '03', h3: 'Consistent Branding Across Platforms', body: 'Our Social Media Creative Design approach follows your existing logo, brand colours, typography and visual identity. We create recognisable designs for Instagram, Facebook, LinkedIn and other social media platforms.' },
    { n: '04', h3: 'Fixed Pricing and Defined Deliverables', body: 'Our Social Media Design Packages are based on template quantity, creative formats and design complexity. Clients receive a defined project scope, revision terms and proposed timeline before work begins.' },
    { n: '05', h3: 'Experienced In-House Creative Team', body: 'With 35+ in-house specialists, our team supports graphic design, branding, video editing and animation. Our Social Media Creative Design Services in Bangalore are delivered through an in-house creative team without outsourcing.' },
    { n: '06', h3: 'Experience Across 350+ Creative Kits', body: 'Our team has delivered 350+ creative kits for ecommerce brands, service businesses, healthcare, education and personal branding. We create reusable social media templates tailored to different industries and brand requirements.' },
  ],
  techStack: ['Canva Pro', 'Figma', 'Adobe Illustrator', 'Adobe Photoshop', 'Adobe InDesign', 'Adobe After Effects', 'Procreate', 'Google Fonts'],
  h2Tech: 'Social Media Creative Design Software and Tools',
  techIntro: 'Our Social Media Creative Design Services in Bangalore use professional design tools to develop editable and brand-consistent creative assets.',
  h2Faq: 'Social Media Creative Design - Frequently Asked Questions',
  faqs: [
    { q: 'What are Social Media Creative Design Services in Bangalore?', a: 'Social Media Creative Design Services in Bangalore include designing branded posts, carousels, Stories, Reel thumbnails and social media templates. These services help businesses maintain consistent visuals across Instagram, Facebook, LinkedIn and YouTube.' },
    { q: 'How much does social media creative design cost in Bangalore?', a: 'Social media creative design costs depend on the number of templates, design formats, custom illustrations and editing requirements. Nakshatra Namaha Creations provides fixed-price quotations based on the agreed creative kit and project scope.' },
    { q: 'How long does it take to design a social media creative kit?', a: 'Design timelines depend on template quantity, brand guidelines, creative complexity and revision requirements. Our team provides an estimated timeline after reviewing your requirements.' },
    { q: 'Can my marketing team edit the social media templates?', a: 'Yes. Our Social Media Creative Design Services in Bangalore include editable Canva and Figma templates. Your marketing team can update supported text, images and design elements while maintaining the approved layout.' },
    { q: 'Do you provide motion graphics and animated social media templates?', a: 'Yes. We provide animated graphics and motion design based on project requirements. Animated templates and editable motion files can be included according to the agreed deliverables and software compatibility.' },
    { q: 'Do you design Instagram Reels covers and YouTube thumbnails?', a: 'Yes. Our social media creative design services include Instagram Reel covers, YouTube thumbnails, Story templates and branded social media graphics. We prepare suitable layouts based on platform specifications and brand requirements.' },
    { q: 'Will I own the social media templates and designs?', a: 'Final design ownership, usage rights and editable-file handover are defined in the agreed project contract. Third-party fonts, stock images, illustrations and licensed design assets remain subject to their respective licence terms.' },
    { q: 'Do you also manage social media accounts and content publishing?', a: 'Yes. Nakshatra Namaha Creations also provides social media management services, including content planning, creative production, publishing and reporting. These services can be included under a separately agreed management package.' },
  ],
}

export default function SocialMediaCreativeKitsPage() {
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

import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Product Ad Shoot Services in Bangalore | NNC',
  description: 'Product Ad Shoot Services in Bangalore for commercials, ecommerce photography, product videos, Reels and professional editing. Get a free quote.',
  alternates: { canonical: `${SITE.url}/product-ad-shoots/` },
  keywords: 'product ad shoot services in bangalore, product ad shoots, product video production, product photography services, commercial video production, ad film production, product advertisement video, product video shooting, professional product photography, ecommerce product photography, ecommerce product videos, d2c product video production, tv commercial production, product styling and set design, product videography services, product cinematography, product close-up photography, product video editing, product video advertising, social media product videos, instagram product reels, multilingual ad film production, product shoot cost in bangalore',
  openGraph: {
    title: 'Product Ad Shoot Services in Bangalore | NNC',
    description: 'Product Ad Shoot Services in Bangalore for commercials, ecommerce photography, product videos, Reels and professional editing. Get a free quote.',
    url: `${SITE.url}/product-ad-shoots/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Product Ad Shoot Services in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Product Ad Shoot Services in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Product Ad Shoot Services in Bangalore for commercials, ecommerce photography, product videos, Reels and professional editing.',
  url: `${SITE.url}/product-ad-shoots/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Product Ad Shoot Services in Bangalore', item: `${SITE.url}/product-ad-shoots/` },
  ],
}

const data = {
  badge: 'Product Ad Shoot Services in Bangalore',
  h1: 'Product Ad Shoot Services ',
  h1Accent: ' in Bangalore',
  lead: 'Professional Product Videos, Commercial Films and Advertisement Shoots',
  tagline: 'Nakshatra Namaha Creations offers professional Product Ad Shoot Services in Bangalore, including product video production and commercial filmmaking for D2C brands, FMCG, electronics, fashion, beauty and industrial businesses.',
  desc: 'We create product advertisement videos, TV commercials, ecommerce photography, Instagram Reels and promotional films. Our in-house production team handles scripting, product styling, cinematography, editing and sound design, delivering professional product videos tailored to your marketing requirements.',
  stat1: '250+',
  stat1Label: 'Ad Shoots Produced',
  trustPoints: [
    'Professional Product Video Production',
    'In-House Creative and Production Team',
    'Fixed Project Pricing',
    'Zero Outsourcing',
  ],
  serviceName: 'product ad shoot',
  h2Features: 'Professional Product Ad Shoot Services in Bangalore',
  featuresIntro: 'Nakshatra Namaha Creations provides complete Product Ad Shoot Services in Bangalore for brands looking to showcase their products through professional videos and photography. Our Product Videography Services include scripting, styling, casting, cinematography, editing and multi-platform video delivery.',
  features: [
    { h3: 'Product Advertisement Scriptwriting and Shot Planning', desc: 'Our Product Ad Shoots begin with creative concepts, scripts and detailed shot lists based on your brand and target audience. We plan Product Video Advertising content for television commercials, YouTube, ecommerce websites and social media campaigns.' },
    { h3: 'Product Styling and Set Design', desc: 'Our Product Styling and Set Design services include creative backgrounds, props, lighting arrangements and visual presentation. We develop suitable product setups for fashion, beauty, electronics, FMCG and lifestyle advertising.' },
    { h3: 'Model and Talent Casting', desc: 'Our Commercial Video Production services include casting coordination for models, lifestyle talent, hand models and voiceover artists. We select suitable talent based on the product concept, intended audience and production requirements.' },
    { h3: 'Professional Product Cinematography', desc: 'Our Product Cinematography services use professional filming equipment and lighting setups for commercial shoots. We provide Product Video Shooting using suitable RED, Sony FX and Blackmagic camera systems, depending on the agreed production requirements.' },
    { h3: 'Macro and Product Close-Up Photography', desc: 'Our Product Close-Up Photography services capture product details, textures, packaging and important features. We use suitable macro lenses and controlled camera movements to produce detailed visuals for ecommerce and advertising.' },
    { h3: 'Product Video Editing and Post-Production', desc: "Our Product Video Editing services include footage selection, professional editing, colour grading, sound effects and music integration. We use suitable editing software to create polished product videos that match your brand's visual identity." },
    { h3: 'Ecommerce Product Photography', desc: 'Our Ecommerce Product Photography services include white-background product images, lifestyle photography and supported 360-degree product visuals. We also provide Professional Product Photography for product catalogues, ecommerce websites and marketing materials.' },
    { h3: 'Multi-Format Product Video Production', desc: 'Our Ecommerce Product Videos and promotional films can be delivered in different durations and aspect ratios. We create Social Media Product Videos, including Instagram Product Reels, short advertisements and suitable video formats for websites and YouTube.' },
    { h3: 'Multilingual Product Advertisement Videos', desc: 'Our Multilingual Ad Film Production services include suitable voiceovers in English, Hindi and supported regional languages. We prepare language-specific versions of product advertisements using suitable narration, subtitles and editing adjustments.' },
  ],
  h2Why: 'Why Choose Our Product Ad Shoot Services in Bangalore?',
  whyIntro: 'Nakshatra Namaha Creations provides Product Ad Shoot Services in Bangalore with professional filmmaking, creative planning and in-house production support.',
  why: [
    { n: '01', h3: 'Complete Product Advertisement Production', body: 'Our Product Ad Shoot Services in Bangalore cover scripting, casting, filming, product photography, editing and post-production. We manage the creative process through one production team to maintain consistency across deliverables.' },
    { n: '02', h3: 'Professional Product Styling and Art Direction', body: 'Our production team focuses on product presentation, lighting, backgrounds and visual composition. We develop creative setups suited to the product category and brand positioning.' },
    { n: '03', h3: 'Fixed Pricing and Defined Project Scope', body: 'Our Ad Film Production services include quotations based on production requirements, shoot duration, locations, talent and editing. Clients receive a defined project scope and proposed timeline before production begins.' },
    { n: '04', h3: 'Product Photography and Video in One Shoot', body: 'Our Product Photography Services can be coordinated with product video production during the same scheduled shoot. This helps brands create photographs and videos from a planned production setup.' },
    { n: '05', h3: 'Experienced In-House Production Team', body: 'With 35+ in-house specialists, our team supports creative planning, video production, editing, sound design and related design services. We coordinate production requirements internally, reducing the need to manage separate creative vendors.' },
    { n: '06', h3: 'Experience Across 250+ Advertisement Shoots', body: 'Our team has produced 250+ advertisement shoots covering D2C products, FMCG, fashion, electronics, beauty and industrial categories. We provide D2C Product Video Production and commercial filmmaking services based on brand requirements.' },
  ],
  techStack: ['RED Cameras', 'Sony FX6 / FX9', 'Blackmagic Cameras', 'Cine Lens Kit', 'Motion Control Rigs', 'DaVinci Resolve', 'Adobe Premiere Pro', 'Pro Tools'],
  h2Tech: 'Product Ad Shoot Equipment and Production Tools',
  techIntro: 'Our Product Ad Shoot Services in Bangalore use professional filming equipment and editing software based on project requirements.',
  h2Faq: 'Product Ad Shoot Services - Frequently Asked Questions',
  faqs: [
    { q: 'What are Product Ad Shoot Services in Bangalore?', a: 'Product Ad Shoot Services in Bangalore include professional product photography, promotional video production, commercial advertisement filming, scripting, product styling, cinematography and editing for ecommerce, social media and advertising.' },
    { q: 'How much does a product advertisement shoot cost in Bangalore?', a: 'Product Shoot Cost in Bangalore depends on shoot duration, number of products, locations, models, filming equipment and editing requirements. We provide fixed-price quotations based on production scope.' },
    { q: 'How long does product video production take?', a: 'Production timelines depend on scripting, shoot planning, number of products, filming requirements and post-production. We provide estimated timelines based on project requirements.' },
    { q: 'Do you provide TV commercial production services?', a: 'Yes. Our TV Commercial Production services include concept development, scripting, casting, filming and professional editing, with broadcast specifications, clearances and usage rights reviewed as required.' },
    { q: 'Can you shoot product photographs and videos on the same day?', a: 'Yes. We coordinate product still photography and video filming during the same shoot where practical, depending on the number of products, creative setups and production requirements.' },
    { q: 'Where do you conduct product advertisement shoots?', a: 'We coordinate studio and on-location product shoots based on project requirements, including shoot locations, studio arrangements, travel and production logistics.' },
    { q: 'Can you create product advertisement videos for Instagram and ecommerce websites?', a: 'Yes. Our Product Video Production services include promotional videos for Instagram, YouTube and ecommerce websites, with suitable video durations and aspect ratios based on marketing objectives.' },
    { q: 'Will I own the final product advertisement videos and photographs?', a: 'Video and photography ownership, usage rights and raw-file handover follow the agreed project contract. Third-party music, stock assets, talent usage rights and licensed elements follow their respective agreements.' },
  ],
}

export default function ProductAdShootsPage() {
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

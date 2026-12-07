import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: '2D Explainer Video Company in Bangalore | NNC',
  description: '2D Explainer Video Company in Bangalore offering custom animation, product explainers, SaaS demos, scriptwriting, voiceovers and motion graphics.',
  alternates: { canonical: `${SITE.url}/2d-explainer-animation/` },
  keywords: '2d explainer video company in bangalore, 2d explainer video production, 2d animation services in bangalore, 2d animation studio in bangalore, explainer video production company, animated explainer video services, corporate explainer videos, product explainer videos, saas explainer video production, app explainer videos, 2d character animation, animation video production, motion graphics animation, 2d animation video production, explainer video scriptwriting, video storyboarding services, professional voiceover services, animated marketing videos, multilingual explainer videos, social media animation videos, 2d explainer video cost in bangalore',
  openGraph: {
    title: '2D Explainer Video Company in Bangalore | NNC',
    description: '2D Explainer Video Company in Bangalore offering custom animation, product explainers, SaaS demos, scriptwriting, voiceovers and motion graphics.',
    url: `${SITE.url}/2d-explainer-animation/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: '2D Explainer Video Company in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: '2D Explainer Video Company in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: '2D Explainer Video Company in Bangalore offering custom animation, product explainers, SaaS demos, scriptwriting, voiceovers and motion graphics.',
  url: `${SITE.url}/2d-explainer-animation/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: '2D Explainer Video Company in Bangalore', item: `${SITE.url}/2d-explainer-animation/` },
  ],
}

const data = {
  badge: '2D Explainer Video Company in Bangalore',
  h1: '2D Explainer Video Company ',
  h1Accent: ' in Bangalore',
  lead: 'Creative 2D Explainer Videos That Bring Your Ideas to Life',
  tagline: 'Nakshatra Namaha Creations is a professional 2D Explainer Video Company in Bangalore, creating engaging animated explainer videos for startups, SMEs and enterprises.',
  desc: 'We produce product explainers, SaaS demos, app walkthroughs, corporate animations and animated marketing videos. Our in-house team handles scriptwriting, storyboarding, character design, 2D animation, voiceovers and sound design, delivering customised videos tailored to your brand and audience.',
  stat1: '220+',
  stat1Label: 'Explainers Delivered',
  trustPoints: [
    'Custom 2D Explainer Animation',
    'In-House Animation Team',
    'Fixed Project Pricing',
    'Zero Outsourcing',
  ],
  serviceName: '2D explainer animation',
  h2Features: 'Professional 2D Explainer Video Production Services',
  featuresIntro: 'Nakshatra Namaha Creations is a creative 2D Explainer Video Company in Bangalore offering complete animation services for businesses across different industries. Our 2D Explainer Video Production services include concept development, custom animation, character design, voiceovers, sound effects and multi-platform video delivery.',
  features: [
    { h3: 'Audience-Focused Explainer Video Scriptwriting', desc: 'Our Explainer Video Scriptwriting services help businesses communicate product benefits through clear and engaging storytelling. We develop scripts around audience problems, product solutions and relevant calls to action.' },
    { h3: 'Animation Storyboarding and Style Frames', desc: 'Our Video Storyboarding Services include scene planning, visual concepts and frame-by-frame storyboards. We establish the animation style, character appearance and visual direction before production begins.' },
    { h3: 'Custom Character and Scene Design', desc: 'Our 2D Character Animation services include customised characters, backgrounds, illustrations and visual elements. We create original animation assets that reflect your brand identity, colour palette and communication style.' },
    { h3: 'Adobe After Effects Animation', desc: 'Our 2D Animation Video Production services use Adobe After Effects to create animations with controlled movement, timing and transitions. We develop custom animated visuals for product demonstrations, service explanations and promotional content.' },
    { h3: 'Professional Voiceover Production', desc: "Our Professional Voiceover Services include voiceover coordination for male and female voices in English, Hindi and supported regional languages. We select suitable narration styles based on the video's audience, script and communication objectives." },
    { h3: 'Sound Design and Background Music', desc: "Our Animated Explainer Video Services include background music, sound effects, audio editing and final sound mixing. We use suitable licensed audio to enhance animation quality and support the video's message." },
    { h3: 'Multilingual Explainer Video Production', desc: 'Our Multilingual Explainer Videos help businesses reach audiences across different regions. We create language-specific versions using suitable voiceovers, subtitles and timing adjustments for English, Hindi, Kannada, Tamil, Telugu and other supported languages.' },
    { h3: 'Multi-Platform Explainer Video Formats', desc: 'Our Animated Marketing Videos are developed for websites, YouTube, Instagram, LinkedIn and digital advertising. We prepare different video durations and aspect ratios based on platform requirements and agreed deliverables.' },
    { h3: 'Subtitles and Video Captions', desc: 'Our Social Media Animation Videos can include burned-in subtitles, captions and SRT files. These features help viewers understand video content when watching without sound on supported platforms.' },
  ],
  h2Why: 'Why Choose Our 2D Explainer Video Company in Bangalore?',
  whyIntro: 'As an experienced 2D Explainer Video Company in Bangalore, Nakshatra Namaha Creations provides custom animation, creative storytelling and professional production through an in-house team.',
  why: [
    { n: '01', h3: 'Audience-Focused Animation Storytelling', body: "Our 2D Explainer Video Company in Bangalore develops animation scripts based on your audience's challenges and your product's benefits. We focus on clear storytelling to help viewers understand your message." },
    { n: '02', h3: 'Custom Animation Instead of Templates', body: 'As a 2D Animation Studio in Bangalore, we create custom illustrations, characters and animations using Adobe After Effects. Our team develops visual styles aligned with your brand rather than relying on generic animation templates.' },
    { n: '03', h3: 'Experienced In-House Animation Team', body: 'Our 2D Animation Services in Bangalore are delivered by an in-house team of content writers, designers, animators and video editors. We manage creative development, animation and post-production without outsourcing.' },
    { n: '04', h3: 'Fixed Pricing and Clear Deliverables', body: 'Our Explainer Video Production Company provides quotations based on video length, animation style, voiceover requirements and project complexity. Clients receive a defined project scope, revision terms and production timeline before work begins.' },
    { n: '05', h3: 'Multiple Language Versions from One Animation', body: 'Our 2D Explainer Video Company in Bangalore supports multilingual animation delivery using a common master video. We adapt voiceovers, subtitles and timing to suit different languages and regional audiences.' },
    { n: '06', h3: 'Experience Across 220+ Explainer Videos', body: 'Our team has delivered 220+ explainer videos for SaaS, fintech, education, healthcare, D2C and manufacturing businesses. We provide Corporate Explainer Videos, Product Explainer Videos, SaaS Explainer Video Production and App Explainer Videos based on business requirements.' },
  ],
  techStack: ['Adobe After Effects', 'Adobe Illustrator', 'Adobe Photoshop', 'Adobe Premiere Pro', 'Adobe Audition', 'Figma', 'Pro Tools'],
  h2Tech: '2D Animation Software and Production Tools',
  techIntro: 'Our 2D Explainer Video Company in Bangalore uses professional animation and design tools to develop engaging, high-quality animated videos. Our Motion Graphics Animation and Animation Video Production services use these tools according to project requirements.',
  h2Faq: '2D Explainer Animation - Frequently Asked Questions',
  faqs: [
    { q: 'What does a 2D Explainer Video Company in Bangalore do?', a: 'A 2D Explainer Video Company in Bangalore creates animated videos explaining products, services, applications and business ideas through scriptwriting, storyboarding, character design, animation, voiceovers, editing and sound design.' },
    { q: 'How much does 2D explainer video production cost in Bangalore?', a: '2D Explainer Video Cost in Bangalore depends on video duration, animation style, character complexity, voiceovers and revisions. We provide fixed-price quotations based on the project scope.' },
    { q: 'How long does it take to produce a 2D explainer video?', a: 'Production timelines depend on script approval, storyboard complexity, animation requirements and video duration. We provide estimated timelines based on project requirements.' },
    { q: 'Can you produce explainer videos in Indian regional languages?', a: 'Yes. Our 2D Explainer Video Company in Bangalore offers multilingual animation with voiceovers and subtitles in English, Hindi, Kannada, Tamil, Telugu and other languages based on project requirements.' },
    { q: 'Do you create SaaS product demos and mobile app walkthroughs?', a: 'Yes. Our animation services include SaaS product explainers, software demonstrations, mobile app walkthroughs and animated marketing content tailored to product features and audience needs.' },
    { q: 'Will I own the final animation and source files?', a: 'Final animation ownership, usage rights and editable source files follow the agreed project contract. Third-party music, voiceovers, stock assets and licensed elements follow their respective licensing terms.' },
    { q: 'What information is needed to create a 2D explainer video?', a: 'We require business details, target audience, product or service information, key message, preferred animation style and video duration to prepare the script and storyboard.' },
    { q: 'Do you provide 3D animation along with 2D explainer videos?', a: 'We specialise in custom 2D explainer animation, character animation and motion graphics. Additional 3D animation requirements are reviewed based on project scope and production capabilities.' },
  ],
}

export default function TwoDExplainerAnimationPage() {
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

import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Character Animation Studio in Bangalore | NNC',
  description: 'Character Animation Studio in Bangalore offering 2D character design, mascot animation, rigging, lip sync, storytelling and animated videos.',
  alternates: { canonical: `${SITE.url}/character-animation/` },
  keywords: 'character animation studio in bangalore, character animation, 2d character animation, character animation services, character animation company in bangalore, 2d animation studio in bangalore, custom character design, cartoon character animation, character design services, brand mascot animation, character rigging services, lip sync animation, character expression animation, animated storytelling videos, background and environment design, kids animation videos, educational animation videos, edtech animation services, episodic animation production, character voiceover services, animation sound design, multilingual character animation, character animation cost in bangalore',
  openGraph: {
    title: 'Character Animation Studio in Bangalore | NNC',
    description: 'Character Animation Studio in Bangalore offering 2D character design, mascot animation, rigging, lip sync, storytelling and animated videos.',
    url: `${SITE.url}/character-animation/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Character Animation Studio in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Character Animation Studio in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Character Animation Studio in Bangalore offering 2D character design, mascot animation, rigging, lip sync, storytelling and animated videos.',
  url: `${SITE.url}/character-animation/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Character Animation Studio in Bangalore', item: `${SITE.url}/character-animation/` },
  ],
}

const data = {
  badge: 'Character Animation Studio in Bangalore',
  h1: 'Character Animation Studio ',
  h1Accent: ' in Bangalore',
  lead: 'Custom 2D Character Animation, Brand Mascots and Animated Storytelling',
  tagline: 'Nakshatra Namaha Creations is a professional Character Animation Studio in Bangalore, offering custom character animation services for businesses, educational platforms and brands.',
  desc: 'We specialise in brand mascots, cartoon characters, lip-sync animation, educational videos and animated storytelling. Our in-house animation team handles character design, rigging, animation, voiceovers and sound design, delivering original animated content with fixed pricing and a defined project scope.',
  stat1: '90+',
  stat1Label: 'Character Projects',
  trustPoints: [
    'Custom 2D Character Animation',
    'In-House Animation Studio',
    'Fixed Project Pricing',
    'Zero Outsourcing',
  ],
  serviceName: 'character animation',
  h2Features: 'Character Animation Services in Bangalore',
  featuresIntro: 'Nakshatra Namaha Creations is a professional Character Animation Studio in Bangalore offering complete character design and animation solutions for brands, businesses and educational content creators. Our Character Animation Services include concept design, rigging, lip-sync animation, expressions, backgrounds, episodic production and voiceovers.',
  features: [
    { h3: 'Custom Character Design and Concept Art', desc: 'Our Custom Character Design services include original mascots, cartoon characters, personality sheets, expressions and pose variations. We provide Character Design Services tailored to your brand identity, audience and storytelling requirements.' },
    { h3: 'Character Rigging for Animation', desc: 'Our Character Rigging Services include reusable character rigs developed using After Effects, Duik, Rubberhose and Toon Boom. We prepare animation-ready characters that support consistent movement and efficient production across multiple videos.' },
    { h3: 'Lip Sync and Dialogue Animation', desc: 'Our Lip Sync Animation services synchronise animated character mouth movements with voiceover tracks. We create speaking characters for explainer videos, educational content and branded animated stories.' },
    { h3: 'Character Expression and Emotion Animation', desc: 'Our Character Expression Animation services focus on facial expressions, body language, movement and emotional storytelling. We develop expressive animated characters to make brand communication and storytelling more engaging.' },
    { h3: 'Background and Environment Design', desc: 'Our Background and Environment Design services include custom illustrations, animated backgrounds, props and scene layouts. We create visual environments that match the character style, brand colours and animation requirements.' },
    { h3: 'Episodic Character Animation Production', desc: "Our Episodic Animation Production services support animated series for educational platforms, children's content and branded storytelling. We develop reusable character rigs, backgrounds and style guides to maintain consistency across episodes." },
    { h3: 'Character Voiceover and Direction', desc: 'Our Character Voiceover Services include voice casting, dialogue recording coordination and voice direction. We support suitable voice styles for mascots, cartoon characters, educational animations and regional-language content.' },
    { h3: 'Sound Design and Foley Effects', desc: 'Our Animation Sound Design services include character sound effects, background music, Foley effects and audio editing. We integrate sound effects with character actions and animation sequences to enhance the final video.' },
    { h3: 'Multilingual Character Animation', desc: 'Our Multilingual Character Animation services include language-specific voiceovers and animation adjustments. We create suitable versions for English, Hindi, Kannada, Tamil, Telugu and other languages based on project requirements.' },
  ],
  h2Why: 'Why Choose Our Character Animation Studio in Bangalore?',
  whyIntro: 'As an experienced Character Animation Studio in Bangalore, Nakshatra Namaha Creations delivers custom animation with original character designs, professional production and in-house expertise.',
  why: [
    { n: '01', h3: 'Character Design and Animation Under One Roof', body: 'Our Character Animation Studio in Bangalore handles character concept development, design, rigging and animation through one team. This coordinated process helps maintain character consistency from initial sketches to final animation.' },
    { n: '02', h3: 'Reusable Characters for Animated Series', body: 'Our 2D Character Animation services include reusable character rigs, expression libraries and backgrounds for recurring content. These assets help streamline production for brands planning multiple animated videos or episodes.' },
    { n: '03', h3: 'Professional Voiceover Coordination', body: 'Our Character Animation Company in Bangalore supports suitable voice casting and direction for character-driven content. We coordinate narration, dialogue and audio requirements to match the personality of each character.' },
    { n: '04', h3: 'Fixed Pricing and Clear Project Scope', body: 'Our character animation projects are quoted based on character complexity, animation duration, rigging, voiceovers and revisions. Clients receive defined deliverables and a proposed production timeline before work begins.' },
    { n: '05', h3: 'Experienced In-House Animation Team', body: 'With 35+ in-house specialists, our team supports character design, rigging, animation, voiceovers and post-production. As a 2D Animation Studio in Bangalore, we develop custom characters and animated content without outsourcing production.' },
    { n: '06', h3: 'Experience Across 90+ Character Projects', body: "Our team has worked on 90+ character animation projects, including brand mascots, educational series, children's animation and marketing content. We provide Brand Mascot Animation, Kids Animation Videos, Educational Animation Videos and EdTech Animation Services based on project requirements." },
  ],
  techStack: ['Adobe After Effects', 'Toon Boom', 'Duik Angela', 'Rubberhose', 'Adobe Illustrator', 'Adobe Photoshop', 'Procreate', 'Pro Tools'],
  h2Tech: 'Character Animation Software and Production Tools',
  techIntro: 'Our Character Animation Studio in Bangalore uses professional animation and design software to create original animated characters and storytelling content. Our Cartoon Character Animation and Animated Storytelling Videos are developed using suitable tools according to the animation style and production requirements.',
  h2Faq: 'Character Animation - Frequently Asked Questions',
  faqs: [
    { q: 'What does a Character Animation Studio in Bangalore do?', a: 'A Character Animation Studio in Bangalore creates animated characters for advertising, education, storytelling and branded content, including character design, rigging, animation, lip-sync, voiceovers and sound design.' },
    { q: 'How much does character animation cost in Bangalore?', a: 'Character Animation Cost in Bangalore depends on animation duration, character complexity, number of scenes, rigging requirements and voiceovers. We provide fixed-price quotations based on project scope.' },
    { q: 'How long does it take to complete a character animation project?', a: 'Production timelines depend on character design, animation style, rigging complexity, video duration and revisions. We provide estimated timelines based on project requirements.' },
    { q: 'Can I reuse the same animated character across multiple videos?', a: 'Yes. Our character animation services support reusable character designs and rigs, maintaining consistent character appearance and animation style across multiple videos or episodes.' },
    { q: 'Do you create character animations for kids and EdTech platforms?', a: "Yes. Our Character Animation Studio in Bangalore creates animated content for children's videos, educational storytelling and EdTech applications tailored to learning objectives." },
    { q: 'Can you create character animations in multiple languages?', a: 'Yes. We provide multilingual animation with voiceovers and dialogue timing adjustments in English, Hindi, Kannada, Tamil, Telugu and other languages based on project requirements.' },
    { q: 'Do you provide brand mascot and cartoon animation services?', a: 'Yes. Our Character Animation services include brand mascot design, cartoon character development, expressions, lip-sync and animated storytelling for promotional videos, educational content and marketing campaigns.' },
    { q: 'Will I own the animated character designs and rigging files?', a: 'Character ownership, usage rights and editable rigging-file handover follow the agreed project contract. Third-party music, voiceovers, stock assets and licensed elements follow their respective licensing terms.' },
  ],
}

export default function CharacterAnimationPage() {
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

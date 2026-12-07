import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Brand Film Production Company in Bangalore | NNC',
  description: 'Brand Film Production Company in Bangalore offering corporate films, founder stories, CSR videos, cinematography, editing and motion graphics.',
  alternates: { canonical: `${SITE.url}/corporate-brand-films/` },
  keywords: 'brand film production company in bangalore, brand film production, corporate brand film production, corporate film production, brand video production, corporate video production, corporate film makers in bangalore, brand storytelling videos, company profile video production, founder story video production, corporate documentary production, csr video production, investor pitch video production, professional video shooting, corporate video editing, video script writing, video storyboarding services, cinematography services, professional voice over services, video colour grading, motion graphics services, multilingual video production, corporate video production cost in bangalore',
  openGraph: {
    title: 'Brand Film Production Company in Bangalore | NNC',
    description: 'Brand Film Production Company in Bangalore offering corporate films, founder stories, CSR videos, cinematography, editing and motion graphics.',
    url: `${SITE.url}/corporate-brand-films/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Brand Film Production Company in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Brand Film Production Company in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Brand Film Production Company in Bangalore offering corporate films, founder stories, CSR videos, cinematography, editing and motion graphics.',
  url: `${SITE.url}/corporate-brand-films/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Brand Film Production Company in Bangalore', item: `${SITE.url}/corporate-brand-films/` },
  ],
}

const data = {
  badge: 'Brand Film Production Company in Bangalore',
  h1: 'Brand Film Production Company ',
  h1Accent: ' in Bangalore',
  lead: 'Professional Corporate Brand Films That Tell Your Business Story',
  tagline: 'Nakshatra Namaha Creations is a reliable Brand Film Production Company in Bangalore, offering professional brand film production services for startups, SMEs and enterprises.',
  desc: "We produce corporate brand films, founder stories, CSR documentaries, investor videos and company overview films. Our in-house production team handles scripting, storyboarding, cinematography, video editing, colour grading and sound design, delivering high-quality films tailored to your brand's communication goals.",
  stat1: '180+',
  stat1Label: 'Films Delivered',
  trustPoints: [
    'End-to-End Corporate Brand Film Production',
    'In-House Creative and Production Team',
    'Fixed Project Pricing',
    'Zero Outsourcing',
  ],
  serviceName: 'corporate brand film production',
  h2Features: 'Corporate Brand Film Production Services in Bangalore',
  featuresIntro: 'Nakshatra Namaha Creations is a professional Brand Film Production Company in Bangalore offering complete video production services for businesses. Our Corporate Brand Film Production services include scriptwriting, pre-production planning, cinematography, interviews, editing, animation and multi-platform video delivery.',
  features: [
    { h3: 'Brand Film Scriptwriting and Storyboarding', desc: 'Our Video Script Writing and Video Storyboarding Services help businesses develop clear and engaging narratives. We prepare scripts, shot sequences and storyboards before filming to align the final video with your brand objectives.' },
    { h3: 'Corporate Film Pre-Production and Casting', desc: 'Our Corporate Film Production services include location planning, casting, wardrobe coordination, art direction and shoot scheduling. We manage pre-production requirements to support an organised and efficient filming process.' },
    { h3: 'Professional Cinematography and Video Shooting', desc: 'Our Cinematography Services include professional camera work, lighting and visual composition. We provide Professional Video Shooting using suitable production equipment, including RED, Blackmagic and Sony FX camera systems, depending on project requirements.' },
    { h3: 'Voiceover and Sound Design', desc: 'Our Professional Voice Over Services include voiceover coordination, background music and sound design. We support suitable male and female voiceovers, multilingual narration and licensed audio for corporate films.' },
    { h3: 'Founder Interviews and Brand Storytelling', desc: 'Our Founder Story Video Production services help business owners and leadership teams share their company journey, values and vision. We create Brand Storytelling Videos through guided interviews, professional filming and structured storytelling.' },
    { h3: 'Corporate Video Editing and Colour Grading', desc: 'Our Corporate Video Editing services include footage selection, professional editing, transitions and final video production. We provide Video Colour Grading using tools such as DaVinci Resolve to maintain a consistent visual style.' },
    { h3: 'Motion Graphics and Animated Titles', desc: 'Our Motion Graphics Services include animated titles, logos, lower thirds, infographics and visual transitions. These elements help present information clearly and enhance the professional appearance of corporate videos.' },
    { h3: 'Multilingual Corporate Brand Films', desc: 'Our Multilingual Video Production services support video versions in English, Hindi, Kannada and other required Indian languages. We coordinate suitable voiceovers, subtitles and language-specific edits for businesses targeting regional audiences.' },
    { h3: 'Multi-Platform Corporate Video Production', desc: 'Our Brand Video Production services include video formats for websites, YouTube, LinkedIn, Instagram and digital advertising. We prepare long-form corporate films, short promotional edits, Reels and advertising cutdowns from suitable production footage.' },
  ],
  h2Why: 'Why Choose Our Brand Film Production Company in Bangalore?',
  whyIntro: 'As an experienced Brand Film Production Company in Bangalore, Nakshatra Namaha Creations offers creative storytelling, professional production and transparent project management.',
  why: [
    { n: '01', h3: 'Complete In-House Corporate Film Production', body: 'Our Brand Film Production Company in Bangalore manages video scripting, filming, editing and post-production through an in-house team. We coordinate creative and technical requirements to maintain consistency throughout the production process.' },
    { n: '02', h3: 'Script-First Production Approach', body: 'We focus on developing the story before filming begins. Our team prepares scripts and storyboards for approval, helping clients review the creative direction and reduce unnecessary production changes.' },
    { n: '03', h3: 'Fixed Pricing and Clear Deliverables', body: 'Our Corporate Video Production services include defined project scope, video duration, production requirements and revision terms. Clients receive a quotation and proposed timeline before production begins.' },
    { n: '04', h3: 'Multiple Video Formats from One Shoot', body: 'We plan shoots to support multiple content formats wherever possible. Businesses can receive corporate films, social media edits, promotional clips and shorter versions based on the agreed deliverables.' },
    { n: '05', h3: 'Experienced In-House Creative Team', body: 'With 35+ in-house specialists, our team supports concept development, filming, animation, editing and post-production. As a provider of Corporate Video Production services, we manage project coordination and creative execution without outsourcing.' },
    { n: '06', h3: 'Experience Across 180+ Films', body: 'Our team has delivered 180+ films covering corporate branding, founder stories, CSR activities and investor presentations. We provide Corporate Documentary Production, CSR Video Production and Investor Pitch Video Production for businesses across technology, manufacturing, healthcare and D2C industries.' },
  ],
  techStack: ['RED Cameras', 'Sony FX6 / FX9', 'Blackmagic Cameras', 'DaVinci Resolve', 'Adobe Premiere Pro', 'Adobe After Effects', 'Pro Tools', 'Professional Lighting Kits'],
  h2Tech: 'Corporate Brand Film Production Equipment and Tools',
  techIntro: 'Our Brand Film Production Company in Bangalore uses professional filmmaking equipment and editing software based on project requirements.',
  h2Faq: 'Corporate Brand Film Production - Frequently Asked Questions',
  faqs: [
    { q: 'What does a Brand Film Production Company in Bangalore do?', a: "A Brand Film Production Company in Bangalore creates films showcasing a company's story, values, services and achievements, including scripting, storyboarding, filming, interviews, editing and sound design." },
    { q: 'How much does corporate brand film production cost in Bangalore?', a: 'Corporate Video Production Cost in Bangalore depends on video duration, script complexity, locations, equipment, crew and post-production. We provide fixed-price quotations based on the project scope.' },
    { q: 'How long does it take to produce a corporate brand film?', a: 'Production timelines depend on scripting, planning, shoot schedules, editing requirements and deliverables. We provide an estimated timeline based on your requirements.' },
    { q: 'Do you handle corporate video shoots across multiple cities?', a: 'Yes. We coordinate corporate video production across multiple cities based on project scope, scheduling requirements, travel and production costs.' },
    { q: 'Can you create multilingual versions of one corporate film?', a: 'Yes. Our Brand Film Production services include multilingual voiceovers, subtitles and video edits based on your language requirements and agreed scope.' },
    { q: 'Can you produce founder stories and company profile videos?', a: 'Yes. Our Company Profile Video Production services include corporate overview films, founder interviews, leadership stories and business presentations tailored to your communication goals.' },
    { q: 'Will I own the final corporate video and raw footage?', a: 'Final video ownership, usage rights and raw footage handover follow the agreed project contract. Third-party music, stock footage, fonts and licensed assets follow their respective licensing terms.' },
    { q: 'Can corporate brand films be used for television and digital advertising?', a: 'Yes. We create corporate brand films for websites, social media, digital campaigns and corporate presentations. Television broadcasting may require additional formats, clearances and usage rights.' },
  ],
}

export default function CorporateBrandFilmsPage() {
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

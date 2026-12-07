import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Instagram Reels Production Company in Bangalore',
  description: 'Instagram Reels Production Company in Bangalore offering reel editing, motion graphics, shoot support, YouTube Shorts and monthly video packages.',
  alternates: { canonical: `${SITE.url}/social-media-reels/` },
  keywords: 'instagram reels production company in bangalore, instagram reels production, instagram reels editing services, instagram reels video production, reels video editing, social media video production, short form video production, professional reel editing, instagram reels marketing, youtube shorts video production, linkedin video production, motion graphics services, motion graphics video production, reel script writing, instagram reel shoot services, video captioning services, social media video editing, trending audio for reels, social media content calendar, monthly reels production, corporate reels production, product reels production, instagram reels production cost in bangalore',
  openGraph: {
    title: 'Instagram Reels Production Company in Bangalore',
    description: 'Instagram Reels Production Company in Bangalore offering reel editing, motion graphics, shoot support, YouTube Shorts and monthly video packages.',
    url: `${SITE.url}/social-media-reels/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Instagram Reels Production Company in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Instagram Reels Production Company in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Instagram Reels Production Company in Bangalore offering reel editing, motion graphics, shoot support, YouTube Shorts and monthly video packages.',
  url: `${SITE.url}/social-media-reels/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Instagram Reels Production Company in Bangalore', item: `${SITE.url}/social-media-reels/` },
  ],
}

const data = {
  badge: 'Instagram Reels Production Company in Bangalore',
  h1: 'Instagram Reels Production Company ',
  h1Accent: ' in Bangalore',
  lead: 'Professional Instagram Reels, Short-Form Videos and Motion Graphics',
  tagline: 'Nakshatra Namaha Creations is a reliable Instagram Reels Production Company in Bangalore, offering professional Instagram Reels production and video editing services for startups, SMEs, D2C brands and businesses.',
  desc: 'We create Instagram Reels, YouTube Shorts, LinkedIn videos and motion graphics tailored to your brand and audience. Our in-house team handles reel scripting, shoot support, video editing, captions, animations and platform-specific delivery with fixed monthly packages and clear deliverables.',
  stat1: '5000+',
  stat1Label: 'Reels Delivered',
  trustPoints: [
    'Professional Instagram Reels Production',
    'In-House Video Editing Team',
    'Fixed Monthly Content Packages',
    'Zero Outsourcing',
  ],
  serviceName: 'Instagram Reels production',
  h2Features: 'Instagram Reels Production and Video Editing Services',
  featuresIntro: 'Nakshatra Namaha Creations is a professional Instagram Reels Production Company in Bangalore providing complete short-form video production for businesses and personal brands. Our Instagram Reels Video Production services include scripting, filming support, editing, motion graphics, captions and monthly content planning.',
  features: [
    { h3: 'Instagram Reel Script Writing and Hooks', desc: 'Our Reel Script Writing services include creative concepts, engaging opening hooks and short-form storytelling. We develop scripts that communicate your brand message clearly and encourage viewers to continue watching.' },
    { h3: 'Instagram Reel Shooting and Production Support', desc: 'Our Instagram Reel Shoot Services include shot planning, framing guidance and production coordination. We support founder-led videos, promotional shoots and business content filmed at suitable studios, offices or through remote production arrangements.' },
    { h3: 'Professional Reels Video Editing', desc: 'Our Instagram Reels Editing Services include footage selection, transitions, pacing, on-screen text and subtitles. We provide Professional Reel Editing with branded visuals and platform-appropriate video formats.' },
    { h3: 'Motion Graphics and Animated Elements', desc: 'Our Motion Graphics Services include animated titles, infographics, lower thirds, callouts and transitions. We provide Motion Graphics Video Production to enhance promotional videos, business explainers and talking-head content.' },
    { h3: 'Trending Audio and Background Music', desc: 'Our Reels Video Editing services include audio synchronisation, background music and sound effects. We select suitable Trending Audio for Reels where licensing and platform usage rights permit.' },
    { h3: 'Multi-Platform Short-Form Video Production', desc: 'Our Short Form Video Production services include Instagram Reels, Facebook Reels, YouTube Shorts and LinkedIn videos. We also provide YouTube Shorts Video Production and LinkedIn Video Production with suitable video dimensions, captions and editing styles.' },
    { h3: 'Monthly Instagram Reels Production Packages', desc: 'Our Monthly Reels Production services include planned video quantities based on your selected package. Businesses can choose suitable monthly volumes, such as 12 or 20 Reels, according to their content requirements and agreed scope.' },
    { h3: 'Social Media Content Calendar Planning', desc: 'Our Social Media Content Calendar services help businesses organise Reels around marketing campaigns, promotional activities and brand communication. We develop monthly content plans and coordinate scripts, creative concepts and production schedules.' },
    { h3: 'Reel Analytics and Performance Reviews', desc: 'Our Instagram Reels Marketing support includes reviewing available content performance metrics such as reach, views, engagement and audience retention. We use these insights to identify useful content formats and improve future production planning.' },
  ],
  h2Why: 'Why Choose Our Instagram Reels Production Company in Bangalore?',
  whyIntro: 'As an experienced Instagram Reels Production Company in Bangalore, Nakshatra Namaha Creations provides short-form video content with professional editing, creative planning and in-house production.',
  why: [
    { n: '01', h3: 'Consistent Monthly Reels Production', body: 'Our Instagram Reels Production Company in Bangalore supports businesses with regular video production based on agreed monthly deliverables. We coordinate content planning, editing and publishing-ready video delivery to maintain a consistent content schedule.' },
    { n: '02', h3: 'Short-Form Video Editing Expertise', body: 'Our Social Media Video Editing services focus on engaging hooks, relevant pacing, captions, transitions and platform-specific presentation. We edit videos according to the intended audience, brand style and communication objectives.' },
    { n: '03', h3: 'Complete Script, Shoot and Editing Support', body: 'Our Social Media Video Production services combine concept planning, scriptwriting, shoot guidance and video editing. This coordinated approach helps businesses manage short-form video production through one team.' },
    { n: '04', h3: 'Fixed Monthly Packages and Deliverables', body: 'Our Instagram Reels Production Company in Bangalore provides packages based on video quantity, editing requirements, animation and shoot support. Clients receive clearly defined deliverables, revision terms and monthly production schedules.' },
    { n: '05', h3: 'Experienced In-House Creative Team', body: 'With 35+ in-house specialists, Nakshatra Namaha Creations supports video production, editing, animation and creative design. Our team manages Video Captioning Services, motion graphics and content production without outsourcing.' },
    { n: '06', h3: 'Experience Across 5000+ Reels', body: 'Our team has delivered 5000+ Reels for ecommerce, education, healthcare, real estate, SaaS and personal brands. We provide Corporate Reels Production and Product Reels Production tailored to different industries and marketing requirements.' },
  ],
  techStack: ['Adobe Premiere Pro', 'Adobe After Effects', 'Final Cut Pro', 'CapCut Pro', 'DaVinci Resolve', 'Figma', 'Adobe Illustrator', 'Pro Tools'],
  h2Tech: 'Instagram Reels Editing Software and Production Tools',
  techIntro: 'Our Instagram Reels Production Company in Bangalore uses professional editing and motion graphics tools to develop short-form video content.',
  h2Faq: 'Instagram Reels Production - Frequently Asked Questions',
  faqs: [
    { q: 'What does an Instagram Reels Production Company in Bangalore do?', a: 'An Instagram Reels Production Company in Bangalore creates short-form videos for businesses, brands and content creators. Services include scripting, shoot support, editing, captions, motion graphics and video delivery for Instagram and other social media platforms.' },
    { q: 'How much does Instagram Reels production cost in Bangalore?', a: 'Instagram Reels Production Cost in Bangalore depends on video duration, monthly volume, shoot requirements, animation complexity and editing. Nakshatra Namaha Creations provides quotations based on the agreed project scope or monthly package.' },
    { q: 'What is the turnaround time for Instagram Reel editing?', a: 'Editing timelines depend on video length, footage quality, motion graphics requirements and revisions. Our team provides an estimated delivery schedule after reviewing the footage and production requirements.' },
    { q: 'Can NNC shoot Instagram Reel footage for my business?', a: 'Yes. Our Instagram Reels Production services include shoot planning and filming support for suitable business and promotional content. We coordinate production requirements based on the agreed location, schedule and scope.' },
    { q: 'How does the Reel approval process work?', a: 'Our team prepares scripts, content concepts or editing plans for review where applicable. Clients can review completed drafts and request revisions according to the agreed project terms before final delivery.' },
    { q: 'Do you provide trending music and sound effects for Instagram Reels?', a: "Yes. Our Instagram Reels Editing Services include suitable background music, audio synchronisation and sound effects. Music selection depends on available licences and the intended platform's commercial usage rules." },
    { q: 'Can you create Instagram Reels, YouTube Shorts and LinkedIn videos from the same footage?', a: 'Yes. We can prepare platform-specific versions using suitable footage. Our team adjusts video dimensions, captions, pacing and editing based on the intended platform and agreed deliverables.' },
    { q: 'Will I own the final Instagram Reel files?', a: 'Final video ownership, usage rights and editable project-file handover are defined in the agreed contract. Third-party music, stock footage, fonts and other licensed assets remain subject to their respective usage terms.' },
  ],
}

export default function SocialMediaReelsPage() {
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

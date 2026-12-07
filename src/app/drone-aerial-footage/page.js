import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Drone Videography Services in Bangalore | NNC',
  description: 'Drone Videography Services in Bangalore for real estate, industrial shoots, events and aerial films. Professional drone filming and editing. Get a quote.',
  alternates: { canonical: `${SITE.url}/drone-aerial-footage/` },
  keywords: 'drone videography services in bangalore, drone videography, drone photography services, drone shooting services in bangalore, aerial videography services, aerial photography services, drone video production, professional drone videography, drone filming services, real estate drone videography, real estate aerial photography, industrial drone videography, factory drone videography, corporate drone videography, event drone videography, wedding drone videography, fpv drone videography, cinematic drone videography, 4k drone video shooting, drone video editing, aerial cinematography services, dgca certified drone pilots, drone shoot cost in bangalore',
  openGraph: {
    title: 'Drone Videography Services in Bangalore | NNC',
    description: 'Drone Videography Services in Bangalore for real estate, industrial shoots, events and aerial films. Professional drone filming and editing. Get a quote.',
    url: `${SITE.url}/drone-aerial-footage/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Drone Videography Services in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Drone Videography Services in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'Drone Videography Services in Bangalore for real estate, industrial shoots, events and aerial films. Professional drone filming and editing.',
  url: `${SITE.url}/drone-aerial-footage/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Drone Videography Services in Bangalore', item: `${SITE.url}/drone-aerial-footage/` },
  ],
}

const data = {
  badge: 'Drone Videography Services in Bangalore',
  h1: 'Drone Videography Services ',
  h1Accent: ' in Bangalore',
  lead: 'Professional Drone Filming and Aerial Cinematography for Businesses',
  tagline: 'Nakshatra Namaha Creations offers professional Drone Videography Services in Bangalore, including drone filming and aerial cinematography for real estate projects, manufacturing facilities, corporate events, resorts and commercial properties.',
  desc: 'We specialise in real estate flythroughs, industrial aerial videos, event coverage, FPV drone shots and cinematic aerial footage using professional drone equipment. Our production team handles shoot planning, aerial filming, editing and colour grading, delivering high-quality drone videos tailored to your business and promotional requirements.',
  stat1: '300+',
  stat1Label: 'Drone Shoots',
  trustPoints: [
    'Professional Drone Videography',
    'DGCA-Compliant Drone Operations',
    '4K / 6K Video Production Options',
    'Fixed Project Pricing',
  ],
  serviceName: 'drone videography',
  h2Features: 'Professional Drone Videography and Aerial Filming Services',
  featuresIntro: 'Nakshatra Namaha Creations provides Drone Videography Services in Bangalore for businesses requiring professional aerial visuals and cinematic footage. Our Aerial Videography Services include real estate shoots, factory aerials, corporate events, FPV filming and post-production.',
  features: [
    { h3: 'DGCA-Compliant Drone Filming', desc: 'Our Drone Filming Services are planned around applicable DGCA requirements, remote pilot qualifications and operational safety procedures. We coordinate suitable DGCA Certified Drone Pilots for projects requiring authorised drone operations.' },
    { h3: 'Drone Shoot Planning and Airspace Permissions', desc: 'Our Drone Shooting Services in Bangalore include pre-flight planning, location assessment and applicable airspace checks. We coordinate required permissions through the relevant aviation and local authorities, depending on the proposed shoot location.' },
    { h3: 'Cinematic Drone Video Production', desc: 'Our Drone Video Production services use professional drone platforms such as DJI Inspire 3, Mavic 3 Cine and suitable FPV equipment. We provide 4K Drone Video Shooting and higher-resolution capture options based on equipment availability and project requirements.' },
    { h3: 'Real Estate Drone Videography', desc: 'Our Real Estate Drone Videography services showcase residential projects, commercial properties, building exteriors and surrounding locations. We also provide Real Estate Aerial Photography for property marketing, project presentations and promotional materials.' },
    { h3: 'Industrial and Factory Drone Videography', desc: 'Our Industrial Drone Videography services capture manufacturing facilities, warehouses, industrial campuses and infrastructure projects. We provide Factory Drone Videography to showcase building layouts, operational scale and facility exteriors.' },
    { h3: 'Corporate Event and Wedding Drone Videography', desc: 'Our Event Drone Videography services support suitable corporate events, conferences, outdoor gatherings and promotional productions. We also provide Wedding Drone Videography for eligible venues and permitted outdoor locations, subject to safety and airspace requirements.' },
    { h3: 'FPV Drone Videography', desc: 'Our FPV Drone Videography services create dynamic aerial perspectives for suitable commercial properties, promotional videos and controlled filming environments. We plan flight paths and camera movements based on location access, safety and production requirements.' },
    { h3: 'Drone Video Editing and Colour Grading', desc: 'Our Drone Video Editing services include footage selection, stabilisation, professional editing and colour grading. We use tools such as DaVinci Resolve and Adobe Premiere Pro to prepare polished aerial videos for business and promotional use.' },
    { h3: 'Multi-Platform Drone Video Production', desc: 'Our Cinematic Drone Videography services include different video lengths and aspect ratios for websites, YouTube, Instagram and advertising campaigns. We prepare long-form aerial videos, promotional clips and short vertical edits based on the approved project scope.' },
  ],
  h2Why: 'Why Choose Our Drone Videography Services in Bangalore?',
  whyIntro: 'Nakshatra Namaha Creations offers Drone Videography Services in Bangalore with professional filming, post-production and structured project coordination.',
  why: [
    { n: '01', h3: 'Professional and Compliant Drone Operations', body: 'Our Drone Videography Services in Bangalore are planned with applicable aviation regulations, safety procedures and location permissions in mind. We review operational requirements before confirming aerial filming arrangements.' },
    { n: '02', h3: 'Professional Aerial Filming Equipment', body: 'Our Aerial Cinematography Services use suitable professional drone platforms for commercial filming. We select equipment based on the required resolution, filming environment and creative requirements.' },
    { n: '03', h3: 'Complete Drone Filming and Editing', body: 'Our Professional Drone Videography services cover shoot planning, aerial footage capture, editing and colour grading. We provide completed videos according to the agreed production requirements.' },
    { n: '04', h3: 'Drone Shoot Planning and Permissions', body: 'Our team coordinates airspace checks, location assessments and relevant permission requirements before filming. This helps clients understand operational restrictions and plan shoots around applicable regulations.' },
    { n: '05', h3: 'Experienced In-House Production Team', body: 'With 35+ in-house specialists, Nakshatra Namaha Creations supports corporate video production, editing, colour grading and creative services. We coordinate drone footage with other production elements to maintain visual consistency.' },
    { n: '06', h3: 'Experience Across 300+ Drone Shoots', body: 'Our team has worked on 300+ drone shoots covering real estate, manufacturing facilities, resorts, weddings and commercial productions. We provide Corporate Drone Videography and Aerial Photography Services for businesses across different industries.' },
  ],
  techStack: ['DJI Inspire 3', 'DJI Mavic 3 Cine', 'FPV Drones', 'DaVinci Resolve', 'Adobe Premiere Pro', 'Digital Sky', 'DGCA Requirements', 'ProRes / High-Resolution Capture'],
  h2Tech: 'Drone Videography Equipment and Production Tools',
  techIntro: 'Our Drone Videography Services in Bangalore use suitable drone equipment and professional editing software based on project requirements.',
  h2Faq: 'Drone Videography Services - Frequently Asked Questions',
  faqs: [
    { q: 'What are Drone Videography Services in Bangalore?', a: 'Drone Videography Services in Bangalore provide aerial video footage and photography for real estate, commercial properties, events, industrial facilities and promotional films, including shoot planning, aerial filming and editing.' },
    { q: 'How much does a drone shoot cost in Bangalore?', a: 'Drone Shoot Cost in Bangalore depends on location, shoot duration, drone equipment, travel, permissions and editing requirements. We provide fixed-price quotations based on project scope.' },
    { q: 'Do you provide DGCA-compliant drone filming services?', a: 'Yes. Our drone filming services follow applicable DGCA regulations, remote pilot certification, equipment requirements and necessary flight permissions.' },
    { q: 'Can you shoot drone videos near airports or restricted areas?', a: 'Drone filming near airports and restricted airspace requires appropriate authorisation where applicable. Our team reviews locations and coordinates necessary permissions before filming.' },
    { q: 'What weather conditions are suitable for drone videography?', a: 'Drone videography requires suitable weather, visibility and wind conditions. Heavy rain, strong winds and poor visibility may require shoots to be rescheduled for safety.' },
    { q: 'Do you provide raw drone footage or edited videos?', a: 'Our Drone Video Production services include edited and colour-graded aerial videos. Raw drone footage is available based on agreed project deliverables.' },
    { q: 'Can you combine drone footage with ground-level corporate videos?', a: 'Yes. We combine aerial footage with ground-level video production, including corporate interviews, facility footage, product visuals and drone shots.' },
    { q: 'Do you provide drone videography for real estate and industrial projects?', a: 'Yes. Our Drone Videography Services in Bangalore cover residential properties, commercial buildings, industrial facilities and manufacturing locations, based on project requirements, site access and filming permissions.' },
  ],
}

export default function DroneAerialFootagePage() {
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

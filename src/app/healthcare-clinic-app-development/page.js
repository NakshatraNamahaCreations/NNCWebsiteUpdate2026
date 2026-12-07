import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'Healthcare App Development Company in Bangalore',
  description: 'Healthcare App Development Company in Bangalore offering custom clinic and hospital apps with appointments, telemedicine, EMR and patient management.',
  alternates: { canonical: `${SITE.url}/healthcare-clinic-app-development` },
  keywords: 'healthcare app development bangalore, clinic mobile app, doctor appointment app, telemedicine app development, emr app, hospital app development',
  openGraph: {
    title: 'Healthcare App Development Company in Bangalore',
    description: 'Healthcare App Development Company in Bangalore offering custom clinic and hospital apps with appointments, telemedicine, EMR and patient management.',
    url: `${SITE.url}/healthcare-clinic-app-development`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'Healthcare App Development NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Healthcare & Clinic App Development',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'India',
  description: 'Healthcare App Development Company in Bangalore offering custom clinic and hospital apps with appointments, telemedicine, EMR and patient management.',
  url: `${SITE.url}/healthcare-clinic-app-development`,
}

const breadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'Healthcare & Clinic Apps', item: `${SITE.url}/healthcare-clinic-app-development` },
  ],
}

const data = {
  badge: 'Healthcare & Clinic Apps',
  h1: 'Healthcare App Development',
  h1Accent: 'Company in Bangalore',
  lead: 'Custom Healthcare & Clinic Mobile Apps for Android and iOS',
  tagline: 'Nakshatra Namaha Creations is a leading Healthcare App Development Company in Bangalore, offering custom healthcare app development services for clinics, hospitals, diagnostic centres and telemedicine businesses.',
  desc: 'Our healthcare mobile app development services include Android and iOS apps using React Native and Flutter, with appointment booking, teleconsultation, digital prescriptions, electronic medical records (EMR) and patient management. We build secure healthcare applications with fixed pricing, source code ownership and an experienced in-house team.',
  stat1: '25+',
  stat1Label: 'Healthcare Apps Delivered',
  serviceName: 'healthcare and clinic mobile app development',
  h2Features: 'Healthcare App Development Services for Clinics and Hospitals',
  featuresIntro:
    'Nakshatra Namaha Creations is a professional Healthcare App Development Company in Bangalore providing custom healthcare applications for clinics, hospitals and diagnostic centres. Our healthcare app development services include patient apps, doctor dashboards, appointment scheduling, telemedicine and administrative tools.',
  features: [
    { h3: 'Doctor Appointment Booking App Development', desc: 'Our doctor appointment booking app development includes doctor-wise availability, OPD slot management, waitlists and automated reminders, helping patients book consultations and clinics manage schedules.' },
    { h3: 'Telemedicine App Development', desc: 'We offer telemedicine app development and teleconsultation app development with video, voice and chat consultations, enabling doctors and patients to communicate and share medical reports securely.' },
    { h3: 'Digital Prescription Management', desc: 'Our healthcare application development includes digital prescriptions, medication search, dosage templates, prescription history and PDF export for simplified prescription management.' },
    { h3: 'Patient Management and EMR Integration', desc: 'Our patient management app development supports consultation history, prescriptions, allergies and medical reports. We also provide Electronic Medical Record (EMR) Integration with role-based access to organise patient records securely.' },
    { h3: 'Laboratory and Diagnostic Integration', desc: 'We develop healthcare apps with lab test booking, report uploads and diagnostic result sharing, allowing authorised doctors and patients to access reports conveniently.' },
    { h3: 'Online Payment and Insurance Support', desc: 'Our custom healthcare app development includes Razorpay and UPI integration for consultation payments, along with invoice generation to support insurance reimbursement documentation.' },
    { h3: 'Doctor and Clinic Admin Dashboard', desc: 'Our clinic app development and hospital app development services include dashboards for doctors, receptionists and administrators to manage appointments, patient records and staff permissions.' },
    { h3: 'Appointment Reminders and Follow-Ups', desc: 'We integrate SMS, WhatsApp and push notifications for appointment confirmations, medication reminders and follow-up visits, subject to consent and service availability.' },
    { h3: 'Patient Reviews and Feedback', desc: 'Our healthcare apps include consultation ratings, patient feedback and review management, helping healthcare providers monitor service quality.' },
  ],
  h2Why: 'Why Choose Our Healthcare App Development Company in Bangalore?',
  why: [
    { n: '01', h3: 'Secure Healthcare App Development', body: 'Our Healthcare App Development Company in Bangalore focuses on encrypted patient data, role-based access, audit logs and secure hosting to support applicable healthcare data protection requirements.' },
    { n: '02', h3: 'Cross-Platform Healthcare Mobile App Development', body: 'Our React Native healthcare app development and Flutter healthcare app development services support Android and iOS applications using shared codebases, simplifying updates and maintenance. ' },
    { n: '03', h3: 'Integrated Teleconsultation', body: 'We develop video and chat consultation features using WebRTC, supporting remote appointments, medical report sharing and digital prescriptions.' },
    { n: '04', h3: 'Fixed Pricing and Project Scope', body: 'Our Healthcare App Development Company in Bangalore offers fixed-price quotations based on agreed features, integrations and development requirements.' },
    { n: '05', h3: 'Experienced In-House Developers', body: 'With 35+ specialists, our healthcare app developers in Bangalore handle design, development and testing using React Native, Flutter and modern backend technologies.' },
    { n: '06', h3: 'Experience Across 25+ Healthcare Applications', body: 'Our team has delivered 25+ healthcare apps for hospitals, dental clinics, dermatology clinics, diagnostic centres and telemedicine businesses.' },
  ],
  techStack: ['React Native', 'Flutter', 'Node JS', 'MongoDB', 'WebRTC', 'Razorpay', 'Firebase', 'AWS'],
  h2Tech: 'Healthcare App Development Technology Stack',
  h2Faq: 'Healthcare App Development - Frequently Asked Questions',
  faqs: [
    { q: 'What does a Healthcare App Development Company in Bangalore do?', a: 'A Healthcare App Development Company in Bangalore develops mobile applications for clinics, hospitals and healthcare providers, including appointment booking, teleconsultation, digital prescriptions, patient records and admin dashboards.' },
    { q: 'How much does healthcare mobile app development cost in Bangalore?', a: 'The cost of healthcare app development in Bangalore depends on features, design, EMR integration, teleconsultation and backend requirements. Nakshatra Namaha Creations provides fixed-price quotations based on project scope.' },
    { q: 'How long does healthcare app development take?', a: 'Development time depends on application complexity, number of screens, integrations and security requirements. Our team provides a timeline after reviewing the project.' },
    { q: 'Can you develop HIPAA-compliant or Indian data-privacy-compliant healthcare apps?', a: 'We build applications with encryption, role-based access and audit logs. Compliance depends on applicable regulations, hosting, operational practices and appropriate legal and security assessments.' },
    { q: 'Can you integrate my existing hospital management software?', a: 'Yes. Our healthcare app development services support integration with compatible hospital information systems, EMR platforms and practice management software through available APIs.' },
    { q: 'Can you add video consultations and doctor chat?', a: 'Yes. Our telemedicine app development services include video, voice and chat consultations using WebRTC, along with medical report sharing.' },
    { q: 'Can patients book appointments and access medical reports?', a: 'Yes. Our healthcare applications support appointment booking, authorised medical report access, consultation history and patient reminders.'},
    { q: 'Will I own the healthcare app source code?', a: 'Yes. Nakshatra Namaha Creations provides source code ownership for custom-developed components under agreed project terms. Third-party services remain subject to their licences.'}
  ],
}

export default function HealthcareClinicAppPage() {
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

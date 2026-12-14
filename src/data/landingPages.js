/**
 * Landing-page content — service × location SEO landing pages.
 * Ported from the standalone "Nakshatra NAMAHA Website landing page" project
 * into the main NNC website. Each published combination renders at
 * /landing/<slug>.
 */

import { WORKS_FOR_LANDING } from '@/data/worksData'

export const LANDING_COMPANY = {
  legalName: 'Nakshatra Namaha Creations',
  tagline: 'Your Digital Solutions Partner',
  siteUrl: 'https://www.nakshatranamahacreations.com',
  logo: '/assets/nnc-logo.png',
  foundedYear: 2015,
  phone: '+91 99005 66466',
  phoneDigits: '919900566466',
  email: 'info@nakshatranamahacreations.com',
  stats: { googleRating: '4.9', reviewCount: '87', teamSize: '35+', websites: '2K+' },
}

const SERVICES = {
  'website-development': {
    name: 'Website Development',
    slugPattern: 'website-development-company-in-{location}',
    cat: 'website',
    summary: 'Corporate websites, ecommerce platforms and web apps built on React and Next.js.',
    deliverables: [
      { title: 'Corporate Websites', description: 'Professional Corporate Website Development to showcase your business, services and brand identity.' },
      { title: 'Ecommerce Platforms', description: 'Custom Ecommerce Website Development with product catalogues, payment integration and order management.' },
      { title: 'Web Applications & Portals', description: 'Scalable Web Application Development for dashboards, customer portals and business management systems.' },
      { title: 'Landing Pages', description: 'Conversion-focused Landing Page Development for advertising campaigns, product launches and lead generation.' },
      { title: 'CMS Platforms', description: 'Flexible CMS Website Development that makes website content easy to manage and update.' },
      { title: 'Progressive Web Apps', description: 'Progressive Web App Development for responsive, installable web experiences on supported devices.' },
    ],
  },
  'mobile-app-development': {
    name: 'Mobile App Development',
    slugPattern: 'mobile-app-development-company-in-{location}',
    cat: 'mobile',
    summary: 'iOS and Android apps built with React Native and Flutter from a single codebase.',
    deliverables: [
      { title: 'React Native Apps', description: 'One codebase shipping to both iOS and Android.' },
      { title: 'Flutter Apps', description: 'High performance cross platform builds.' },
      { title: 'Native iOS & Android', description: 'Platform native builds where they are warranted.' },
      { title: 'On-demand Apps', description: 'Booking, delivery and service marketplaces.' },
      { title: 'Ecommerce Apps', description: 'Mobile storefronts with payments built in.' },
      { title: 'App Maintenance', description: 'Updates, monitoring and store submissions.' },
    ],
  },
  'crm-custom-software': {
    name: 'CRM & Custom Software',
    slugPattern: 'crm-software-development-company-in-{location}',
    cat: 'crm',
    summary: 'SaaS products, dashboards and automations built around how you actually work.',
    deliverables: [
      { title: 'Custom CRM Systems', description: 'Track leads, deals and customers your way.' },
      { title: 'SaaS Platforms', description: 'Subscription products built to scale.' },
      { title: 'Admin Dashboards', description: 'Real-time visibility across your business.' },
      { title: 'Workflow Automation', description: 'Replace manual work with software.' },
      { title: 'ERP & Inventory', description: 'Stock, orders and operations in one place.' },
      { title: 'API Integrations', description: 'Connect the tools you already use.' },
    ],
  },
  'digital-marketing': {
    name: 'Digital Marketing & SEO',
    slugPattern: 'digital-marketing-agency-in-{location}',
    cat: 'marketing',
    summary: 'SEO, Google Ads and Meta campaigns measured against revenue, not impressions.',
    deliverables: [
      { title: 'Search Engine Optimisation', description: 'Rank for the terms your buyers search.' },
      { title: 'Google Ads', description: 'Search and shopping campaigns that convert.' },
      { title: 'Meta Ads', description: 'Facebook and Instagram campaigns that sell.' },
      { title: 'Social Media Management', description: 'Consistent presence, handled for you.' },
      { title: 'Local SEO & GMB', description: 'Show up in your city and on the map.' },
      { title: 'Analytics & Reporting', description: 'Clear reports tied to business outcomes.' },
    ],
  },
  'corporate-video': {
    name: 'Corporate Video & Animation',
    slugPattern: 'corporate-video-production-company-in-{location}',
    cat: 'video',
    summary: 'Brand films, 2D animation and drone work produced end to end in house.',
    deliverables: [
      { title: 'Corporate Brand Films', description: 'Films that tell your company story.' },
      { title: '2D Explainer Animation', description: 'Make complex offerings simple.' },
      { title: 'Product Ad Shoots', description: 'Studio and on-location product films.' },
      { title: 'Drone & Aerial', description: 'Cinematic aerial coverage.' },
      { title: 'Social Media Reels', description: 'Short-form video that performs.' },
      { title: 'Motion Graphics', description: 'Animated titles, logos and graphics.' },
    ],
  },
  'graphic-design-branding': {
    name: 'Graphic Design & Branding',
    slugPattern: 'branding-agency-in-{location}',
    cat: 'website',
    summary: 'Logo, UI/UX and complete brand identity systems.',
    deliverables: [
      { title: 'Logo & Identity', description: 'Marks, palettes and type systems.' },
      { title: 'Brand Guidelines', description: 'A consistent look across every touchpoint.' },
      { title: 'UI/UX Design', description: 'Interfaces designed for web and apps.' },
      { title: 'Social Media Kits', description: 'Templates your team can run with.' },
      { title: 'Marketing Collateral', description: 'Brochures, decks and print design.' },
      { title: 'Packaging Design', description: 'Retail-ready packaging that stands out.' },
    ],
  },
}

const LOCATIONS = {
  bangalore: { name: 'Bangalore', region: 'Karnataka' },
  mumbai: { name: 'Mumbai', region: 'Maharashtra' },
  mysuru: { name: 'Mysuru', region: 'Karnataka' },
  hyderabad: { name: 'Hyderabad', region: 'Telangana' },
}

/**
 * Per-slug SEO overrides.
 * Any key you add here overrides the auto-generated title/description for that
 * exact landing-page slug. Leave the whole map empty to use the template defaults.
 * Example:
 *   'website-development-company-in-bangalore': {
 *     title: 'Custom title here',
 *     description: 'Custom description here',
 *   },
 */
const SEO_OVERRIDES = {
  'crm-software-development-company-in-bangalore': {
    description: 'Best CRM & Custom Software Company in Bangalore. Get SaaS, dashboards and automation solutions from our expert team. Call +91 99005 66466 for a free quote.',
  },
  'mobile-app-development-company-in-bangalore': {
    description: 'Best Mobile App Development Company in Bangalore. iOS and Android apps using React Native and Flutter. Since 2015. Call +91 99005 66466 for a free quote.',
  },
  'website-development-company-in-bangalore': {
    description: 'Best website development company in Bangalore for corporate websites, ecommerce and React/Next.js web apps. Call +91 99005 66466 for a free quote.',
  },
  'corporate-video-production-company-in-bangalore': {
    title: 'Corporate Video Production Company in Bangalore',
    description: 'Corporate Video Production Company in Bangalore offering brand films, corporate shoots, 2D animation, product videos, drone footage and editing.',
  },
  'website-development-company-in-hyderabad': {
    description: 'Best website development company in Hyderabad for corporate websites, ecommerce and React/Next.js web apps. Call +91 99005 66466 for a free quote.'
  },
  'website-development-company-in-mysuru': {
    description: 'Best website development company in Mysuru for corporate websites, ecommerce and React/Next.js web apps. Call +91 99005 66466 for a free quote.'
  },
  'digital-marketing-agency-in-bangalore': {
    title: 'Digital Marketing Agency in Bangalore',
    description: 'Digital Marketing Agency in Bangalore offering SEO, Google Ads, Meta Ads, social media marketing and local SEO to help businesses generate leads.',
  },
  'website-development-company-in-mumbai': {
    description: 'Best website development company in Mumbai for corporate websites, ecommerce and React/Next.js web apps. Call +91 99005 66466 for a free quote.'
  }
}

/* Which service/location combos are published (opted in explicitly). */
const PUBLISHED = [
  { service: 'website-development', locations: ['bangalore', 'mumbai', 'mysuru', 'hyderabad'] },
  { service: 'mobile-app-development', locations: ['bangalore'] },
  { service: 'crm-custom-software', locations: ['bangalore'] },
  { service: 'digital-marketing', locations: ['bangalore'] },
  { service: 'corporate-video', locations: ['bangalore'] },
  { service: 'graphic-design-branding', locations: ['bangalore'] },
]

export const DIFFERENTIATORS = [
  { title: 'PageSpeed 90+ guaranteed', description: 'Our website development projects include a written PageSpeed 90+ commitment, as specified in the service contract.' },
  { title: 'Complete Source Code Ownership', description: 'Receive your website source code upon delivery, without platform lock-in.' },
  { title: 'Fixed Pricing and Clear Scope', description: 'We agree on project requirements, pricing and timelines before development begins.' },
  { title: 'Zero outsourcing', description: 'Our 35+ in-house specialists handle design and development without subcontractors.' },
  { title: 'Modern Development Technologies', description: 'Our Web Development Company in Bangalore uses React JS, Next.js, Node.js, TypeScript and Tailwind CSS.' },
  { title: 'Experience Across Industries', description: 'Since 2015, we have delivered 2500+ digital projects across 10+ industry verticals.' },
]

export const PROBLEM_CATEGORIES = [{"label":"Losing business online","headline":"You're invisible where it matters most","problems":["Customers can't find us on Google when they search for our services.","Competitors with weaker products outrank us on search.","Our website gets visitors but almost no enquiries.","We rely entirely on referrals and word of mouth.","People visit our site, then leave without contacting us.","We have no idea where our leads actually come from.","Our phone stopped ringing after competitors went digital.","We lose customers to businesses that simply look more professional online.","Prospects assume we're small because of our outdated site.","We can't compete with the organised players in our city."]},{"label":"Outdated & unprofessional","headline":"First impressions are made in seconds","problems":["Our website looks like it was built ten years ago.","The design feels cheap and it hurts our brand.","Our site doesn't reflect the quality of our work.","It's embarrassing to share our website link with clients.","Our logo and branding are inconsistent across pages.","The site is a template everyone else in our industry also uses.","Half the pages still have placeholder or dummy content.","Our website hasn't been updated in years.","The photos are low quality and stretched out of shape.","Nothing about the site feels premium."]},{"label":"Slow & broken","headline":"Every second of load time costs you customers","problems":["Our website takes forever to load.","Pages freeze or crash on older phones.","Images take several seconds to appear.","Customers leave before the site even loads.","Our Google PageSpeed score is deep in the red.","Contact forms fail silently and we never get the enquiry.","Links lead to 404 pages.","The site goes down and we don't even find out.","Every update seems to break something else.","Our hosting is unreliable and painfully slow."]},{"label":"Mobile experience","headline":"Most of your visitors are on a phone","problems":["Our site is barely usable on a phone.","Buttons are too small to tap on mobile.","Text overflows off the edge of the screen.","Customers have to pinch and zoom just to read us.","The mobile menu doesn't open properly.","Most of our traffic is mobile, but the site was built for desktop.","Checkout is impossible to complete on a phone.","The call and WhatsApp buttons are buried or missing.","The mobile layout looks nothing like the desktop one.","We lose mobile visitors within seconds."]},{"label":"Search visibility","headline":"If they can't find you, they can't buy from you","problems":["We don't show up in local searches.","Our Google Business Profile isn't linked to our site.","We have no blog or content to rank for.","Competitors own page one while we sit on page five.","We paid for SEO and saw zero results.","Our pages have no proper titles or descriptions.","Google can't tell what our business actually does.","We have no schema or structured data.","Our site isn't being indexed properly.","We rank for our own name and nothing else."]},{"label":"Conversion & leads","headline":"Traffic means nothing without conversions","problems":["Visitors don't know what to do next on our site.","There's no clear call to action anywhere.","Our enquiry form asks too much and people give up.","We can't capture leads after office hours.","There's no way to book a call or demo online.","Our pricing is unclear, so people never enquire.","We get traffic but a terrible conversion rate.","Nothing on the site builds trust with a new visitor.","We can't run ads because we have no landing page.","Every ad click lands on a generic homepage and bounces."]},{"label":"Selling online","headline":"Selling online should be effortless","problems":["We simply can't sell our products online.","Our online store is clunky and hard to use.","The payment gateway keeps failing at checkout.","We lose sales to abandoned carts every day.","Managing inventory on our site is a nightmare.","We can't run discount codes or offers easily.","Customers can't track their own orders.","Shipping and tax calculations are always wrong.","Our store looks untrustworthy, so people don't pay.","We're stuck paying heavy fees on marketplace platforms."]},{"label":"Content & brand","headline":"Your brand deserves to be seen properly","problems":["We have no professional photos or videos of our work.","Our content doesn't explain why we're different.","We can't tell our story properly online.","Our reviews and testimonials are hidden away.","We have no case studies to show real results.","Our brand looks different on every platform.","We can't produce content consistently.","Our copy is full of jargon customers don't understand.","We have no video content at all.","Our social media and website don't match."]},{"label":"Control & ownership","headline":"It's your website, so you should own it","problems":["We have to call a developer for every tiny change.","Nobody knows who owns our website login.","We're locked into a platform we can't leave.","We don't even own our own source code.","Our previous developer simply disappeared.","Updating a single price takes days.","We're scared to touch the site in case it breaks.","We pay monthly for something we can't control.","Our domain and hosting are in someone else's name.","We have no backups if something goes wrong."]},{"label":"Trust & security","headline":"Trust is won or lost in an instant","problems":["Our site shows Not Secure in the browser bar.","We have no SSL certificate.","Customer data isn't stored safely.","We're genuinely worried about getting hacked.","Spam floods our contact form daily.","We have no privacy policy or terms of service.","Fake enquiries waste our team's time.","Our payment page doesn't look secure.","We can't prove online that we're a legitimate business.","A security warning is scaring customers away."]},{"label":"Past agency experience","headline":"You've been burned by an agency before","problems":["Every agency we hired overpromised and underdelivered.","Freelancers went silent halfway through the project.","We paid a premium and got a template.","Nobody explained the process to us.","The final bill was double the quote.","Our project dragged on for months with no end.","We were passed around offshore teams we never met.","Support vanished the moment we paid.","We never got trained on how to use our own site.","We're tired of starting over with a new vendor every year."]},{"label":"Growth & scale","headline":"Your website should scale with you","problems":["Our website can't handle traffic spikes during campaigns.","We can't launch new products or pages quickly.","Our tools don't talk to each other, like CRM, WhatsApp and email.","We manually copy leads between systems.","We can't grow without hiring more people.","Our processes are stuck on spreadsheets and paper.","We have no dashboard to see how the business is doing.","Expanding to a new city means starting from scratch online.","We can't measure the ROI of our marketing.","We know we're leaving money on the table online."]}]

export const TOTAL_PROBLEMS = PROBLEM_CATEGORIES.reduce((s, c) => s + c.problems.length, 0)

export const PORTFOLIO_CATEGORIES = [
  { id: 'website', label: 'Websites' },
  { id: 'mobile', label: 'Mobile apps' },
  { id: 'crm', label: 'CRM & Web apps' },
  { id: 'animation', label: '2D animation' },
  { id: 'video', label: 'Corporate video' },
  { id: 'marketing', label: 'Digital marketing' },
]

// Real NNC projects shown on the landing portfolio section.
// Single source lives in src/data/worksData.js (also used by /our-works).
// Add a new project there and it will appear on both pages automatically.
export const PORTFOLIO_ITEMS = WORKS_FOR_LANDING

export const TESTIMONIALS = [
  { name: 'Rahul Mehta', role: 'Founder, Kanchi Silks', rating: 5, quote: 'They rebuilt our store and sales went up within the first month. Fast, professional, and the site is genuinely ours.' },
  { name: 'Ananya Rao', role: 'Director, Meridian Group', rating: 5, quote: 'One team handled everything — design, build and SEO. We finally rank for the terms our customers actually search.' },
  { name: 'Vikram Shetty', role: 'CEO, FleetIQ', rating: 5, quote: 'The dashboard they built runs our whole operation. Clean code, delivered on time, and they handed us everything.' },
  { name: 'Priya Nair', role: 'Owner, Bloom & Co', rating: 5, quote: 'Our old site was embarrassing. The new one loads instantly and looks premium. Enquiries have doubled.' },
  { name: 'Arjun Kapoor', role: 'Partner, Sterling Finance', rating: 5, quote: 'PageSpeed 90+ in the contract was not a gimmick. They delivered exactly that, and the design is beautiful.' },
  { name: 'Sneha Iyer', role: 'Marketing Head, CareWell', rating: 5, quote: 'Responsive team, in-house and reachable. They understood healthcare and built a site patients trust.' },
]

export const PROCESS_STEPS = [
  { title: 'Discover', description: 'We understand your business goals, audience and website requirements.' },
  { title: 'Design', description: 'We create responsive, user-friendly website designs for your approval.' },
  { title: 'Develop', description: 'Our developers build fast, functional websites using modern technologies, including React JS and Next.js.' },
  { title: 'Launch & grow', description: 'We launch your website, hand over the source code and offer SEO and digital marketing support.' },
]

function buildFaqs() {
  return [
    {
      question: `Which is the best website development company in Bangalore?`,
      answer: `Nakshatra Namaha Creations is a Website Development Company in Bangalore offering custom websites, ecommerce platforms and web applications, supported by an experienced in-house team.`,
    },
    {
      question: `How long does website development take?`,
      answer: `Timelines depend on website complexity, design and features. We define the delivery schedule before development begins.`,
    },
    {
      question: `Do you outsource website development?`,
      answer: `No. Our 35+ in-house specialists handle website design and development without outsourcing.`,
    },
    {
      question: `Will I own my website source code?`,
      answer: `Yes. Clients receive complete website source code ownership according to the agreed project terms.`,
    },
    {
      question: `How much does website development cost in Bangalore?`,
      answer: `Website development costs depend on design, functionality and project requirements. We provide a fixed-price quotation after reviewing your needs.`,
    },
    {
      question: `Do you develop ecommerce websites?`,
      answer: `Yes. We build ecommerce websites with product management, payment gateway integration and order management features.`,
    },
    {
      question: `Which technologies do you use?`,
      answer: `We use React JS, Next.js, Node.js, TypeScript and Tailwind CSS for Responsive Website Development and custom web applications.`,
    },
    {
      question: `Do you provide SEO services?`,
      answer: `Yes. We offer SEO-Friendly Website Development, search engine optimisation and digital advertising services to support online visibility and lead generation.`,
    },
  ]
}

/**
 * Per-slug content overrides for the landing-page template.
 * Any field set here replaces the default (website-development-oriented) copy
 * for that one slug only, while preserving the shared design. Unset fields
 * fall back to the defaults in LandingContent.js. See the digital-marketing
 * entry below for the shape.
 */
const CONTENT_OVERRIDES = {
  'digital-marketing-agency-in-bangalore': {
    heroH1Primary: 'Digital Marketing Agency in',
    heroH1Accent: 'Bangalore',
    heroLead: 'Digital Marketing Strategies That Drive Leads and Business Growth',
    heroSub: 'Looking for a reliable Digital Marketing Agency in Bangalore? Nakshatra Namaha Creations provides digital marketing services for startups, SMEs and enterprises looking to improve online visibility, attract potential customers and generate quality leads. As an experienced Digital Marketing Agency in Bangalore, we offer Search Engine Optimisation, Google Ads, Meta Ads, social media marketing, local SEO and performance tracking. We deliver customised digital marketing solutions through an experienced in-house team, with transparent reporting and strategies aligned with your business goals.',
    heroNote: 'In-house team · SEO & paid advertising · Transparent reporting',
    deliverablesHeading: 'Digital Marketing Services in Bangalore for Business Growth',
    deliverablesSub: 'Nakshatra Namaha Creations is a professional Digital Marketing Agency in Bangalore offering SEO, paid advertising, social media management and digital marketing analytics for businesses. Our Digital Marketing Services in Bangalore focus on improving search visibility, reaching relevant audiences and generating business enquiries.',
    deliverables: [
      { title: 'Search Engine Optimisation (SEO)', description: "Our SEO Services in Bangalore help businesses improve their website's visibility in organic search results. As an SEO Company in Bangalore, we provide keyword research, on-page SEO, technical SEO, content optimisation and link-building strategies to help businesses target relevant searches and strengthen organic visibility." },
      { title: 'Google Ads and PPC Management', description: 'Our Google Ads Agency in Bangalore provides search, display and shopping advertising campaigns designed to reach potential customers. We offer Google Ads Management Bangalore and PPC Services Bangalore, including keyword targeting, ad copy, campaign optimisation, conversion tracking and performance monitoring.' },
      { title: 'Meta Ads - Facebook and Instagram Advertising', description: 'Our Meta Ads Agency Bangalore services include Facebook and Instagram advertising campaigns for brand awareness, customer enquiries and lead generation. We manage Facebook and Instagram Ads through audience targeting, ad creatives, campaign monitoring and performance optimisation.' },
      { title: 'Social Media Marketing and Management', description: 'As a Social Media Marketing Agency in Bangalore, we help businesses maintain a consistent presence across relevant social media platforms. Our Social Media Management services include content planning, creative design, publishing and engagement-focused strategies to strengthen brand visibility.' },
      { title: 'Local SEO and Google Business Profile Optimisation', description: 'Our Local SEO Services Bangalore help businesses improve their visibility in location-based Google searches and Google Maps. We provide Google Business Profile Optimisation, local keyword targeting, business information updates and relevant content strategies to improve local discoverability.' },
      { title: 'Digital Marketing Analytics and Reporting', description: 'Our Digital Marketing Analytics and Reporting services help businesses monitor website traffic, advertising performance, leads and customer actions. We use performance reports and conversion tracking to evaluate campaigns and identify opportunities for improvement.' },
    ],
    differentiatorsHeading: 'Why Choose Our Digital Marketing Agency in Bangalore?',
    differentiatorsSub: 'As an experienced Digital Marketing Agency in Bangalore, Nakshatra Namaha Creations provides digital marketing services with an in-house team, transparent communication and strategies based on business requirements.',
    differentiators: [
      { title: 'SEO and Performance Marketing Expertise', description: 'As a Performance Marketing Agency Bangalore, we combine SEO, Google Ads and Meta Ads to help businesses reach relevant audiences and measure campaign results.' },
      { title: 'Website Development and SEO Support', description: 'Our team develops websites using React JS, Next JS and modern web technologies. For applicable website development projects, we provide source code ownership and a PageSpeed 90+ guarantee according to the agreed contract.' },
      { title: 'Transparent Project Scope and Reporting', description: 'We define marketing objectives, deliverables and reporting requirements before execution. Our team monitors relevant performance indicators and provides updates based on the agreed campaign scope.' },
      { title: 'Complete In-House Team', description: 'With 35+ in-house specialists, we manage digital marketing, website development, design and related technical services without outsourcing.' },
      { title: 'Integrated Digital Marketing Services', description: 'Our Digital Marketing Company in Bangalore combines organic search optimisation, paid advertising, local SEO, social media marketing and analytics to support business growth.' },
      { title: 'Experience Across Multiple Industries', description: "Nakshatra Namaha Creations has delivered 2500+ projects across industries, including healthcare, real estate, ecommerce, education, hospitality, logistics and manufacturing. Our marketing strategies are tailored to each business's audience, services and objectives." },
    ],
    processHeading: 'Our Digital Marketing Process - From Strategy to Growth',
    processSub: 'Our Digital Marketing Agency in Bangalore follows a structured approach to campaign planning, execution and optimisation.',
    processSteps: [
      { title: 'Discover', description: 'We understand your business, target audience, competitors and marketing goals. Our team reviews your existing website, search visibility and advertising requirements to identify opportunities.' },
      { title: 'Plan and Design', description: 'We prepare a marketing strategy covering relevant keywords, target audiences, campaign objectives, content and creative requirements. The proposed scope and deliverables are reviewed before execution.' },
      { title: 'Execute', description: 'Our in-house team implements SEO improvements, launches Google Ads and Meta Ads campaigns, and manages agreed social media activities. Where required, we also support website and landing page improvements.' },
      { title: 'Monitor and Optimise', description: 'We review traffic, campaign performance, conversions and enquiry data. Our team uses these insights to refine targeting, content and campaign settings based on business goals.' },
    ],
    ctaSub: 'Looking for a professional Digital Marketing Agency in Bangalore to improve your online visibility and generate more business enquiries? Nakshatra Namaha Creations provides SEO, Google Ads, Meta Ads, social media management, local SEO and digital marketing reporting for startups, SMEs and enterprises.',
    ctaPoints: [
      'Free digital marketing consultation',
      'SEO, Google Ads and Meta Ads under one roof',
      'Transparent reporting and defined scope',
      'In-house team of 35+ specialists',
      'Strategies aligned with your business goals',
    ],
    ctaFormTitle: 'Get a Free Digital Marketing Quote',
    ctaFormSub: 'Share your business goals and our in-house team will respond with a proposed marketing scope and quotation.',
    faqs: [
      { question: 'Which is the best Digital Marketing Agency in Bangalore?', answer: 'Nakshatra Namaha Creations is a Digital Marketing Agency in Bangalore offering SEO, Google Ads, Meta Ads, social media management, local SEO and analytics. We provide customised digital marketing strategies with an in-house team and transparent reporting.' },
      { question: 'What digital marketing services do you offer in Bangalore?', answer: 'Our services include Search Engine Optimisation, Google Ads, Meta Ads, Facebook and Instagram advertising, social media management, local SEO and campaign reporting. We also provide website development and landing page support based on business requirements.' },
      { question: 'How much do digital marketing services cost in Bangalore?', answer: 'Digital marketing costs depend on the selected services, campaign requirements, competition and project scope. Nakshatra Namaha Creations provides quotations based on your business goals and required deliverables. Advertising budgets are determined separately where applicable.' },
      { question: 'How long does SEO and digital marketing take to show results?', answer: 'Results depend on the channel, competition, website condition and campaign objectives. Paid advertising can begin generating traffic after campaigns are approved and launched, while SEO typically requires sustained optimisation before meaningful organic improvements become visible.' },
      { question: 'Do you provide Google Ads and Meta Ads management?', answer: 'Yes. Our digital marketing services include Google Ads and Meta Ads campaign planning, audience targeting, ad creatives, conversion tracking and performance optimisation.' },
      { question: 'Can you improve my Google Business Profile and local SEO?', answer: 'Yes. We provide Google Business Profile optimisation and local SEO services to help businesses improve their presence in relevant local searches and Google Maps.' },
      { question: 'Do you outsource digital marketing projects?', answer: 'No. Nakshatra Namaha Creations handles its digital marketing and related development services through an in-house team of specialists.' },
      { question: 'Do you provide digital marketing performance reports?', answer: 'Yes. Our digital marketing services include reporting on agreed metrics such as website traffic, enquiries, advertising conversions and campaign performance. Reports help businesses understand results and identify areas for further optimisation.' },
    ],
  },
  'corporate-video-production-company-in-bangalore': {
    heroH1Primary: 'Corporate Video Production Company in',
    heroH1Accent: 'Bangalore',
    heroLead: 'Professional Corporate Videos, Brand Films and Animation Services',
    heroSub: 'Nakshatra Namaha Creations is a reliable Corporate Video Production Company in Bangalore, offering professional corporate video production services for startups, SMEs and enterprises. We create corporate brand films, promotional videos, 2D explainer animations, product advertisements, drone videos and social media content. Our in-house team handles video scripting, planning, shooting, animation, editing and post-production, delivering videos tailored to your brand and business objectives.',
    heroNote: 'In-house creative team · Clear project scope · Free consultation',
    deliverablesHeading: 'Corporate Video Production Services in Bangalore',
    deliverablesSub: 'Nakshatra Namaha Creations is a professional Corporate Video Production Company in Bangalore offering end-to-end video and animation services for businesses. Our Corporate Video Production Services include corporate films, 2D animation, product shoots, drone videography, social media videos and motion graphics.',
    deliverables: [
      { title: 'Corporate Brand Film Production', description: 'Our Corporate Film Production services help businesses present their company story, brand identity, services and achievements through professional videos. We provide Brand Film Production with concept development, scripting, filming and editing to create engaging corporate stories.' },
      { title: '2D Explainer Video Production', description: 'Our 2D Explainer Video Production services turn complex products, services and business ideas into easy-to-understand animated videos. We provide 2D Animation Services including animated storytelling, character visuals, voice-over coordination and motion design.' },
      { title: 'Product Video and Advertisement Shoots', description: 'Our Product Video Production services include professional product demonstrations, promotional videos and advertising shoots. We provide Ad Film Production and Corporate Video Shooting for studio and on-location projects based on brand requirements.' },
      { title: 'Drone Video Production and Aerial Videography', description: 'Our Drone Video Production services provide aerial visuals for corporate facilities, real estate projects, events and promotional films. We offer Aerial Videography Services for suitable projects, subject to location permissions and applicable aviation requirements.' },
      { title: 'Social Media Reels and Short-Form Videos', description: 'Our Social Media Video Production services include Instagram Reels, YouTube Shorts and promotional videos for digital platforms. We provide Instagram Reels Production with scripting, filming, editing and platform-specific video formats.' },
      { title: 'Motion Graphics and Animated Visuals', description: 'Our Motion Graphics Services include animated logos, titles, transitions, infographics and promotional graphics. We create professional motion graphics to support brand films, advertisements, explainer videos and corporate presentations.' },
    ],
    differentiatorsHeading: 'Why Choose Our Corporate Video Production Company in Bangalore?',
    differentiatorsSub: 'As an experienced Corporate Video Production Company in Bangalore, Nakshatra Namaha Creations provides creative video production services with an in-house team, structured processes and clear project deliverables.',
    differentiators: [
      { title: 'Complete Corporate Video Production Services', description: 'Our Corporate Video Production Company in Bangalore manages video projects from concept development to final delivery. We coordinate scripting, production planning, filming, editing and post-production through one team.' },
      { title: 'In-House Video Editing and Animation Team', description: 'Our in-house specialists provide Professional Video Editing, colour grading, visual effects, motion graphics and animation. This coordinated approach helps maintain visual consistency throughout production.' },
      { title: 'Clear Project Scope and Deliverables', description: 'We define the video concept, duration, production requirements, deliverables and revision scope before starting. Clients receive a proposed timeline and quotation based on their requirements.' },
      { title: 'Experienced Creative and Production Specialists', description: 'With 35+ in-house specialists across creative and technical services, Nakshatra Namaha Creations supports video production, animation, editing and design. We focus on consistent communication and coordinated project execution.' },
      { title: 'Professional Video Production for Different Platforms', description: 'Our Video Production Company in Bangalore develops videos for corporate websites, YouTube, Instagram, LinkedIn and advertising campaigns. We prepare suitable video formats based on each platform and intended use.' },
      { title: 'Experience Across Multiple Industries', description: 'As one of the Corporate Film Makers in Bangalore, our team works on corporate films, promotional videos and brand storytelling for businesses across different sectors. Our Business Video Production services support companies in real estate, healthcare, education, ecommerce, manufacturing and other industries.' },
    ],
    portfolioHeading: 'A glimpse of our corporate video work',
    portfolioSub: 'Brand films, product shoots, 2D explainer animations, drone videography and social media videos produced in-house for businesses across industries.',
    processHeading: 'Our Corporate Video Production Process',
    processSub: 'Our Corporate Video Production Company in Bangalore follows a four-step production process to manage creative requirements, filming and post-production.',
    processSteps: [
      { title: 'Discover and Plan', description: 'We understand your brand, target audience, video objectives and content requirements. Our team discusses the concept, video style, production location and expected deliverables before planning.' },
      { title: 'Script and Storyboard', description: 'We develop video concepts, scripts, storyboards and shot plans based on the approved requirements. Clients review the creative direction before production begins.' },
      { title: 'Shoot and Produce', description: 'Our team coordinates filming, product shoots, animation and other production activities. Depending on the project, production may include camera work, lighting, drone footage and motion graphics.' },
      { title: 'Edit and Deliver', description: 'We complete editing, colour grading, sound design and visual effects based on the agreed scope. Final videos are prepared in suitable formats for websites, social media, presentations or advertising campaigns.' },
    ],
    ctaSub: 'Looking for a professional Corporate Video Production Company in Bangalore to create corporate films, product advertisements or brand videos? Nakshatra Namaha Creations provides Corporate Video Production, 2D animation, drone videography, product shoots, motion graphics and video editing for businesses across different industries.',
    ctaPoints: [
      'Free corporate video consultation',
      'In-house creative, editing and animation team',
      'Clear project scope and deliverables',
      'Production for websites, social media and advertising',
      'Experienced across multiple industries',
    ],
    ctaFormTitle: 'Get a Free Corporate Video Production Quote',
    ctaFormSub: 'Share your corporate video, brand film or animation requirements and our in-house team will respond with a proposed production scope, timeline and quotation.',
    faqs: [
      { question: 'Which is the best Corporate Video Production Company in Bangalore?', answer: 'Nakshatra Namaha Creations is a Corporate Video Production Company in Bangalore offering corporate films, brand videos, product shoots, 2D animation, drone videography and motion graphics. Our team provides concept development, production and editing services based on client requirements.' },
      { question: 'How much does corporate video production cost in Bangalore?', answer: 'Corporate Video Production Cost in Bangalore depends on video duration, scripting, filming locations, production requirements, animation and editing complexity. We provide quotations based on the agreed project scope and deliverables.' },
      { question: 'How long does it take to produce a corporate video?', answer: 'Production timelines depend on video length, concept development, filming schedules, animation and post-production requirements. Our team provides an estimated timeline after reviewing the project.' },
      { question: 'Do you provide corporate video shooting and editing services?', answer: 'Yes. Our Corporate Video Production Services in Bangalore include concept planning, scripting, filming, editing, colour grading and sound design. We manage the production stages according to the approved project scope.' },
      { question: 'Do you offer 2D animation and motion graphics?', answer: 'Yes. We provide 2D explainer animations, animated visuals, motion graphics, title animations and video editing. These services are suitable for corporate presentations, product explanations and promotional content.' },
      { question: 'Can you create corporate videos for websites and social media?', answer: 'Yes. Our Corporate Video Makers in Bangalore create videos for company websites, YouTube, Instagram, LinkedIn and digital advertising. We prepare video formats according to platform specifications and content requirements.' },
      { question: 'Do you provide drone videography for corporate projects?', answer: 'Yes. We provide drone and aerial video services for suitable corporate, real estate and promotional projects. Drone filming depends on location suitability, permissions and applicable regulations.' },
      { question: 'Who owns the final corporate video after production?', answer: 'Final video ownership and usage rights are defined in the agreed project terms. Third-party music, stock footage, fonts and other licensed assets remain subject to their respective licences.' },
    ],
  },
}

function buildPage(serviceId, locationId) {
  const service = SERVICES[serviceId]
  const location = LOCATIONS[locationId]
  const slug = service.slugPattern.replace('{location}', locationId)
  const keyword = `Best ${service.name} Company in ${location.name}`
  const content = CONTENT_OVERRIDES[slug] || {}
  return {
    slug,
    keyword,
    service,
    location,
    seo: {
      title: keyword,
      description: `${keyword}. ${service.summary} In house team in ${location.name}, delivering since ${LANDING_COMPANY.foundedYear}. Call ${LANDING_COMPANY.phone} for a free quote.`,
      ...(SEO_OVERRIDES[slug] || {}),
    },
    content,
    faqs: content.faqs || buildFaqs(),
  }
}

/* Build all published landing pages */
export const LANDING_PAGES = PUBLISHED.flatMap((p) =>
  p.locations.map((loc) => buildPage(p.service, loc)),
)

export const LANDING_SLUGS = LANDING_PAGES.map((p) => p.slug)

export function getLandingPage(slug) {
  return LANDING_PAGES.find((p) => p.slug === slug)
}

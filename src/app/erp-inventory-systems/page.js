import Navbar from '@/components/Navbar'
import AnimObserver from '@/components/AnimObserver'
import { SeoKeywords, Footer, WaFloat } from '@/components/Sections'
import ServicePageContent from '@/components/ServicePageContent'
import { SITE } from '@/data/siteData'

export const metadata = {
  title: 'ERP Software Development Company in Bangalore',
  description: 'ERP Software Development Company in Bangalore offering custom ERP, inventory management, GST billing, warehouse and manufacturing solutions. Get a quote.',
  alternates: { canonical: `${SITE.url}/erp-inventory-systems/` },
  keywords: 'erp software development company in bangalore, erp software development, custom erp development, erp development services, erp software development services, custom erp software development, inventory management software, erp inventory management system, warehouse management software, purchase management software, vendor management software, gst billing software, accounting and inventory software, manufacturing erp software, barcode inventory management, erp integration services, erp software for manufacturing, erp software for retail, erp software development cost in bangalore',
  openGraph: {
    title: 'ERP Software Development Company in Bangalore',
    description: 'ERP Software Development Company in Bangalore offering custom ERP, inventory management, GST billing, warehouse and manufacturing solutions. Get a quote.',
    url: `${SITE.url}/erp-inventory-systems/`,
    type: 'website',
    images: [{ url: SITE.teamPhoto, width: 1200, height: 630, alt: 'ERP Software Development Company in Bangalore NNC Digital' }],
  },
}

const schema = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'ERP Software Development Company in Bangalore',
  provider: { '@type': 'Organization', name: SITE.name, url: SITE.url, telephone: SITE.phone },
  areaServed: 'Bangalore, India',
  description: 'ERP Software Development Company in Bangalore offering custom ERP, inventory management, GST billing, warehouse and manufacturing solutions.',
  url: `${SITE.url}/erp-inventory-systems/`,
}

const breadcrumb = {
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
    { '@type': 'ListItem', position: 3, name: 'ERP Software Development Company in Bangalore', item: `${SITE.url}/erp-inventory-systems/` },
  ],
}

const data = {
  badge: 'ERP Software Development Company in Bangalore',
  h1: 'ERP Software Development ',
  h1Accent: ' Company in Bangalore',
  lead: 'Custom ERP & Inventory Management Solutions for Your Business',
  tagline: 'Looking for a reliable ERP Software Development Company in Bangalore? Nakshatra Namaha Creations provides custom ERP development services for retailers, distributors, manufacturers and growing businesses.',
  desc: 'As an experienced ERP Software Development Company in Bangalore, we build ERP systems with inventory management, purchase and sales tracking, GST billing, accounting, warehouse management and manufacturing modules. Our ERP software development services help businesses manage daily operations through a centralised platform, with fixed pricing, complete source code ownership and an experienced in-house team.',
  stat1: '40+',
  stat1Label: 'ERP Deployments',
  trustPoints: [
    'Custom ERP Software Development',
    'Complete Source Code Ownership',
    'Fixed Price',
    'Zero Outsourcing',
  ],
  serviceName: 'ERP software development',
  h2Features: 'ERP Software Development Services for Businesses',
  featuresIntro: 'Nakshatra Namaha Creations is a professional ERP Software Development Company in Bangalore providing custom ERP solutions for retail, distribution and manufacturing businesses. Our ERP Development Services include inventory control, procurement, billing, accounting, warehouse management, reporting and business automation.',
  features: [
    { h3: 'Multi-Warehouse Inventory Management', desc: 'Our Inventory Management Software helps businesses track stock across multiple warehouses, branches and locations. Features include stock transfers, inventory reconciliation, low-stock alerts and real-time stock visibility through a centralised ERP Inventory Management System.' },
    { h3: 'Purchase and Vendor Management', desc: 'Our Purchase Management Software supports purchase orders, goods receipt notes (GRN), supplier records and purchase tracking. We also develop Vendor Management Software with vendor ledgers, invoice matching and ageing reports to simplify procurement operations.' },
    { h3: 'Sales, Invoicing and GST Management', desc: 'Our GST Billing Software includes GST invoices, credit notes, HSN code management and supported e-invoicing and e-way bill integrations. Businesses can manage sales transactions and billing records through a centralised ERP platform, configured for applicable GST requirements.' },
    { h3: 'Accounting and Ledger Management', desc: 'Our Accounting and Inventory Software includes chart of accounts, journal entries, ledgers, balance sheets and profit and loss reports. We also support compatible Tally and Zoho Books data exports to simplify financial reporting.' },
    { h3: 'Manufacturing and Bill of Materials Management', desc: 'Our Manufacturing ERP Software supports bill of materials (BOM), production work orders, material consumption and production tracking. These features help manufacturers manage assembly processes, production planning and inventory usage.' },
    { h3: 'Barcode and SKU Management', desc: 'Our Barcode Inventory Management solutions include barcode generation, label printing and scan-based inventory operations. Warehouse teams can manage goods receipt, stock picking, packing and item identification more efficiently.' },
    { h3: 'Mobile Warehouse Scanner Application', desc: 'We develop Android-based warehouse scanner apps for stock counting, goods receipt, picking and packing. These applications help warehouse teams record inventory activities directly from the warehouse floor.' },
    { h3: 'ERP Reports and Business Analytics', desc: 'Our ERP Software Development Services include stock ageing, fast-moving and slow-moving inventory, margin analysis and vendor-wise reports. Businesses can monitor performance through reporting dashboards and export data to Excel.' },
    { h3: 'Role-Based Access and Permissions', desc: 'Our custom ERP solutions include branch, department and user-level permissions. Administrators can control access to sales, finance, inventory and operational information based on employee responsibilities.' },
  ],
  h2Why: 'Why Choose Our ERP Software Development Company in Bangalore?',
  whyIntro: 'As an experienced ERP Software Development Company in Bangalore, Nakshatra Namaha Creations delivers customised ERP systems with transparent pricing, in-house expertise and business-focused functionality.',
  why: [
    { n: '01', h3: 'ERP Software Built for Your Business', body: 'Our Custom ERP Software Development services focus on your existing business processes rather than generic software templates. We customise inventory workflows, purchase approvals, accounting modules and reports based on operational requirements.' },
    { n: '02', h3: 'GST and E-Invoicing Integration', body: 'Our ERP Software Development Company in Bangalore supports GST billing, e-invoicing, e-way bills and applicable tax reporting features. Integrations with supported GST systems can be configured according to business eligibility, current regulations and API availability.' },
    { n: '03', h3: 'Scalable Multi-Branch ERP Solutions', body: 'Our custom ERP development solutions support multiple warehouses, branches, business locations and GST registrations. We design ERP architecture based on inventory volumes, transaction requirements and future business expansion.' },
    { n: '04', h3: 'Fixed Pricing and Project Scope', body: 'Our ERP Software Development Company in Bangalore provides fixed-price quotations based on agreed ERP modules, features and integrations. Clients receive a defined project scope and proposed development timeline before work begins.' },
    { n: '05', h3: 'Experienced In-House ERP Developers', body: 'With 35+ in-house specialists, our team handles ERP design, development, testing and deployment without outsourcing. We use modern technologies to build secure and maintainable business management systems.' },
    { n: '06', h3: 'Experience Across 40+ ERP Deployments', body: 'Our team has delivered 40+ ERP deployments for retail chains, wholesale distributors, manufacturing businesses, pharmaceutical operations and food and beverage companies. We provide ERP Software for Manufacturing and ERP Software for Retail based on industry-specific requirements.' },
  ],
  techStack: ['Next JS', 'Node JS', 'PostgreSQL', 'MongoDB', 'Redis', 'Razorpay', 'GSTN API', 'AWS'],
  h2Tech: 'ERP Software Development Technology Stack',
  techIntro: 'Our ERP Software Development Company in Bangalore uses modern technologies to build scalable and maintainable ERP and inventory management applications.',
  h2Faq: 'ERP Software Development - Frequently Asked Questions',
  faqs: [
    { q: 'What does an ERP Software Development Company in Bangalore do?', a: 'An ERP Software Development Company in Bangalore builds customised software to manage inventory, purchasing, sales, accounting, manufacturing and business operations. These systems centralise business information and help organisations manage multiple departments through one platform.' },
    { q: 'How much does ERP software development cost in Bangalore?', a: 'ERP Software Development Cost in Bangalore depends on the number of modules, user roles, integrations, inventory requirements and workflow complexity. Nakshatra Namaha Creations provides fixed-price quotations based on the agreed project scope.' },
    { q: 'How long does custom ERP development take?', a: 'Development timelines depend on ERP complexity, the number of modules, integrations and testing requirements. Our team provides an estimated timeline after reviewing your business processes and requirements.' },
    { q: 'Why choose custom ERP instead of Tally, Zoho Books or SAP Business One?', a: 'Custom ERP Development allows businesses to create inventory workflows, purchase processes, manufacturing modules and reports based on their requirements. It can provide greater flexibility for specialised operations, while existing accounting or ERP platforms may remain suitable for standard business needs.' },
    { q: 'Can your ERP software integrate with Tally or Zoho Books?', a: 'Yes. Our ERP Integration Services support compatible Tally and Zoho Books data exchange through available APIs, exports and supported integration methods. Integration depends on the existing software version, available access and data requirements.' },
    { q: 'Is your ERP software GST compliant?', a: 'Our ERP solutions can be configured with GST invoicing, HSN codes, tax calculations and supported e-invoicing features. Compliance depends on correct configuration, applicable regulations and ongoing tax-rule updates. Businesses should validate tax requirements with their accounting or tax professionals.' },
    { q: 'Can your ERP manage multiple warehouses and manufacturing operations?', a: 'Yes. Our Warehouse Management Software supports inventory tracking, stock transfers, barcode operations and warehouse reporting. Manufacturing modules can include BOM, work orders, production tracking and material consumption.' },
    { q: 'Will I own the source code of my custom ERP system?', a: 'Yes. Nakshatra Namaha Creations provides source code ownership for custom-developed ERP components according to the agreed project terms. Third-party software, APIs and cloud services remain subject to their respective provider agreements.' },
  ],
}

export default function ERPInventorySystemsPage() {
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

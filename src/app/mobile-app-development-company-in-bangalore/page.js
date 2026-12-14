import LandingPageTemplate, { landingMetadata } from '@/app/landing/LandingPageTemplate'

const SLUG = 'mobile-app-development-company-in-bangalore'

const baseMetadata = landingMetadata(SLUG)

export const metadata = {
  ...baseMetadata,
  alternates: {
    ...(baseMetadata.alternates || {}),
    canonical: 'https://www.nakshatranamahacreations.com/mobile-app-development-company-in-bangalore',
  },
}

export default function Page() {
  return <LandingPageTemplate slug={SLUG} />
}

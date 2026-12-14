import LandingPageTemplate, { landingMetadata } from '@/app/landing/LandingPageTemplate'

const SLUG = 'digital-marketing-agency-in-bangalore'

const baseMetadata = landingMetadata(SLUG)

export const metadata = {
  ...baseMetadata,
  alternates: {
    ...(baseMetadata.alternates || {}),
    canonical: 'https://www.nakshatranamahacreations.com/digital-marketing-agency-in-bangalore',
  },
}

export default function Page() {
  return <LandingPageTemplate slug={SLUG} />
}

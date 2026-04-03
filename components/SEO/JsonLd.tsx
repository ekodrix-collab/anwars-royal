export interface SiteSettings {
  site_name?: string
  logo_url?: string
  contact_phone?: string
  address?: string
  facebook_url?: string
  instagram_url?: string
  twitter_url?: string
}

interface JsonLdProps {
  settings: Partial<SiteSettings>
}

export function JsonLd({ settings }: JsonLdProps) {
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": settings.site_name || "Anwar's Royal Catering & Events",
    "image": settings.logo_url || "https://anwarsroyal.com/logo.png",
    "@id": "https://anwarsroyal.com",
    "url": "https://anwarsroyal.com",
    "telephone": settings.contact_phone || "+1234567890",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": settings.address || "Main Street",
      "addressLocality": "City",
      "addressRegion": "State",
      "postalCode": "12345",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 0,
      "longitude": 0
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "22:00"
    },
    "sameAs": [
      settings.facebook_url,
      settings.instagram_url,
      settings.twitter_url
    ].filter(Boolean)
  }

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": settings.site_name || "Anwar's Royal Catering & Events",
    "url": "https://anwarsroyal.com",
    "logo": settings.logo_url || "https://anwarsroyal.com/logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": settings.contact_phone,
      "contactType": "customer service"
    }
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify([businessSchema, organizationSchema]) }}
    />
  )
}

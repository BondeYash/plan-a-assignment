import { clinic } from "@/data/clinic";
import { siteUrl } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": `${siteUrl}/#dentist`,
  name: clinic.name,
  description: clinic.description,
  url: siteUrl,
  image: `${siteUrl}/opengraph-image`,
  telephone: clinic.phone.e164,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${clinic.address.street}, ${clinic.address.locality}`,
    addressLocality: clinic.address.city,
    addressRegion: clinic.address.region,
    postalCode: clinic.address.postalCode,
    addressCountry: clinic.address.country,
  },
  geo: { "@type": "GeoCoordinates", ...clinic.geo },
  openingHoursSpecification: clinic.hours.map((session) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: clinic.openDays,
    opens: session.opens,
    closes: session.closes,
  })),
};

/** Structured data that tells search engines this page describes a dental clinic. */
export function DentistJsonLd() {
  return (
    <script
      type="application/ld+json"
      // Escaping "<" stops any text in the data from closing the script tag early.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}

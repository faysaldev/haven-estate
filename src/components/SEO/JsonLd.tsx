import { siteName, siteUrl } from "@/lib/seo";
import type { Property } from "@/src/utils/properties";

// Search engines read this as facts about the business. Only state what the site itself shows.
function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }}
    />
  );
}

export const OrganizationJsonLd = () => (
  <JsonLd
    data={{
      "@type": "RealEstateAgent",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      url: siteUrl,
      logo: { "@type": "ImageObject", url: `${siteUrl}/icons/organization.png`, width: 512, height: 512 },
      image: `${siteUrl}/social/home.png`,
      description: "Houses, apartments, condos and land for sale and rent in Bangladesh.",
      email: "faysalworkspace@gmail.com",
      telephone: "+8801646177169",
      address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
      areaServed: { "@type": "Country", name: "Bangladesh" },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    }}
  />
);

export const WebsiteJsonLd = () => (
  <JsonLd
    data={{
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: siteName,
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en",
    }}
  />
);

const homes: Record<string, string> = { house: "House", apartment: "Apartment", condo: "Apartment" };
const stock = { available: "InStock", reserved: "Reserved", sold: "SoldOut", rented: "SoldOut" };

export const PropertyJsonLd = ({ property }: { property: Property }) => {
  const { title, description, location, price, status, type, area, bedrooms, bathrooms, features } = property;
  const home = homes[type];
  const url = `${siteUrl}/listings/${property._id}`;
  return (
    <JsonLd
      data={{
        "@type": "RealEstateListing",
        "@id": url,
        url,
        name: title,
        description,
        datePosted: property.createdAt,
        image: property.images?.length ? property.images : property.image,
        offers: {
          "@type": "Offer",
          url,
          price,
          priceCurrency: "USD",
          availability: `https://schema.org/${stock[property.availability ?? "available"]}`,
          businessFunction: `http://purl.org/goodrelations/v1#${status === "rent" ? "LeaseOut" : "Sell"}`,
          offeredBy: { "@id": `${siteUrl}/#organization` },
        },
        mainEntity: {
          "@type": home ?? "Place",
          name: title,
          address: { "@type": "PostalAddress", addressLocality: location, addressCountry: "BD" },
          ...(home && {
            floorSize: { "@type": "QuantitativeValue", value: area, unitCode: "FTK" },
            numberOfBedrooms: bedrooms || undefined,
            numberOfBathroomsTotal: bathrooms || undefined,
          }),
          amenityFeature: features?.length
            ? features.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true }))
            : undefined,
        },
      }}
    />
  );
};

export const BreadcrumbJsonLd = ({ items }: { items: { name: string; path: string }[] }) => (
  <JsonLd
    data={{
      "@type": "BreadcrumbList",
      itemListElement: items.map(({ name, path }, index) => ({
        "@type": "ListItem", position: index + 1, name, item: siteUrl + path,
      })),
    }}
  />
);

export const FAQJsonLd = ({ questions }: { questions: { question: string; answer: string }[] }) => (
  <JsonLd
    data={{
      "@type": "FAQPage",
      mainEntity: questions.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    }}
  />
);

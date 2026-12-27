import Script from "next/script";

interface OrganizationJsonLdProps {
  name?: string;
  url?: string;
  logo?: string;
  description?: string;
  email?: string;
  phone?: string;
  address?: {
    streetAddress?: string;
    addressLocality?: string;
    addressRegion?: string;
    postalCode?: string;
    addressCountry?: string;
  };
  sameAs?: string[];
}

export const OrganizationJsonLd = ({
  name = "Haven Estate",
  url = process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app",
  logo = new URL("/icons/organization.png", url).href,
  description = "Premier real estate company offering exceptional properties and investment opportunities in Bangladesh. Professional services with transparency and excellence.",
  email = "faysalworkspace@gmail.com",
  phone = "+8801646177169",
  address = {
    streetAddress: "123 Estate Avenue, Property District",
    addressLocality: "Dhaka",
    addressRegion: "Dhaka Division",
    postalCode: "1000",
    addressCountry: "BD",
  },
  sameAs = [
    "https://www.facebook.com/faysaldev",
    "https://linkedin.com/in/faysaldev",
  ],
}: OrganizationJsonLdProps) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${url}/#organization`,
    name,
    url,
    logo: {
      "@type": "ImageObject",
      url: logo,
      width: 512,
      height: 512,
    },
    description,
    email,
    telephone: phone,
    address: {
      "@type": "PostalAddress",
      ...address,
    },
    sameAs,
    areaServed: {
      "@type": "Country",
      name: "Bangladesh",
    },
    priceRange: "$$-$$$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "10:00",
        closes: "16:00",
      },
    ],
  };

  return (
    <Script
      id="organization-jsonld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      strategy="afterInteractive"
    />
  );
};

interface WebsiteJsonLdProps {
  name?: string;
  url?: string;
  description?: string;
}

export const WebsiteJsonLd = ({
  name = "Haven Estate",
  url = process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app",
  description = "Find your dream property with Haven Estate - Bangladesh's premier real estate platform offering houses, apartments, condos, and land for sale and rent.",
}: WebsiteJsonLdProps) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${url}/#website`,
    name,
    url,
    description,
    publisher: {
      "@id": `${url}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${url}/listings?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
    inLanguage: "en-US",
  };

  return (
    <Script
      id="website-jsonld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      strategy="afterInteractive"
    />
  );
};

interface PropertyJsonLdProps {
  name: string;
  description: string;
  url: string;
  image: string | string[];
  price: number;
  priceCurrency?: string;
  priceValidUntil?: string;
  status: "sale" | "rent";
  propertyType: string;
  address: {
    streetAddress?: string;
    addressLocality: string;
    addressRegion?: string;
    addressCountry?: string;
  };
  numberOfRooms?: number;
  numberOfBedrooms?: number;
  numberOfBathrooms?: number;
  floorSize?: {
    value: number;
    unitCode?: string;
  };
  features?: string[];
}

export const PropertyJsonLd = ({
  name,
  description,
  url,
  image,
  price,
  priceCurrency = "USD",
  priceValidUntil,
  status,
  propertyType,
  address,
  numberOfRooms,
  numberOfBedrooms,
  numberOfBathrooms,
  floorSize,
  features,
}: PropertyJsonLdProps) => {
  const images = Array.isArray(image) ? image : [image];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name,
    description,
    url,
    image: images,
    offers: {
      "@type": "Offer",
      price,
      priceCurrency,
      availability: "https://schema.org/InStock",
      priceValidUntil,
      businessFunction: status === "rent" ? "http://purl.org/goodrelations/v1#LeaseOut" : "http://purl.org/goodrelations/v1#Sell",
    },
    mainEntity: {
      "@type": getSchemaPropertyType(propertyType),
      name,
      description,
      address: {
        "@type": "PostalAddress",
        addressLocality: address.addressLocality,
        addressRegion: address.addressRegion || address.addressLocality,
        addressCountry: address.addressCountry || "BD",
      },
      ...(numberOfRooms && { numberOfRooms }),
      ...(numberOfBedrooms && { numberOfBedrooms }),
      ...(numberOfBathrooms && { numberOfBathroomsTotal: numberOfBathrooms }),
      ...(floorSize && {
        floorSize: {
          "@type": "QuantitativeValue",
          value: floorSize.value,
          unitCode: floorSize.unitCode || "FTK",
        },
      }),
      ...(features && features.length > 0 && { amenityFeature: features.map(f => ({ "@type": "LocationFeatureSpecification", name: f })) }),
    },
  };

  return (
    <Script
      id="property-jsonld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      strategy="afterInteractive"
    />
  );
};

function getSchemaPropertyType(type: string): string {
  const typeMap: Record<string, string> = {
    house: "House",
    apartment: "Apartment",
    condo: "Apartment",
    land: "LandPlot",
    commercial: "CommercialBuilding",
    office: "OfficeBuilding",
  };
  return typeMap[type.toLowerCase()] || "Residence";
}

interface BreadcrumbJsonLdProps {
  items: Array<{
    name: string;
    url: string;
  }>;
}

export const BreadcrumbJsonLd = ({ items }: BreadcrumbJsonLdProps) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <Script
      id="breadcrumb-jsonld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      strategy="afterInteractive"
    />
  );
};

interface FAQJsonLdProps {
  questions: Array<{
    question: string;
    answer: string;
  }>;
}

export const FAQJsonLd = ({ questions }: FAQJsonLdProps) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };

  return (
    <Script
      id="faq-jsonld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      strategy="afterInteractive"
    />
  );
};

interface LocalBusinessJsonLdProps {
  name?: string;
  url?: string;
  image?: string;
  telephone?: string;
  email?: string;
}

export const LocalBusinessJsonLd = ({
  name = "Haven Estate",
  url = process.env.NEXT_PUBLIC_SITE_URL || "https://haven-estate.vercel.app",
  image = new URL("/social/home.png", url).href,
  telephone = "+8801646177169",
  email = "faysalworkspace@gmail.com",
}: LocalBusinessJsonLdProps) => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${url}/#localbusiness`,
    name,
    image,
    telephone,
    email,
    url,
    address: {
      "@type": "PostalAddress",
      streetAddress: "123 Estate Avenue, Property District",
      addressLocality: "Dhaka",
      addressRegion: "Dhaka Division",
      postalCode: "1000",
      addressCountry: "BD",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 23.8103,
      longitude: 90.4125,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "1200",
      bestRating: "5",
      worstRating: "1",
    },
  };

  return (
    <Script
      id="localbusiness-jsonld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      strategy="afterInteractive"
    />
  );
};

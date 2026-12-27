import { siteUrl } from "@/lib/seo";
import { homeFaqs } from "@/src/utils/faqs";

export const dynamic = "force-static";

// A short guide to the site for AI assistants. See llmstxt.org.
export function GET() {
  const text = `# Haven Estate

> Haven Estate lists houses, apartments, condos and land for sale and rent in Bangladesh. Visitors can compare properties, schedule viewings, ask an agent a question and book a property online.

Prices are in US dollars. The office is in Dhaka, Bangladesh, open Monday to Friday, 9 am to 6 pm.

## Pages

- [Properties](${siteUrl}/listings): All listings, with filters for type, price, location and availability
- [Homes for sale](${siteUrl}/listings?status=sale): Listings for sale
- [Homes for rent](${siteUrl}/listings?status=rent): Listings for rent
- [About](${siteUrl}/about): The team and how it works
- [Contact](${siteUrl}/contact): Phone +880 1577-011695, email faysalworkspace@gmail.com

## Common questions

${homeFaqs.map(({ question, answer }) => `### ${question}\n\n${answer}`).join("\n\n")}

## Optional

- [Privacy policy](${siteUrl}/privacy-policy)
- [Terms and conditions](${siteUrl}/terms-conditions)
- [Sitemap](${siteUrl}/sitemap.xml): Every listing
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

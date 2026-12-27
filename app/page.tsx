import Homepage from "@/src/Page/Homepage";
import { FAQJsonLd } from "@/src/components/SEO/JsonLd";

// FAQ data for homepage
const homepageFAQs = [
  {
    question: "What types of properties does Haven Estate offer?",
    answer: "Haven Estate offers a wide range of properties including houses, apartments, condos, and land for both sale and rent across Bangladesh, with a focus on premium locations in Dhaka.",
  },
  {
    question: "How can I schedule a property viewing?",
    answer: "You can schedule a property viewing by clicking the 'Schedule Viewing' button on any property listing page, or by contacting us directly at +880 1646-177169 or faysalworkspace@gmail.com.",
  },
  {
    question: "What areas does Haven Estate cover?",
    answer: "We primarily serve Bangladesh, with a strong presence in Dhaka and its surrounding areas. We also have listings in other major cities across the country.",
  },
  {
    question: "Are Haven Estate services free for buyers?",
    answer: "Yes, our property search and viewing services are completely free for buyers. We only charge commission upon successful property transactions.",
  },
  {
    question: "How do I list my property on Haven Estate?",
    answer: "To list your property, create an account on our platform, navigate to your dashboard, and click 'Add Property'. Our team will verify your listing before it goes live.",
  },
];

export default function Home() {
  return (
    <>
      {/* FAQ JSON-LD for homepage */}
      <FAQJsonLd questions={homepageFAQs} />
      <Homepage />
    </>
  );
}

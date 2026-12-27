import PolicyPage from "@/src/components/Common/PolicyPage";

const sections = [
  {
    title: "Agreement to these terms",
    content:
      "These terms apply when you use the Haven Estate website. If you do not agree with them, please do not use it. A purchase or rental also has its own written agreement. If that agreement says something different, it comes first.",
  },
  {
    title: "Using the website",
    content: "Use the website only for lawful purposes. You must not:",
    list: [
      "Give false information or pretend to be someone else",
      "Book properties or viewings you do not intend to go through with",
      "Try to reach other people’s accounts or information",
      "Disturb, overload or attack the website, or send spam",
      "Copy our listings with automated tools without our permission",
    ],
  },
  {
    title: "Your account",
    content:
      "You must be at least 18 and give correct information. Keep your password to yourself, because you are responsible for what happens in your account. Tell us at once if you think someone else has used it.",
  },
  {
    title: "Property information",
    content:
      "Our team adds and manages all listings. We try to keep prices, sizes, photos and availability correct, but mistakes and changes happen. A listing is not a binding offer. Check the details and the legal documents before you buy or rent.",
  },
  {
    title: "Viewings",
    content:
      "A viewing is scheduled when you send the form with a day and time. You can cancel it in your account. We may have to change the time or cancel if a property is no longer available.",
  },
  {
    title: "Bookings and advance payments",
    content: "You can book an available property online by paying an advance.",
    list: [
      "You choose the amount, up to the price of the property, and pay by card through Stripe.",
      "The property is held for you while you pay, for about 30 minutes, and reserved once the payment is confirmed.",
      "A booking reserves the property. Ownership or a rental only passes to you through a separate signed agreement.",
      "If a payment succeeds but the property is no longer available, contact us so we can put it right.",
    ],
  },
  {
    title: "Cancellations and refunds",
    content:
      "Cancelling a booking does not return your payment automatically. Whether an advance can be returned depends on the property and what was agreed with you, so ask us before you pay. To cancel or ask for a refund, contact us with your booking details. Nothing here limits the rights the law gives you.",
  },
  {
    title: "Installments",
    content:
      "If you buy with a payment plan, your sale agreement sets the amounts, due dates and what happens when a payment is late. The plan in your account is there to help you follow it.",
  },
  {
    title: "Our content",
    content:
      "The text, photos, logo and design of this website belong to Haven Estate or to those who let us use them. You may share links to our pages, but you may not reuse the content without permission.",
  },
  {
    title: "Our responsibility",
    content:
      "We work to keep the website available and correct, but we cannot promise that it will always be free of errors or interruptions. As far as the law allows, we are not responsible for indirect losses from using it.",
  },
  {
    title: "Closing an account",
    content:
      "You can stop using the website at any time and ask us to delete your account. We may suspend an account that breaks these terms. This does not change bookings, payments or agreements that already exist.",
  },
  {
    title: "Changes and governing law",
    content:
      "If we change these terms, we publish the new version here and update the date at the top. The laws of the place where Haven Estate operates apply to these terms.",
  },
];

const TermsConditions = ({ content }: { content: string | null }) => (
  <PolicyPage title="Terms & Conditions" updated="27 December 2026" sections={sections} content={content} />
);
export default TermsConditions;

import PolicyPage from "@/src/components/Common/PolicyPage";

// Describes what the site really does. Update it, and the date, when that changes.
const sections = [
  {
    title: "Who we are",
    content:
      "Haven Estate is a real estate business in Dhaka, Bangladesh. This policy explains what personal information we collect on this website, why we need it, and the choices you have. For any question about your information, email faysalworkspace@gmail.com.",
  },
  {
    title: "Information you give us",
    content: "We collect only what you enter or agree with our office:",
    list: [
      "Account: your name, email, phone number, password and, if you add one, a profile photo. Passwords are stored scrambled, so we cannot read them.",
      "Messages, questions about a property and viewing requests: your name, email, phone number, what you write, and the day and time you choose.",
      "Bookings and purchases: your contact details, the property, the amounts, payment dates and status, and documents or an address if a sale needs them.",
    ],
  },
  {
    title: "Information collected automatically",
    content: "When you sign in, we store your IP address, browser and last active time, so you can see your devices and sign them out. We count how often a property is viewed, but not who viewed it. We do not use advertising or analytics trackers.",
  },
  {
    title: "Cookies and browser storage",
    content: "We keep these to a minimum:",
    list: [
      "One essential cookie keeps you signed in. It is removed when you sign out or your session ends.",
      "Your browser remembers your saved properties, your cookie choice and that you have seen our opening animation. This stays on your device.",
      "Videos come from YouTube, a Google service that may set its own cookies. They load only if you allow it. You can change this under Cookie settings at the bottom of our public pages.",
      "Stripe sets its own cookies on its payment page.",
    ],
  },
  {
    title: "How we use your information",
    content: "We use it to:",
    list: [
      "Run your account and keep it safe",
      "Answer your messages and arrange viewings",
      "Handle bookings, payments, installments and receipts",
      "Send emails about these, such as verification codes and replies",
      "Prevent spam, fraud and misuse",
      "Keep the records the law requires",
    ],
  },
  {
    title: "Who we share it with",
    content: "We do not sell your information. Our team, including the agent for a property, sees what they need to help you. These companies process information for us:",
    list: [
      "Stripe takes card payments. We never see or store your full card number.",
      "Cloudinary stores photos and documents.",
      "Our hosting, database and email providers run the website and deliver our messages.",
    ],
  },
  {
    title: "Where it is kept and for how long",
    content:
      "Our providers may store information outside your country. We keep it for as long as you have an account or we need it to help you, and keep sale and payment records for as long as the law requires.",
  },
  {
    title: "Security",
    content:
      "We encrypt the connection to this website, limit which staff can see your information and limit repeated sign-in attempts. No system is completely secure, so use a password you do not use anywhere else.",
  },
  {
    title: "Your choices",
    content: "You can change your details, choose your notifications and sign out other devices in your account settings. You can also email us to:",
    list: [
      "Get a copy of your information",
      "Correct something that is wrong",
      "Delete your account and information, except records we must keep by law",
      "Object to how we use your information or withdraw your consent",
    ],
  },
  {
    title: "Children",
    content:
      "This website is for people aged 18 and over. If you believe a child has given us personal information, contact us and we will delete it.",
  },
  {
    title: "Changes to this policy",
    content: "If we change this policy, we publish the new version here and update the date at the top.",
  },
];

const PrivacyPolicy = ({ content }: { content: string | null }) => (
  <PolicyPage title="Privacy Policy" updated="27 December 2026" sections={sections} content={content} privacy />
);
export default PrivacyPolicy;

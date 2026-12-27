import PolicyPage from "@/src/components/Common/PolicyPage";

const PrivacyPolicy = ({ content }: { content: string | null }) => {
  const sections = [
    {
      number: "1",
      title: "Introduction",
      content:
        'Haven Estate ("us", "we", or "our") operates the Haven Estate website and mobile application (the "Service"). This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.',
    },
    {
      number: "2",
      title: "Information We Collect",
      content:
        "We collect several different types of information for various purposes to provide and improve our Service to you:",
      list: [
        "Email address and contact information",
        "First name and last name",
        "Phone number",
        "Address, State, Province, ZIP/Postal code",
        "Property search preferences and history",
        "Cookies and Usage Data",
      ],
    },
    {
      number: "3",
      title: "How We Use Your Data",
      content: "Haven Estate uses the collected data for various purposes:",
      list: [
        "To provide and maintain our Service",
        "To notify you about changes to our Service",
        "To provide customer support",
        "To monitor the usage of our Service",
        "To detect, prevent and address technical issues",
        "To provide personalized property recommendations",
      ],
    },
    {
      number: "4",
      title: "Legal Basis for Processing",
      content: "We process your personal information under the following legal bases:",
      list: [
        "Your consent for specific processing activities",
        "To perform our contract with you",
        "For our legitimate business interests",
        "Compliance with applicable law and regulations",
      ],
    },
    {
      number: "5",
      title: "Data Security",
      content:
        "The security of your data is important to us. We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.",
    },
    {
      number: "6",
      title: "Data Sharing & Service Providers",
      content:
        'We may employ third party companies and individuals to facilitate our Service ("Service Providers"), provide the Service on our behalf, perform Service-related services, or assist us in analyzing how our Service is used. These third parties have access to your Personal Data only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.',
    },
    {
      number: "7",
      title: "Links to Other Sites",
      content:
        "Our Service may contain links to other sites that are not operated by us. If you click on a third party link, you will be directed to that third party's site. We strongly advise you to review the Privacy Policy of every site you visit. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third party sites or services.",
    },
    {
      number: "8",
      title: "Children's Privacy",
      content:
        'Our Service does not address anyone under the age of 18 ("Children"). We do not knowingly collect personally identifiable information from anyone under the age of 18. If you are a parent or guardian and you are aware that your Child has provided us with Personal Data, please contact us immediately.',
    },
    {
      number: "9",
      title: "Your Rights",
      content: "You have the following rights regarding your personal data:",
      list: [
        "Right to access your personal data",
        "Right to rectify inaccurate data",
        "Right to request deletion of your data",
        "Right to object to processing",
        "Right to data portability",
        "Right to withdraw consent at any time",
      ],
    },
    {
      number: "10",
      title: "Changes to This Policy",
      content:
        'We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date. You are advised to review this Privacy Policy periodically for any changes.',
    },
  ];

  return <PolicyPage title="Privacy Policy" sections={sections} content={content} privacy />;
};
export default PrivacyPolicy;

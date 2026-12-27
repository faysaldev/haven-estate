import PolicyPage from "@/src/components/Common/PolicyPage";

const TermsConditions = ({ content }: { content: string | null }) => {
  const sections = [
    {
      number: "1",
      title: "Agreement to Terms",
      content:
        "By accessing and using Haven Estate, you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, you may not access the service.",
    },
    {
      number: "2",
      title: "Use of Service",
      content:
        "You agree to use our service only for lawful purposes and in accordance with these Terms.",
      list: [
        "Use the service in any way that violates applicable laws or regulations",
        "Post false, misleading, or fraudulent property listings",
        "Impersonate or attempt to impersonate another user or entity",
        "Engage in any conduct that restricts or inhibits anyone's use of the service",
        "Use automated systems to access the service without permission",
      ],
    },
    {
      number: "3",
      title: "User Accounts",
      content:
        "When you create an account, you must provide accurate and complete information. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized access to your account.",
    },
    {
      number: "4",
      title: "Property Listings",
      content: "If you list a property on our platform:",
      list: [
        "You warrant that you have the right to list the property",
        "All information provided must be accurate and up-to-date",
        "You retain ownership of your content but grant us a license to display it",
        "We reserve the right to remove listings that violate our policies",
        "You are responsible for all transactions between you and potential buyers/renters",
      ],
    },
    {
      number: "5",
      title: "Intellectual Property",
      content:
        "The service and its original content, features, and functionality are owned by Haven Estate and are protected by international copyright, trademark, and other intellectual property laws. You may not copy, modify, distribute, or reverse engineer any part of our service without permission.",
    },
    {
      number: "6",
      title: "Disclaimer of Warranties",
      content:
        'The service is provided "as is" and "as available" without warranties of any kind. We do not warrant that the service will be uninterrupted, secure, or error-free. We do not guarantee the accuracy or reliability of any property listings or information provided by users.',
    },
    {
      number: "7",
      title: "Limitation of Liability",
      content:
        "Haven Estate shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service. We are not responsible for any transactions between users or for the quality, safety, or legality of properties listed.",
    },
    {
      number: "8",
      title: "Termination",
      content:
        "We may terminate or suspend your account and access to the service immediately, without prior notice, for any reason, including if you breach these Terms. Upon termination, your right to use the service will immediately cease.",
    },
    {
      number: "9",
      title: "Changes to Terms",
      content:
        "We reserve the right to modify these Terms at any time. We will notify users of any material changes. Your continued use of the service after changes constitutes acceptance of the new Terms.",
    },
    {
      number: "10",
      title: "Governing Law",
      content:
        "These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which Haven Estate operates, without regard to its conflict of law provisions.",
    },
  ];

  return <PolicyPage title="Terms & Conditions" sections={sections} content={content} />;
};
export default TermsConditions;

import Navbar from "@/src/components/Common/Navbar";
import Footer from "@/src/components/Common/Footer";
import {
  Shield,
  User,
  Database,
  Lock,
  Share2,
  Globe,
  Bell,
  Users,
  RefreshCw,
  Mail,
  Phone,
  MapPin,
  FileText,
} from "lucide-react";
import Link from "next/link";

const PrivacyPolicy = ({ content }: { content: string | null }) => {
  const sections = [
    {
      icon: FileText,
      number: "1",
      title: "Introduction",
      content:
        'Haven Estates ("us", "we", or "our") operates the Haven Estates website and mobile application (the "Service"). This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.',
    },
    {
      icon: Database,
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
      icon: User,
      number: "3",
      title: "How We Use Your Data",
      content: "Haven Estates uses the collected data for various purposes:",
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
      icon: Shield,
      number: "4",
      title: "Legal Basis for Processing",
      content:
        "We process your personal information under the following legal bases:",
      list: [
        "Your consent for specific processing activities",
        "To perform our contract with you",
        "For our legitimate business interests",
        "Compliance with applicable law and regulations",
      ],
    },
    {
      icon: Lock,
      number: "5",
      title: "Data Security",
      content:
        "The security of your data is important to us. We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.",
    },
    {
      icon: Share2,
      number: "6",
      title: "Data Sharing & Service Providers",
      content:
        'We may employ third party companies and individuals to facilitate our Service ("Service Providers"), provide the Service on our behalf, perform Service-related services, or assist us in analyzing how our Service is used. These third parties have access to your Personal Data only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.',
    },
    {
      icon: Globe,
      number: "7",
      title: "Links to Other Sites",
      content:
        "Our Service may contain links to other sites that are not operated by us. If you click on a third party link, you will be directed to that third party's site. We strongly advise you to review the Privacy Policy of every site you visit. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third party sites or services.",
    },
    {
      icon: Users,
      number: "8",
      title: "Children's Privacy",
      content:
        'Our Service does not address anyone under the age of 18 ("Children"). We do not knowingly collect personally identifiable information from anyone under the age of 18. If you are a parent or guardian and you are aware that your Child has provided us with Personal Data, please contact us immediately.',
    },
    {
      icon: Bell,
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
      icon: RefreshCw,
      number: "10",
      title: "Changes to This Policy",
      content:
        'We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date. You are advised to review this Privacy Policy periodically for any changes.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-br from-[#235C47] via-[#1a4a38] to-[#235C47] text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-72 sm:w-96 h-72 sm:h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-80 sm:w-[500px] h-80 sm:h-[500px] bg-white rounded-full translate-x-1/3 translate-y-1/3" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/10 backdrop-blur-sm mb-4 sm:mb-6 border border-white/20">
                <Shield className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-bold mb-4 sm:mb-6 animate-[fadeInUp_0.6s_ease-out]">
                Privacy Policy
              </h1>
              <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto animate-[fadeInUp_0.6s_ease-out_0.1s]">
                Your privacy is important to us. Learn how we collect, use, and protect your information.
              </p>
              <p className="text-white/60 mt-4 text-sm sm:text-base animate-[fadeInUp_0.6s_ease-out_0.2s]">
                Last updated:{" "}
                {new Date().toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
        </section>

        {/* Privacy Content */}
        <section className="py-12 sm:py-16 md:py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="space-y-4 sm:space-y-6 md:space-y-8">
                {content ? (
                  <article className="whitespace-pre-wrap break-words rounded-2xl bg-[#F9F7F6] p-6 leading-relaxed text-[#235C47] sm:p-8">
                    {content}
                  </article>
                ) : sections.map((section, index) => {
                  const Icon = section.icon;
                  return (
                    <div
                      key={index}
                      className="group bg-[#F9F7F6] rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 hover:shadow-lg hover:shadow-[#235C47]/5 transition-all duration-500 animate-[fadeInUp_0.6s_ease-out]"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#235C47]/10 group-hover:bg-[#235C47] flex items-center justify-center transition-colors duration-300">
                            <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#235C47] group-hover:text-white transition-colors duration-300" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#235C47] text-white flex items-center justify-center text-xs sm:text-sm font-bold">
                              {section.number}
                            </span>
                            <h2 className="text-xl sm:text-2xl font-sans font-bold text-[#235C47]">
                              {section.title}
                            </h2>
                          </div>
                          <p className="text-sm sm:text-base text-[#235C47]/80 leading-relaxed mb-4">
                            {section.content}
                          </p>
                          {section.list && (
                            <ul className="space-y-2">
                              {section.list.map((item, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-3 text-sm sm:text-base text-[#235C47]/70"
                                >
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#235C47] mt-2 flex-shrink-0" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Contact Section */}
                <div className="bg-gradient-to-br from-[#235C47] to-[#1a4a38] rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 text-white">
                  <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/20 text-white flex items-center justify-center text-xs sm:text-sm font-bold">
                          11
                        </span>
                        <h2 className="text-xl sm:text-2xl font-sans font-bold">
                          Contact Us
                        </h2>
                      </div>
                      <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-6">
                        If you have any questions about this Privacy Policy or our data practices, please contact us:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                        <div className="flex items-center gap-3 p-3 sm:p-4 bg-white/10 rounded-xl">
                          <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-white/70 flex-shrink-0" />
                          <span className="text-xs sm:text-sm truncate">faysalworkspace@gmail.com</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 sm:p-4 bg-white/10 rounded-xl">
                          <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-white/70 flex-shrink-0" />
                          <span className="text-xs sm:text-sm">+880 1646-177169</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 sm:p-4 bg-white/10 rounded-xl">
                          <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-white/70 flex-shrink-0" />
                          <span className="text-xs sm:text-sm">Dhaka, Bangladesh</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-8 sm:mt-12 text-center">
                <p className="text-sm sm:text-base text-[#235C47]/60 mb-4 sm:mb-6 px-4">
                  By using Haven Estates, you acknowledge that you have read and understood this Privacy Policy.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                  <Link
                    href="/terms-conditions"
                    className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#235C47] to-[#1a4a38] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#235C47]/30 transition-all duration-300 text-sm sm:text-base"
                  >
                    View Terms & Conditions
                  </Link>
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 border-2 border-[#235C47]/20 text-[#235C47] rounded-xl font-semibold hover:bg-[#235C47] hover:text-white hover:border-[#235C47] transition-all duration-300 text-sm sm:text-base"
                  >
                    Back to Home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;

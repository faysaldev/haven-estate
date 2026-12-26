import Navbar from "@/src/components/Common/Navbar";
import Footer from "@/src/components/Common/Footer";
import {
  FileText,
  Shield,
  User,
  Building2,
  Scale,
  AlertCircle,
  Lock,
  RefreshCw,
  Globe,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import Link from "next/link";

const TermsConditions = ({ content }: { content: string | null }) => {
  const sections = [
    {
      icon: Scale,
      number: "1",
      title: "Agreement to Terms",
      content:
        "By accessing and using Haven Estates, you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, you may not access the service.",
    },
    {
      icon: User,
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
      icon: Shield,
      number: "3",
      title: "User Accounts",
      content:
        "When you create an account, you must provide accurate and complete information. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized access to your account.",
    },
    {
      icon: Building2,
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
      icon: Lock,
      number: "5",
      title: "Intellectual Property",
      content:
        "The service and its original content, features, and functionality are owned by Haven Estates and are protected by international copyright, trademark, and other intellectual property laws. You may not copy, modify, distribute, or reverse engineer any part of our service without permission.",
    },
    {
      icon: AlertCircle,
      number: "6",
      title: "Disclaimer of Warranties",
      content:
        'The service is provided "as is" and "as available" without warranties of any kind. We do not warrant that the service will be uninterrupted, secure, or error-free. We do not guarantee the accuracy or reliability of any property listings or information provided by users.',
    },
    {
      icon: Scale,
      number: "7",
      title: "Limitation of Liability",
      content:
        "Haven Estates shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service. We are not responsible for any transactions between users or for the quality, safety, or legality of properties listed.",
    },
    {
      icon: AlertCircle,
      number: "8",
      title: "Termination",
      content:
        "We may terminate or suspend your account and access to the service immediately, without prior notice, for any reason, including if you breach these Terms. Upon termination, your right to use the service will immediately cease.",
    },
    {
      icon: RefreshCw,
      number: "9",
      title: "Changes to Terms",
      content:
        "We reserve the right to modify these Terms at any time. We will notify users of any material changes. Your continued use of the service after changes constitutes acceptance of the new Terms.",
    },
    {
      icon: Globe,
      number: "10",
      title: "Governing Law",
      content:
        "These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which Haven Estates operates, without regard to its conflict of law provisions.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative py-24 bg-gradient-to-br from-[#235C47] via-[#1a4a38] to-[#235C47] text-white overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white rounded-full translate-x-1/3 translate-y-1/3" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm mb-6 border border-white/20">
                <FileText className="w-10 h-10" />
              </div>
              <h1 className="text-5xl sm:text-6xl font-sans font-bold mb-6 animate-[fadeInUp_0.6s_ease-out]">
                Terms & Conditions
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto animate-[fadeInUp_0.6s_ease-out_0.1s]">
                Please read these terms carefully before using our services
              </p>
              <p className="text-white/60 mt-4 animate-[fadeInUp_0.6s_ease-out_0.2s]">
                Last updated: {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </p>
            </div>
          </div>
        </section>

        {/* Terms Content */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="space-y-8">
                {content ? (
                  <article className="whitespace-pre-wrap break-words rounded-2xl bg-[#F9F7F6] p-6 leading-relaxed text-[#235C47] sm:p-8">
                    {content}
                  </article>
                ) : sections.map((section, index) => {
                  const Icon = section.icon;
                  return (
                    <div
                      key={index}
                      className="group bg-[#F9F7F6] rounded-2xl p-8 hover:shadow-lg hover:shadow-[#235C47]/5 transition-all duration-500 animate-[fadeInUp_0.6s_ease-out]"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-start gap-6">
                        <div className="flex-shrink-0">
                          <div className="w-14 h-14 rounded-xl bg-[#235C47]/10 group-hover:bg-[#235C47] flex items-center justify-center transition-colors duration-300">
                            <Icon className="w-6 h-6 text-[#235C47] group-hover:text-white transition-colors duration-300" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="w-8 h-8 rounded-lg bg-[#235C47] text-white flex items-center justify-center text-sm font-bold">
                              {section.number}
                            </span>
                            <h2 className="text-2xl font-sans font-bold text-[#235C47]">
                              {section.title}
                            </h2>
                          </div>
                          <p className="text-[#235C47]/80 leading-relaxed mb-4">
                            {section.content}
                          </p>
                          {section.list && (
                            <ul className="space-y-2">
                              {section.list.map((item, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-3 text-[#235C47]/70"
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
                <div className="bg-gradient-to-br from-[#235C47] to-[#1a4a38] rounded-2xl p-8 text-white">
                  <div className="flex items-start gap-6">
                    <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="w-8 h-8 rounded-lg bg-white/20 text-white flex items-center justify-center text-sm font-bold">
                          11
                        </span>
                        <h2 className="text-2xl font-sans font-bold">
                          Contact Information
                        </h2>
                      </div>
                      <p className="text-white/80 leading-relaxed mb-6">
                        If you have any questions about these Terms, please contact us at:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="flex items-center gap-3 p-4 bg-white/10 rounded-xl">
                          <Mail className="w-5 h-5 text-white/70" />
                          <span className="text-sm">faysalworkspace@gmail.com</span>
                        </div>
                        <div className="flex items-center gap-3 p-4 bg-white/10 rounded-xl">
                          <Phone className="w-5 h-5 text-white/70" />
                          <span className="text-sm">+880 1646-177169</span>
                        </div>
                        <div className="flex items-center gap-3 p-4 bg-white/10 rounded-xl">
                          <MapPin className="w-5 h-5 text-white/70" />
                          <span className="text-sm">Dhaka, Bangladesh</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-12 text-center">
                <p className="text-[#235C47]/60 mb-6">
                  By using Haven Estates, you acknowledge that you have read and understood these terms.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-[#235C47] to-[#1a4a38] text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-[#235C47]/30 transition-all duration-300"
                  >
                    Contact Us
                  </Link>
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-[#235C47]/20 text-[#235C47] rounded-xl font-semibold hover:bg-[#235C47] hover:text-white hover:border-[#235C47] transition-all duration-300"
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

export default TermsConditions;

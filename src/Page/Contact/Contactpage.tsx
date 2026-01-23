"use client";
import Navbar from "@/src/components/Common/Navbar";
import Footer from "@/src/components/Common/Footer";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Label } from "@/src/components/ui/label";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useSendingContactPageInfoMutation } from "@/src/redux/features/Buyer/buyers";
import Link from "next/link";

const Contact = () => {
  const [sendContactInfo, { isLoading }] = useSendingContactPageInfoMutation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const result = await sendContactInfo(formData);

      if ("data" in result) {
        toast.success("Message sent! We'll get back to you soon.");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error sending contact info:", error);
      toast.error("Failed to send message. Please try again.");
    }
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      content: "123 Real Estate Ave, Downtown City, ST 12345",
      action: "Get Directions",
      href: "#",
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "+1 (555) 123-4567",
      action: "Call Now",
      href: "tel:+15551234567",
    },
    {
      icon: Mail,
      title: "Email Us",
      content: "info@havenestates.com",
      action: "Send Email",
      href: "mailto:info@havenestates.com",
    },
    {
      icon: Clock,
      title: "Working Hours",
      content: "Mon - Fri: 9:00 AM - 6:00 PM",
      action: "Schedule Meeting",
      href: "#",
    },
  ];

  const faqs = [
    {
      question: "How do I schedule a property viewing?",
      answer:
        "You can schedule a viewing by clicking the 'Schedule Viewing' button on any property page or by contacting us directly.",
    },
    {
      question: "What documents do I need to buy a property?",
      answer:
        "Typically, you'll need valid ID, proof of income, and bank statements. Our agents will guide you through the specific requirements.",
    },
    {
      question: "Do you offer financing options?",
      answer:
        "Yes, we work with multiple financial institutions to offer competitive financing options. Contact us for more details.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative py-24 bg-gradient-to-br from-[#235C47] via-[#1a4a38] to-[#235C47] text-white overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white rounded-full -translate-x-1/3 translate-y-1/3" />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6 border border-white/20 animate-fade-in-down">
                Contact Us
              </span>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold mb-6 animate-fade-in-up">
                Get in Touch
              </h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
                Have questions? We{`'`}re here to help you find your dream
                property. Reach out and let{`'`}s start the conversation.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 -mt-32 relative z-20">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className="group bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-[#235C47]/10"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-14 h-14 rounded-xl bg-[#235C47]/10 flex items-center justify-center mb-4 group-hover:bg-[#235C47] transition-colors duration-300">
                    <item.icon className="w-6 h-6 text-[#235C47] group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-[#235C47] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[#235C47]/70 mb-4">{item.content}</p>
                  <a
                    href={item.href}
                    className="inline-flex items-center text-[#235C47] font-medium text-sm hover:gap-2 transition-all duration-300 group/link"
                  >
                    {item.action}
                    <ArrowRight className="w-4 h-4 ml-1 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-300" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="py-24 bg-[#F9F7F6]">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              {/* Contact Form */}
              <div className="animate-fade-in-left">
                <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#235C47]/10 flex items-center justify-center">
                      <MessageSquare className="w-6 h-6 text-[#235C47]" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-serif font-bold text-[#235C47]">
                        Send us a Message
                      </h2>
                      <p className="text-sm text-[#235C47]/60">
                        We{`'`}ll respond within 24 hours
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label
                          htmlFor="name"
                          className="text-sm font-semibold text-[#235C47]"
                        >
                          Full Name
                        </Label>
                        <Input
                          id="name"
                          type="text"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          required
                          className="h-12 border-[#235C47]/20 focus:border-[#235C47] focus:ring-[#235C47]/20 rounded-xl"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label
                          htmlFor="email"
                          className="text-sm font-semibold text-[#235C47]"
                        >
                          Email Address
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          required
                          className="h-12 border-[#235C47]/20 focus:border-[#235C47] focus:ring-[#235C47]/20 rounded-xl"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="phone"
                        className="text-sm font-semibold text-[#235C47]"
                      >
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 123-4567"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="h-12 border-[#235C47]/20 focus:border-[#235C47] focus:ring-[#235C47]/20 rounded-xl"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="message"
                        className="text-sm font-semibold text-[#235C47]"
                      >
                        Your Message
                      </Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us about your property requirements..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        required
                        className="min-h-[150px] border-[#235C47]/20 focus:border-[#235C47] focus:ring-[#235C47]/20 rounded-xl resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full h-14 bg-gradient-to-r from-[#235C47] to-[#1a4a38] hover:from-[#1a4a38] hover:to-[#235C47] text-white rounded-xl shadow-lg hover:shadow-[#235C47]/30 transition-all duration-300 group"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
                        </>
                      )}
                    </Button>
                  </form>
                </div>
              </div>

              {/* FAQs */}
              <div className="space-y-8 animate-fade-in-right">
                <div>
                  <span className="inline-block px-4 py-1.5 bg-[#235C47]/10 text-[#235C47] rounded-full text-sm font-medium mb-4">
                    FAQ
                  </span>
                  <h2 className="text-3xl font-serif font-bold text-[#235C47] mb-4">
                    Frequently Asked Questions
                  </h2>
                  <p className="text-[#235C47]/70">
                    Find quick answers to common questions about our services
                  </p>
                </div>

                <div className="space-y-4">
                  {faqs.map((faq, index) => (
                    <div
                      key={index}
                      className="bg-white p-6 rounded-2xl shadow-lg border border-[#235C47]/10 hover:shadow-xl transition-shadow duration-300"
                    >
                      <h3 className="font-semibold text-[#235C47] mb-2 flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#235C47] flex-shrink-0 mt-0.5" />
                        {faq.question}
                      </h3>
                      <p className="text-[#235C47]/70 ml-7">{faq.answer}</p>
                    </div>
                  ))}
                </div>

                {/* Additional CTA */}
                <div className="bg-gradient-to-br from-[#235C47] to-[#1a4a38] p-8 rounded-2xl text-white">
                  <h3 className="text-xl font-serif font-bold mb-2">
                    Can{`'`}t find what you{`'`}re looking for?
                  </h3>
                  <p className="text-white/80 mb-4">
                    Browse our property listings or schedule a consultation with
                    one of our experts.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link
                      href="/listings"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-[#235C47] rounded-xl font-semibold hover:bg-[#F9F7F6] transition-colors"
                    >
                      Browse Properties
                    </Link>
                    <Link
                      href="/about"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 text-white border border-white/20 rounded-xl font-semibold hover:bg-white/20 transition-colors"
                    >
                      About Us
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="h-96 bg-[#235C47]/10 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-[#235C47]/30 mx-auto mb-4" />
              <p className="text-[#235C47]/50 text-lg">
                Interactive map would be displayed here
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;

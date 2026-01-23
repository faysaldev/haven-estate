"use client";
import { Button } from "@/src/components/ui/button";
import { selectCurrentUser } from "@/src/redux/features/auth/authSlice";
import { Home, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, useCallback, useMemo } from "react";
import { useSelector } from "react-redux";
import { usePathname } from "next/navigation";
import { throttle } from "@/src/utils/helpers";

// Move static data outside component to prevent recreation on each render
const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/listings", label: "Properties" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const user = useSelector(selectCurrentUser);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = throttle(() => {
      setIsScrolled(window.scrollY > 20);
    }, 100);

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActiveLink = useCallback((href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }, [pathname]);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-[#235C47]/10"
          : "bg-white/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-11 h-11 bg-gradient-to-br from-[#235C47] to-[#1a4a38] rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-lg group-hover:shadow-[#235C47]/30">
                <Home className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -inset-1 bg-[#235C47]/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-serif font-bold text-[#235C47] tracking-tight">
                Haven
              </span>
              <span className="text-xs font-medium text-[#235C47]/70 -mt-1 tracking-widest uppercase">
                Estates
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
                  isActiveLink(link.href)
                    ? "text-[#235C47]"
                    : "text-[#235C47]/70 hover:text-[#235C47]"
                }`}
              >
                <span className="relative z-10">{link.label}</span>
                {/* Hover Background */}
                <span
                  className={`absolute inset-0 rounded-lg transition-all duration-300 ${
                    isActiveLink(link.href)
                      ? "bg-[#235C47]/10"
                      : "bg-transparent group-hover:bg-[#235C47]/5"
                  }`}
                />
                {/* Active Indicator */}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-[#235C47] rounded-full transition-all duration-300 ${
                    isActiveLink(link.href) ? "w-6" : "w-0 group-hover:w-4"
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <Button
                asChild
                className="group relative px-6 bg-gradient-to-r from-[#235C47] to-[#1a4a38] hover:from-[#1a4a38] hover:to-[#235C47] text-white shadow-lg hover:shadow-[#235C47]/30 transition-all duration-300 overflow-hidden"
              >
                <Link href="/buyer" className="flex items-center gap-2">
                  <span>Dashboard</span>
                  <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
            ) : (
              <>
                <Button
                  variant="ghost"
                  asChild
                  className="px-5 text-[#235C47] hover:text-[#235C47] hover:bg-[#235C47]/10 transition-all duration-300"
                >
                  <Link href="/auth/signin">Sign In</Link>
                </Button>
                <Button
                  asChild
                  className="group relative px-6 bg-gradient-to-r from-[#235C47] to-[#1a4a38] hover:from-[#1a4a38] hover:to-[#235C47] text-white shadow-lg hover:shadow-[#235C47]/30 transition-all duration-300 overflow-hidden btn-shine"
                >
                  <Link href="/auth/signup" className="flex items-center gap-2">
                    <span>Get Started</span>
                    <ChevronRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden relative p-2.5 text-[#235C47] hover:bg-[#235C47]/10 rounded-xl transition-all duration-300"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            <div className="relative w-6 h-6">
              <span
                className={`absolute left-0 block h-0.5 w-6 bg-[#235C47] transform transition-all duration-300 ${
                  isMenuOpen ? "top-3 rotate-45" : "top-1"
                }`}
              />
              <span
                className={`absolute left-0 top-3 block h-0.5 bg-[#235C47] transform transition-all duration-300 ${
                  isMenuOpen ? "w-0 opacity-0" : "w-6 opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-6 bg-[#235C47] transform transition-all duration-300 ${
                  isMenuOpen ? "top-3 -rotate-45" : "top-5"
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-6 space-y-2 border-t border-[#235C47]/10">
            {NAV_LINKS.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActiveLink(link.href)
                    ? "bg-[#235C47]/10 text-[#235C47]"
                    : "text-[#235C47]/70 hover:bg-[#235C47]/5 hover:text-[#235C47]"
                }`}
                onClick={closeMenu}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="font-medium">{link.label}</span>
                <ChevronRight
                  className={`w-4 h-4 transition-transform duration-300 ${
                    isActiveLink(link.href) ? "translate-x-1" : ""
                  }`}
                />
              </Link>
            ))}

            <div className="pt-4 mt-4 border-t border-[#235C47]/10 space-y-3">
              {user ? (
                <Button
                  asChild
                  className="w-full bg-gradient-to-r from-[#235C47] to-[#1a4a38] text-white shadow-lg"
                >
                  <Link href="/buyer" onClick={closeMenu}>
                    Go to Dashboard
                  </Link>
                </Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    asChild
                    className="w-full border-[#235C47]/30 text-[#235C47] hover:bg-[#235C47]/10"
                  >
                    <Link href="/auth/signin" onClick={closeMenu}>
                      Sign In
                    </Link>
                  </Button>
                  <Button
                    asChild
                    className="w-full bg-gradient-to-r from-[#235C47] to-[#1a4a38] text-white shadow-lg"
                  >
                    <Link href="/auth/signup" onClick={closeMenu}>
                      Get Started
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

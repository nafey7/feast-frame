"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Utensils } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const landingLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#testimonials", label: "Testimonials" },
];

const partnerLinks = [
  { href: "#benefits", label: "Benefits" },
  { href: "#how-to-join", label: "How to Join" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const pathname = usePathname();
  const isLandingPage = pathname === "/";
  const isPartnerPage = pathname === "/partner";

  // On the partner page we show its own section anchors; everywhere else the
  // landing anchors, prefixed with "/" so they navigate home first.
  const navLinks = isPartnerPage ? partnerLinks : landingLinks;
  const hrefFor = (hash: string) =>
    isLandingPage || isPartnerPage ? hash : `/${hash}`;

  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Utensils className="h-8 w-8 text-orange-500" />
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              FeastFrame
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={hrefFor(link.href)}
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            {(isLandingPage || isPartnerPage) && (
              <>
                {!isPartnerPage && (
                  <Link
                    href="/partner"
                    className="hidden sm:inline-flex px-4 py-2 text-sm font-medium text-foreground hover:text-orange-500 transition-colors mr-2"
                  >
                    Partner with us
                  </Link>
                )}
                <Link
                  href={isPartnerPage ? "/signup" : "/restaurants"}
                  className="hidden sm:inline-flex px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg hover:from-orange-600 hover:to-pink-600 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  {isPartnerPage ? "List Your Restaurant" : "Get Started"}
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

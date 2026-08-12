"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ChefHat } from "lucide-react";

const promises = [
  "Free to list, no commission on covers",
  "Unlimited dish photos on every item",
  "Edit your menu any time, publishes instantly",
];

export function PartnerCTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-pink-500 opacity-5" />
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl" />

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="bg-gradient-to-r from-orange-500 to-pink-500 rounded-3xl p-1 shadow-2xl animate-slide-up">
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-12 md:p-16">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 dark:bg-orange-900/20">
                <ChefHat className="w-8 h-8 text-orange-600 dark:text-orange-400" />
              </div>

              <h2 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight">
                Ready to Serve
                <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
                  {" "}Your First Look?
                </span>
              </h2>

              <p className="text-xl text-foreground/70">
                Set up your listing today and let your dishes do the selling.
              </p>

              {/* Promises */}
              <div className="space-y-3 text-left max-w-md mx-auto">
                {promises.map((promise) => (
                  <div key={promise} className="flex items-center space-x-3">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-4 h-4 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-foreground/80">{promise}</span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
                <Link
                  href="/signup"
                  className="group inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-gradient-to-r from-orange-500 to-pink-500 rounded-xl hover:from-orange-600 hover:to-pink-600 transition-all duration-200 shadow-lg hover:shadow-2xl hover:scale-105"
                >
                  Create Owner Account
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/restaurants"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-foreground bg-gray-100 dark:bg-gray-800 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-200"
                >
                  See Live Listings
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { Camera, Users, LayoutDashboard, BadgeCheck, Wallet, BarChart3 } from "lucide-react";

const benefits = [
  {
    icon: Camera,
    title: "Show Every Plate",
    description:
      "Upload multiple photos per dish so diners know exactly what lands on their table.",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: Users,
    title: "Reach Nearby Diners",
    description:
      "Your restaurant surfaces in local searches the moment someone is deciding where to eat.",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: LayoutDashboard,
    title: "Own Your Menu",
    description:
      "Add, edit, and remove dishes any time from your owner dashboard. Changes go live instantly.",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: BadgeCheck,
    title: "Verified Listing",
    description:
      "A verified badge tells diners the photos are real and the menu is maintained by you.",
    color: "from-green-500 to-green-600",
  },
  {
    icon: Wallet,
    title: "No Commission",
    description:
      "We are a discovery platform, not a delivery middleman. Guests come to you directly.",
    color: "from-yellow-500 to-yellow-600",
  },
  {
    icon: BarChart3,
    title: "See What Works",
    description:
      "Track which dishes get the most views and put your best sellers front and centre.",
    color: "from-pink-500 to-pink-600",
  },
];

export function PartnerBenefits() {
  return (
    <section
      id="benefits"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900/50"
    >
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16 animate-slide-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
            Why Restaurants{" "}
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              Join Us
            </span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            People eat with their eyes first. FeastFrame gives your kitchen the visual shelf
            space a text-only menu never could.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div
                className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${benefit.color} mb-6 shadow-lg`}
              >
                <benefit.icon className="h-7 w-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-foreground mb-3">{benefit.title}</h3>
              <p className="text-foreground/70 leading-relaxed">{benefit.description}</p>

              {/* Hover Effect */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

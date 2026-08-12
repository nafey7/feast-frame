"use client";

import React from "react";
import { UserPlus, Store, ImagePlus, Rocket } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Create an Account",
    description: "Sign up as an owner in under a minute. Email and password, nothing else.",
    step: "01",
  },
  {
    icon: Store,
    title: "Add Your Restaurant",
    description: "Tell us your name, cuisine, and location so diners nearby can find you.",
    step: "02",
  },
  {
    icon: ImagePlus,
    title: "Upload Your Dishes",
    description: "Add each dish with a price and as many photos as you like. No limits.",
    step: "03",
  },
  {
    icon: Rocket,
    title: "Go Live",
    description: "Your listing publishes instantly and starts appearing in diner searches.",
    step: "04",
  },
];

export function PartnerSteps() {
  return (
    <section id="how-to-join" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16 animate-slide-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
            Live in{" "}
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              Four Steps
            </span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
            No sales calls, no contracts, no waiting on approval. You control the listing from
            the first click.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-pink-500 -translate-y-1/2 opacity-20" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative group animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center relative z-10">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 flex items-center justify-center text-xs font-bold text-white shadow-lg">
                    {step.step}
                  </div>

                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500/10 to-pink-500/10 mb-6 mt-2">
                    <step.icon className="h-8 w-8 text-orange-500" />
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

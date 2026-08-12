"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What does it cost to list my restaurant?",
    answer:
      "Nothing to get started. Creating an owner account, adding your restaurant, and publishing your menu with photos is free. We never take a commission on your covers or orders.",
  },
  {
    question: "Do I need professional food photography?",
    answer:
      "No. A clean, well-lit phone photo of the actual plate beats a stock image every time — diners are looking for what they will really be served. Shoot in daylight, keep the plate in frame, and you are set.",
  },
  {
    question: "Who controls the menu after it goes live?",
    answer:
      "You do. Your owner dashboard lets you add dishes, update prices, swap photos, and hide seasonal items whenever you want. Every change publishes immediately.",
  },
  {
    question: "Is FeastFrame a delivery service?",
    answer:
      "No. We are a visual discovery platform. Diners browse your dishes and then come to you directly, so you keep the full margin and the relationship with your guest.",
  },
  {
    question: "How long does approval take?",
    answer:
      "There is no approval queue. Sign up, add your restaurant, upload your first dish, and your listing is live the moment you save it.",
  },
];

export function PartnerFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto max-w-3xl">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16 animate-slide-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
            Common{" "}
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-xl text-foreground/70">
            Everything owners ask us before they sign up.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden animate-slide-up"
                style={{ animationDelay: `${index * 75}ms` }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <span className="text-lg font-semibold text-foreground">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-orange-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 -mt-1">
                    <p className="text-foreground/70 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

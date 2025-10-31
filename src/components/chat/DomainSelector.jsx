import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

const domains = [
  {
    id: "banking",
    name: "Banking",
    description: "Account & financial services",
    gradient: "from-blue-500 to-cyan-500",
    emoji: "🏦"
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    description: "Shopping & orders",
    gradient: "from-purple-500 to-pink-500",
    emoji: "🛒"
  },
  {
    id: "technical_support",
    name: "Technical Support",
    description: "Tech help & troubleshooting",
    gradient: "from-orange-500 to-red-500",
    emoji: "⚙"
  },
  {
    id: "general",
    name: "General",
    description: "General inquiries",
    gradient: "from-green-500 to-emerald-500",
    emoji: "💬"
  }
];

export default function DomainSelector({ onSelectDomain, selectedDomain }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold text-white mb-4">
          Choose Your Support Domain
        </h2>
        <p className="text-xl text-white/60">
          Select the area where you need assistance
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {domains.map((domain, index) => (
          <motion.div
            key={domain.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card
              onClick={() => onSelectDomain(domain.id)}
              className={`cursor-pointer p-8 bg-white/5 backdrop-blur-sm border-2 transition-all duration-300 hover:scale-105 hover:shadow-2xl group ${
                selectedDomain === domain.id
                  ? "border-purple-500 bg-white/10"
                  : "border-white/10 hover:border-white/30"
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={w-16 h-16 rounded-xl bg-gradient-to-br ${domain.gradient} flex items-center justify-center flex-shrink-0 transform group-hover:scale-110 transition-transform duration-300 shadow-lg}>
                  <span className="text-3xl">{domain.emoji}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">{domain.name}</h3>
                  <p className="text-white/60 leading-relaxed">{domain.description}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

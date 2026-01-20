"use client";

import Image from "next/image";

export default function Benefits() {
  const benefits = [
    {
      number: "01",
      title: "Faster Response Times",
      description: "Automated routing and prioritization ensure urgent tickets get immediate attention. Smart assignment distributes workload evenly across your team.",
      stats: "50% faster",
      statsLabel: "average response time"
    },
    {
      number: "02",
      title: "Improved Customer Satisfaction",
      description: "Personalized support with complete customer context. Track satisfaction scores and identify areas for improvement with built-in feedback tools.",
      stats: "4.8/5",
      statsLabel: "average CSAT score"
    },
    {
      number: "03",
      title: "Reduced Operational Costs",
      description: "Automate repetitive tasks and streamline workflows. Do more with less while maintaining quality service standards.",
      stats: "35%",
      statsLabel: "cost reduction"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-gray-50/50 to-white relative overflow-hidden">
      <div className="absolute inset-0 mesh-bg opacity-20"></div>
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Why Teams Choose{" "}
            <span className="text-gradient">SupportDesk</span>
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Transform your support operations and see measurable improvements 
            in efficiency, customer satisfaction, and team productivity.
          </p>
        </div>

        {/* Benefits */}
        <div className="max-w-5xl mx-auto space-y-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="flex flex-col md:flex-row items-start gap-8 bg-white/80 backdrop-blur-sm p-8 md:p-10 rounded-2xl border border-gray-100/50 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              {/* Number Badge */}
              <div className="flex-shrink-0">
                <span className="text-6xl font-bold text-gradient opacity-50">
                  {benefit.number}
                </span>
              </div>

              {/* Content */}
              <div className="flex-grow">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {benefit.description}
                </p>
              </div>

              {/* Stats */}
              <div className="flex-shrink-0 text-center md:text-right">
                <div className="text-4xl font-bold text-gradient">
                  {benefit.stats}
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  {benefit.statsLabel}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}





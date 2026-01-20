"use client";

import Link from "next/link";
import Image from "next/image";

export default function Features() {
  const features = [
    {
      image: "/frames/created.png",
      title: "Ticket Management",
      headline: "Complete Ticket Lifecycle Management",
      description: "Create, assign, prioritize, and resolve customer tickets from a centralized dashboard. Maintain full visibility into ticket status, ownership, history, and activity logs—ensuring nothing falls through the cracks.",
      benefits: [
        "Unified view of all support requests",
        "Custom ticket fields and categories",
        "Complete audit trail and history"
      ]
    },
    {
      image: "/category.png",
      title: "Smart Categorization",
      headline: "Organize Tickets Efficiently",
      description: "Automatically categorize and route tickets based on intelligent rules and patterns. Keep your support queue organized and ensure every request reaches the right team member at the right time.",
      benefits: [
        "Automatic ticket categorization",
        "Custom category workflows",
        "Smart routing algorithms"
      ]
    },
    {
      image: "/department.png",
      title: "Department Management",
      headline: "Route Tickets to the Right People",
      description: "Organize support teams by department, skill set, or function. Automate ticket routing based on rules, categories, or priorities to ensure requests reach the best person to resolve them.",
      benefits: [
        "Department-based ticket routing",
        "Agent workload distribution",
        "Team collaboration tools"
      ]
    },
    {
      image: "/assigned to.png",
      title: "Smart Assignment",
      headline: "Optimize Team Workload",
      description: "Intelligently assign tickets to team members based on expertise, availability, and workload. Ensure balanced distribution and faster resolution times with automated assignment rules.",
      benefits: [
        "Automated ticket assignment",
        "Load balancing across team",
        "Skill-based routing"
      ]
    },
    {
      image: "/proprity.png",
      title: "Priority Management",
      headline: "Focus on What Matters Most",
      description: "Set clear priorities for every ticket and ensure critical issues get immediate attention. Visual indicators and automated escalations help your team stay focused on high-impact work.",
      benefits: [
        "Multi-level priority system",
        "Visual priority indicators",
        "Automatic escalation rules"
      ]
    },
    {
      image: "/cutomer name.png",
      title: "Customer Management",
      headline: "Complete Customer Context at Your Fingertips",
      description: "Maintain comprehensive customer profiles with complete ticket history, communication records, and contact details. Deliver personalized support with full context every time.",
      benefits: [
        "360-degree customer view",
        "Ticket history and interaction logs",
        "Quick access to customer details"
      ]
    },
    {
      image: "/ticket type.png",
      title: "Flexible Ticket Types",
      headline: "Customize for Every Scenario",
      description: "Define custom ticket types tailored to your business needs. From bug reports to feature requests, sales inquiries to technical support—structure your workflow your way.",
      benefits: [
        "Unlimited custom ticket types",
        "Type-specific workflows",
        "Custom fields per type"
      ]
    },
    {
      image: "/dashboard.webp",
      title: "Dashboards & Analytics",
      headline: "Measure Performance. Drive Improvement.",
      description: "Monitor support operations with real-time dashboards and detailed reports. Track ticket trends, SLA compliance, agent performance, and resolution times to identify opportunities for optimization.",
      benefits: [
        "Real-time performance metrics",
        "Customizable reports and charts",
        "SLA compliance tracking"
      ]
    },
    {
      image: "/ticket created.png",
      title: "Streamlined Ticket Creation",
      headline: "Create Tickets in Seconds",
      description: "Intuitive ticket creation interface that captures all the essential information without complexity. Support multiple creation channels including email, web forms, and API integrations.",
      benefits: [
        "Multi-channel ticket creation",
        "Email-to-ticket automation",
        "API integration support"
      ]
    },
    {
      image: "/SUPPORTDESkk .webp",
      title: "Complete Support Desk Solution",
      headline: "Everything You Need, All in One Place",
      description: "A comprehensive support desk platform that brings together all your customer service tools. From ticket management to analytics, knowledge base to team collaboration—it's all here.",
      benefits: [
        "Unified support platform",
        "Integrated tools and workflows",
        "Scalable for growing teams"
      ]
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-page">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 mesh-bg opacity-30"></div>
        <div className="absolute inset-0 animated-grid opacity-40"></div>
        
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 leading-tight">
           
              <span className="text-gradient font-medium">Modern Support Teams</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Everything you need to manage, track, and optimize customer support—built into one platform.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className=" relative">
        <div className="container-custom">
          <div className="max-w-7xl mx-auto space-y-20">
            {features.map((feature, index) => (
              <div 
                key={index}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-10 lg:gap-16 items-center`}
              >
                {/* Feature Image & Content */}
                <div className="lg:w-1/2">
                  <div className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-xl border border-gray-100/50 hover-gradient-shadow transition-all duration-300 group">
                    {/* Image */}
                    <div className="relative w-full h-64 mb-6 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                      <Image
                        src={feature.image}
                        alt={feature.title}
                        fill
                        className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    
                    {/* Title with gradient */}
                    <h3 className="text-sm font-medium uppercase tracking-wider mb-3">
                      <span className="text-gradient">{feature.title}</span>
                    </h3>
                    
                    {/* Headline */}
                    <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-gray-900 leading-tight">
                      {feature.headline}
                    </h2>
                    
                    {/* Description */}
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Feature Benefits */}
                <div className="lg:w-1/2">
                  <div className="space-y-4">
                    <h4 className="text-xl font-semibold mb-6">
                      <span className="text-gradient">Key Benefits</span>
                    </h4>
                    {feature.benefits.map((benefit, idx) => (
                      <div 
                        key={idx} 
                        className="flex items-start gap-4 bg-white/70 backdrop-blur-sm p-5 rounded-xl border border-gray-100/50 shadow-sm hover:shadow-md transition-all duration-300 hover:translate-x-1"
                      >
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mt-0.5">
                          <span className="text-white text-sm font-bold">✓</span>
                        </div>
                        <p className="text-gray-700 leading-relaxed">{benefit}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center relative">
            {/* Glossy Card with Gradient Border */}
            <div className="relative rounded-3xl p-12 md:p-16 bg-white shadow-2xl border border-gray-200 overflow-hidden group hover:shadow-3xl transition-all duration-300">
              {/* Outer Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-full opacity-5 group-hover:opacity-10 transition-opacity duration-300"></div>
              
              {/* Content */}
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-light mb-6">
                  <span className="text-gradient">Ready to Transform Your Support Operations?</span>
                </h2>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  See how these powerful features work together to deliver exceptional customer support.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                  <Link 
                    href="/contact" 
                    className="btn-primary text-lg px-8 py-4"
                  >
                    Request Demo
                  </Link>
                  <Link 
                    href="/pricing" 
                    className="bg-white text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-50 transition-all border-2 border-gray-200"
                  >
                    View Pricing
                  </Link>
                </div>
                <div className="flex flex-col md:flex-row gap-6 justify-center items-center text-gray-600">
                  <div className="flex items-center gap-2">
                    <span className="text-green-500 text-2xl">✓</span>
                    <span>Full feature access</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-500 text-2xl">✓</span>
                    <span>No credit card required</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

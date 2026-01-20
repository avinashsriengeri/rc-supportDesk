"use client";

import Link from "next/link";

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center relative">
          {/* Glossy Card */}
          <div className="relative rounded-3xl p-12 md:p-16 bg-white shadow-2xl border border-gray-200 overflow-hidden group hover:shadow-3xl transition-all duration-300">
            {/* Background Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-full opacity-5 group-hover:opacity-10 transition-opacity duration-300"></div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-[#E23DAD]/20 to-transparent rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-br from-[#0652c5]/20 to-transparent rounded-full blur-3xl"></div>

            {/* Content */}
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-number mb-6">
                <span className="text-gradient">Ready to Transform Your Customer Support?</span>
              </h2>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
                Join hundreds of businesses delivering exceptional support experiences. 
                Get started today with a free demo.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                <Link 
                  href="/contact" 
                  className="btn-primary text-lg px-10 py-4"
                >
                  Request Demo
                </Link>
                <Link 
                  href="/pricing" 
                  className="bg-white text-gray-900 px-10 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-all border-2 border-gray-200"
                >
                  View Pricing
                </Link>
              </div>

              {/* Trust Points */}
              <div className="flex flex-col md:flex-row gap-6 justify-center items-center text-gray-600">
                <div className="flex items-center gap-2">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Full feature access</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Dedicated onboarding</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}





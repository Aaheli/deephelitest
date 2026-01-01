import React from 'react';
import { features } from '../data/mock';
import { Shield, Send, Bot, Users, BarChart3, Globe } from 'lucide-react';

const iconMap = {
  Shield,
  Send,
  Bot,
  Users,
  BarChart3,
  Globe
};

export const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-4">
            Why Choose WAOS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Everything You Need to
            <span className="block text-emerald-600">Supercharge Communication</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Get all the tools and features you need to connect with customers on WhatsApp at scale, plus a free website for your business.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon];
            return (
              <div
                key={feature.id}
                className="group relative p-8 rounded-3xl bg-gray-50 hover:bg-gradient-to-br hover:from-emerald-50 hover:to-teal-50 border border-gray-100 hover:border-emerald-200 transition-all duration-500 hover:shadow-xl hover:shadow-emerald-100/50"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:shadow-emerald-500/30 transition-shadow duration-300 group-hover:scale-110 transform">
                  {IconComponent && <IconComponent className="w-7 h-7 text-white" />}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-700 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Accent */}
                <div className="absolute bottom-0 left-8 right-8 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            );
          })}
        </div>

        {/* Free Website Highlight */}
        <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                No Website? No Problem!
              </h3>
              <p className="text-emerald-100 text-lg">
                Get a FREE professional website for your business with any WAOS plan. We've got you covered.
              </p>
            </div>
            <Globe className="w-24 h-24 text-white/20" />
          </div>
        </div>
      </div>
    </section>
  );
};
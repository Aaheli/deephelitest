import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, CheckCircle2, MessageCircle, Shield, Smartphone, Play } from 'lucide-react';
import { companyInfo } from '../data/mock';

export const HeroSection = () => {
  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const integrations = [
    { name: 'Facebook', icon: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg' },
    { name: 'Instagram', icon: 'https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg' },
    { name: 'WhatsApp', icon: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg' },
    { name: 'LinkedIn', icon: 'https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png' },
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 overflow-hidden pt-24 pb-12">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNCAxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iLjAyIi8+PC9nPjwvc3ZnPg==')] opacity-50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Image & Mockups */}
          <div className="relative order-2 lg:order-1">
            {/* Main Image Container */}
            <div className="relative">
              {/* Background Gradient Circle */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-teal-500/20 rounded-full blur-3xl scale-110" />
              
              {/* Professional Woman Image */}
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/flagged/photo-1570607008863-da87b9deefa7?w=600&h=700&fit=crop&crop=faces"
                  alt="Professional businesswoman using WhatsApp Business"
                  className="w-full max-w-md mx-auto rounded-3xl shadow-2xl object-cover"
                  style={{ height: '500px' }}
                />
                
                {/* Floating Badge - Meta Verified */}
                <div className="absolute -left-4 top-8 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium">Meta Verified</p>
                      <p className="text-sm font-bold text-gray-900">Official API</p>
                    </div>
                  </div>
                </div>

                {/* Floating Badge - Free Mobile App */}
                <div className="absolute -right-4 top-1/3 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 animate-float" style={{ animationDelay: '0.5s' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                      <Smartphone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium">FREE</p>
                      <p className="text-sm font-bold text-gray-900">Mobile App</p>
                    </div>
                  </div>
                </div>

                {/* Floating WhatsApp Chat Preview */}
                <div className="absolute -right-8 bottom-12 bg-white rounded-2xl p-4 shadow-xl border border-gray-100 max-w-[200px] animate-float" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                      <MessageCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm font-semibold text-gray-900">WhatsApp</span>
                  </div>
                  <div className="bg-emerald-50 rounded-lg p-2 text-xs text-gray-700">
                    "Hi! Thanks for your inquiry. How can we help?"
                  </div>
                </div>

                {/* Social Integration Icons */}
                <div className="absolute -left-8 bottom-20 bg-white rounded-2xl p-3 shadow-xl border border-gray-100">
                  <div className="flex gap-2">
                    {integrations.map((item, index) => (
                      <div
                        key={index}
                        className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors cursor-pointer"
                      >
                        <img src={item.icon} alt={item.name} className="w-5 h-5" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="order-1 lg:order-2 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-emerald-100 border border-emerald-200 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-emerald-700 text-sm font-semibold">Official Meta Business Partner</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              <span className="text-emerald-600">WhatsApp</span> Official API
              <span className="block mt-2">with CRM & Lead</span>
              <span className="block mt-2">Management</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Transform your customer communication with Meta's official WhatsApp Business API. Get started today and receive a <span className="text-emerald-600 font-semibold">FREE professional website</span> for your business.
            </p>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8">
              {['Official Meta API', 'Free Website', 'CRM Included', '24/7 Support'].map((item) => (
                <div key={item} className="flex items-center gap-2 text-gray-700">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mb-10">
              <Button
                onClick={(e) => scrollToSection(e, '#contact')}
                size="lg"
                className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-lg px-8 py-6 shadow-xl hover:shadow-emerald-500/30 transition-all duration-300 group rounded-xl"
              >
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                onClick={(e) => scrollToSection(e, '#features')}
                variant="outline"
                size="lg"
                className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-emerald-500 hover:text-emerald-600 text-lg px-8 py-6 transition-all duration-300 rounded-xl group"
              >
                <Play className="mr-2 w-5 h-5 group-hover:text-emerald-500" />
                Watch Demo
              </Button>
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-8">
              {[
                { value: '10M+', label: 'Messages Sent' },
                { value: '5,000+', label: 'Happy Clients' },
                { value: '99.9%', label: 'Uptime' }
              ].map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-emerald-600">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Integration Logos */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <p className="text-center text-gray-500 text-sm mb-8">Trusted integrations with leading platforms</p>
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12 opacity-70">
            {['Facebook', 'Instagram', 'WhatsApp', 'LinkedIn', 'Shopify'].map((name, index) => (
              <div key={index} className="flex items-center gap-2 text-gray-400 hover:text-gray-600 transition-colors">
                <span className="text-lg font-semibold">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-emerald-200/30 rounded-full blur-2xl" />
      <div className="absolute bottom-20 left-10 w-40 h-40 bg-teal-200/30 rounded-full blur-2xl" />
    </section>
  );
};
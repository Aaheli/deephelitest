import React, { useState } from 'react';
import { Megaphone, TrendingUp, HeadphonesIcon, Cog, ArrowRight } from 'lucide-react';

const useCases = [
  {
    id: 'marketing',
    tab: 'WAOS for Marketing',
    subtitle: 'Acquire and qualify leads',
    icon: Megaphone,
    title: 'Acquire Leads and Qualify Them Easily',
    description: 'Transform your marketing campaigns with WhatsApp Business API. Capture leads from Meta Ads, social media, and your website directly into WhatsApp. Send targeted broadcast campaigns to thousands of customers instantly, with personalized messages that feel authentic. Our smart chatbots engage prospects 24/7, qualifying leads automatically before passing them to your sales team.',
    highlights: [
      'Multi-channel lead capture (Meta Ads, TikTok, Website)',
      'Broadcast campaigns to thousands instantly',
      'AI-powered lead qualification',
      'Personalized automated follow-ups'
    ]
  },
  {
    id: 'sales',
    tab: 'WAOS for Sales',
    subtitle: 'Boost Sales & Conversions',
    icon: TrendingUp,
    title: 'Create a Custom Sales Pipeline, Increase Conversions',
    description: 'Empower your sales team with a WhatsApp-powered CRM that tracks every lead from first contact to closed deal. Create custom sales pipelines, assign leads automatically, and never miss a follow-up with smart reminders. Our AI assistant pre-qualifies leads so your reps focus on the hottest prospects. Monitor all conversations in real-time and close deals faster.',
    highlights: [
      'Custom sales pipelines & lead tracking',
      'Smart lead assignment & round-robin',
      'Follow-up reminders & notifications',
      'Real-time conversation monitoring'
    ]
  },
  {
    id: 'support',
    tab: 'WAOS for Support',
    subtitle: 'Leverage AI for Support',
    icon: HeadphonesIcon,
    title: 'Handle All Support Enquiries Quickly and Efficiently at Scale',
    description: 'Deliver fast, reliable, and personalized support with WAOS. Empower your customers with instant, accurate answers from a 24/7 AI Support Agent trained on your business knowledge base, resolving most queries without human effort. For complex cases, intelligently route conversations to the right human agent with seamless handoff. Keep your team aligned with a unified inbox.',
    highlights: [
      '24/7 AI Support Agent trained on your data',
      'Intelligent routing & seamless handoff',
      'Unified inbox for all channels',
      'Performance analytics & insights'
    ]
  },
  {
    id: 'automation',
    tab: 'WAOS for Automation',
    subtitle: 'Leverage AI and Automations',
    icon: Cog,
    title: 'Power Your Business with Smart Automations',
    description: 'Automate your daily operations effortlessly with powerful AI workflows and seamless integrations. Eliminate repetitive tasks like lead assignment, data entry, reporting, and booking processes. Connect your favorite tools such as Google Sheets, Shopify, and WooCommerce to create a fully synchronized system that boosts productivity, saves time, and keeps your business running smoothly.',
    highlights: [
      'Drag-and-drop chatbot builder',
      '2000+ third-party integrations',
      'Automated lead assignment & routing',
      'Custom workflow automation'
    ]
  }
];

export const UseCasesSection = () => {
  const [activeTab, setActiveTab] = useState('marketing');
  const activeCase = useCases.find(uc => uc.id === activeTab);

  return (
    <section className="py-24 bg-gradient-to-br from-gray-900 via-emerald-950 to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-emerald-400 font-semibold text-sm uppercase tracking-wider mb-4">
            WAOS Use Cases
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Explore WAOS, <span className="text-emerald-400">use cases</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Learn how businesses use WAOS to automate workflows, enhance customer engagement, and drive growth across sales, marketing, and support.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {useCases.map((useCase) => {
            const IconComponent = useCase.icon;
            return (
              <button
                key={useCase.id}
                onClick={() => setActiveTab(useCase.id)}
                className={`flex flex-col items-start px-6 py-4 rounded-2xl border transition-all duration-300 min-w-[200px] text-left ${
                  activeTab === useCase.id
                    ? 'bg-emerald-600/20 border-emerald-500 shadow-lg shadow-emerald-500/20'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <IconComponent className={`w-4 h-4 ${
                    activeTab === useCase.id ? 'text-emerald-400' : 'text-gray-400'
                  }`} />
                  <span className={`text-sm font-semibold ${
                    activeTab === useCase.id ? 'text-white' : 'text-gray-300'
                  }`}>
                    {useCase.tab}
                  </span>
                </div>
                <span className={`text-xs ${
                  activeTab === useCase.id ? 'text-emerald-300' : 'text-gray-500'
                }`}>
                  {useCase.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Content Card */}
        <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl border border-white/10 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 lg:p-12">
            {/* Left: Content */}
            <div className="flex flex-col justify-center">
              <span className="text-emerald-400 text-sm font-semibold uppercase tracking-wider mb-3">
                {activeCase.tab}
              </span>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight">
                {activeCase.title.split(' ').map((word, i, arr) => {
                  // Make last 2-3 words emerald colored
                  if (i >= arr.length - 3) {
                    return <span key={i} className="text-emerald-400">{word} </span>;
                  }
                  return word + ' ';
                })}
              </h3>
              <p className="text-gray-300 leading-relaxed mb-8">
                {activeCase.description}
              </p>

              {/* Highlights */}
              <ul className="space-y-3 mb-8">
                {activeCase.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-300">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full flex-shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-emerald-400 font-semibold hover:text-emerald-300 transition-colors group"
              >
                Learn more
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Right: Visual */}
            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-md">
                {/* Main Visual Card */}
                <div className="bg-gradient-to-br from-emerald-500/20 to-teal-600/20 rounded-3xl p-8 border border-emerald-500/30">
                  <div className="aspect-square flex items-center justify-center">
                    {/* Icon Display */}
                    <div className="relative">
                      {/* Glow effect */}
                      <div className="absolute inset-0 bg-emerald-500/30 rounded-full blur-3xl scale-150" />
                      
                      {/* Main icon container */}
                      <div className="relative w-32 h-32 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-emerald-500/30">
                        {React.createElement(activeCase.icon, { className: 'w-16 h-16 text-white' })}
                      </div>

                      {/* Floating elements */}
                      <div className="absolute -top-4 -right-4 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
                        <svg className="w-6 h-6 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                        </svg>
                      </div>

                      <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
                        <svg className="w-6 h-6 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>

                      <div className="absolute top-1/2 -right-8 w-10 h-10 bg-emerald-500/30 backdrop-blur-sm rounded-full flex items-center justify-center border border-emerald-500/30 animate-pulse">
                        <div className="w-3 h-3 bg-emerald-400 rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className="absolute -z-10 top-4 left-4 w-full h-full bg-emerald-600/10 rounded-3xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

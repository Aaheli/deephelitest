import React, { useState } from 'react';
import { Link2, Brain, Bot, Sparkles, ArrowRight, Check } from 'lucide-react';
import { Button } from './ui/button';

const keyFeatures = [
  {
    id: 'connect',
    tab: 'Connect and set up',
    subtitle: 'your CRM easily',
    icon: Link2,
    badge: 'Connect and sync',
    title: 'Quick, Hassle-Free Onboarding in a Few Steps',
    description: 'Getting started with WAOS is effortless. Onboard on WhatsApp Business API in minutes via Coexistence or API number and enjoy robust WAOS and WhatsApp Business API features.',
    longDescription: 'From the moment you sign up, WAOS\'s guided onboarding makes it effortless to activate your CRM account in just a few clicks. Easily set up your marketing channels, connect tools like Meta, Google, and your ad accounts, and start engaging customers instantly—all in a seamless platform designed for speed and simplicity.',
    tags: ['Connect Seamlessly', 'Easy Onboarding']
  },
  {
    id: 'crm',
    tab: 'AI Powered CRM',
    subtitle: 'for more conversions',
    icon: Brain,
    badge: 'Inbuilt CRM',
    title: 'Leverage WAOS Inbuilt CRM to Nurture and Convert Leads',
    description: 'WAOS features an inbuilt robust modern CRM that makes it easy for sales teams to nurture and qualify leads efficiently.',
    longDescription: 'WAOS WhatsApp CRM simplifies your entire lead management process from assignment to conversion. Effortlessly assign leads manually or automate the process to route them instantly to the right team members. Never miss an opportunity with smart follow-up reminders, instant message alerts, and an AI sales agent that qualifies leads for you.',
    tags: ['Qualify Leads', 'Assign Leads', 'Automate']
  },
  {
    id: 'automation',
    tab: 'Automations and Chatbots',
    subtitle: 'to automate processes',
    icon: Bot,
    badge: 'Automations & Chatbots',
    title: 'Setup Flow Automation & Drag and Drop Chatbots',
    description: 'Create automation workflows by connecting your favorite third party applications. Automate responses with easy to create Chatbots.',
    longDescription: 'WAOS empowers you to automate your entire customer journey with ease. Build powerful automation flows to capture and assign leads instantly, connect external applications seamlessly, and streamline your workflows. With our intuitive drag-and-drop chatbot builder, you can automate responses, send personalized messages, and pre-qualify leads.',
    tags: ['Automation Flows', 'Drag & Drop Chatbots']
  },
  {
    id: 'ai',
    tab: 'AI Assistant',
    subtitle: 'help with tasks',
    icon: Sparkles,
    badge: 'AI Assistant',
    title: 'Setup a Trained AI-Powered Assistant Powered by an LLM',
    description: 'Train an AI Assistant using your business knowledge base and deploy it to qualify leads and answer business FAQs automatically.',
    longDescription: 'WAOS lets you create your own AI assistant powered by advanced LLM intelligence. Simply train it using your company\'s knowledge base (a PDF document), and it instantly learns to answer customer questions accurately, engage prospects naturally, and qualify leads intelligently. With built-in memory and reasoning, your AI assistant becomes a true extension of your team—available 24/7.',
    tags: ['Sales AI Agent', 'Support AI Agent']
  }
];

export const KeyFeaturesSection = () => {
  const [activeTab, setActiveTab] = useState('connect');
  const activeFeature = keyFeatures.find(f => f.id === activeTab);

  const scrollToContact = (e) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-4">
            Key Features
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            WAOS powerful features for businesses
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore the WAOS features businesses love and rely on every day
          </p>
        </div>

        {/* Feature Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {keyFeatures.map((feature) => {
            const IconComponent = feature.icon;
            const isActive = activeTab === feature.id;
            
            return (
              <button
                key={feature.id}
                onClick={() => setActiveTab(feature.id)}
                className={`flex items-center gap-3 px-6 py-4 rounded-2xl border transition-all duration-300 ${
                  isActive
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg shadow-emerald-500/30'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-emerald-300 hover:shadow-md'
                }`}
              >
                <IconComponent className={`w-5 h-5 ${isActive ? 'text-white' : 'text-emerald-600'}`} />
                <div className="text-left">
                  <div className={`font-semibold text-sm ${isActive ? 'text-white' : 'text-gray-900'}`}>
                    {feature.tab}
                  </div>
                  <div className={`text-xs ${isActive ? 'text-emerald-100' : 'text-gray-500'}`}>
                    {feature.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Feature Content Card */}
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Content */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              {/* Badge */}
              <span className="inline-flex items-center self-start px-4 py-1.5 bg-emerald-50 text-emerald-700 text-sm font-medium rounded-full mb-6 border border-emerald-100">
                {activeFeature.badge}
              </span>

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                {activeFeature.title}
              </h3>

              {/* Short Description */}
              <p className="text-gray-600 mb-6">
                {activeFeature.description}
              </p>

              {/* Learn More Button */}
              <Button
                onClick={scrollToContact}
                className="self-start bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 group"
              >
                Learn more
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* Right Content - Extended Description */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 lg:p-12 flex flex-col justify-center border-l border-gray-100">
              <p className="text-gray-700 leading-relaxed mb-8">
                {activeFeature.longDescription}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-3">
                {activeFeature.tags.map((tag, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-300"
                  >
                    <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-emerald-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{tag}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats/Trust Indicators */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '99.9%', label: 'Uptime Guaranteed' },
            { value: '<5min', label: 'Setup Time' },
            { value: '2000+', label: 'Integrations' },
            { value: '24/7', label: 'AI Support' }
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border border-gray-100 text-center hover:shadow-lg hover:border-emerald-200 transition-all duration-300"
            >
              <div className="text-2xl font-bold text-emerald-600 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

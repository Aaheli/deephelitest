import React from 'react';
import { Check, MessageCircle, Users, Bot, Sparkles, Send, Clock, Bell } from 'lucide-react';

const whySections = [
  {
    id: 'capture',
    badge: 'Why WAOS',
    title: 'Capture leads easily across channels',
    highlight: 'Capture all leads',
    features: [
      {
        title: 'Multi-Channel Lead Capture',
        description: 'Connect Meta Ads, TikTok Messaging Ads, and lead form ads to capture and instantly engage leads across multiple channels.'
      },
      {
        title: 'Social & Web Integration',
        description: 'Seamlessly capture and engage leads directly from your social media pages and website to centralize all prospects in one place.'
      },
      {
        title: 'Social Media Leads',
        description: 'Bring in leads from Instagram, Facebook Pages, and LinkedIn to ensure every interaction turns into a potential sale.'
      },
      {
        title: 'Manual & Bulk Import',
        description: 'Easily add leads by uploading CSV files or creating them manually, ensuring existing customer data is captured without hassle.'
      }
    ],
    phone: {
      messages: [
        { type: 'received', text: 'Hi! I saw your ad on Facebook. Interested in your services.', time: '10:30' },
        { type: 'sent', text: 'Hello! Thanks for reaching out. How can I help you today?', time: '10:31' },
        { type: 'received', text: 'I need more info about your WhatsApp API pricing.', time: '10:32' },
        { type: 'sent', text: 'Sure! Let me share our pricing plans with you. Which plan size fits your business?', time: '10:33' }
      ]
    },
    reverse: false
  },
  {
    id: 'crm',
    badge: 'Why WAOS',
    title: 'Leverage WhatsApp CRM/sales pipeline',
    highlight: 'Track Conversions',
    features: [
      {
        title: 'Custom Sales Pipelines',
        description: 'Design and manage pipelines tailored to your business, making it easy to track every lead\'s journey and conversion stage.'
      },
      {
        title: 'Smart Lead Assignment',
        description: 'Assign leads manually or set up automation with round-robin rules to ensure fair, fast, and efficient lead distribution.'
      },
      {
        title: 'Notes & Reports',
        description: 'Capture detailed notes and generate reports on lead journeys, giving your team clear visibility into progress and outcomes.'
      },
      {
        title: 'Follow-up Reminders',
        description: 'Stay on top of every opportunity with reminders that alert you to follow up, ensuring no lead is missed.'
      }
    ],
    phone: {
      messages: [
        { type: 'system', text: '🎯 New lead assigned to you', time: '09:00' },
        { type: 'received', text: 'Hi, I submitted a form on your website yesterday.', time: '09:15' },
        { type: 'sent', text: 'Hello Sarah! Yes, I see your inquiry. Let me help you with the setup.', time: '09:16' },
        { type: 'sent', text: 'I\'ve moved you to our "Demo Scheduled" pipeline. See you tomorrow at 2 PM!', time: '09:20' }
      ]
    },
    reverse: true
  },
  {
    id: 'qualify',
    badge: 'Why WAOS',
    title: 'Engage and auto qualify leads',
    highlight: 'Qualify Leads',
    features: [
      {
        title: 'Automated Chatbots',
        description: 'Set up customizable chatbots to handle conversations, guide users through dialogue flows, and keep leads engaged 24/7.'
      },
      {
        title: 'FAQ Bots',
        description: 'Quickly answer common customer questions with pre-built FAQ bots, reducing repetitive tasks and improving response time.'
      },
      {
        title: 'AI Lead Qualification',
        description: 'Use WAOS\'s AI assistant to auto-qualify leads before assigning them to your team, saving time and boosting sales efficiency.'
      },
      {
        title: 'LLM-Powered AI Agents',
        description: 'Deploy advanced AI agents trained on your company knowledge base to deliver accurate, human-like responses at scale.'
      }
    ],
    phone: {
      messages: [
        { type: 'sent', text: '👋 Welcome to WAOS! How can I help you today?', time: '11:53' },
        { type: 'received', text: 'I need help with customer support', time: '11:53' },
        { type: 'sent', text: 'To raise a support ticket please send an email to support@waos.com', time: '11:53' },
        { type: 'quickReply', options: ['Sales Inquiry', 'Technical Support', 'Pricing Info'] }
      ]
    },
    reverse: false
  }
];

const PhoneMockup = ({ messages }) => {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[320px]">
      {/* Phone Frame */}
      <div className="relative bg-gray-900 rounded-[3rem] p-3 shadow-2xl">
        {/* Screen */}
        <div className="bg-white rounded-[2.5rem] overflow-hidden">
          {/* Status Bar */}
          <div className="bg-emerald-600 px-6 py-2 flex items-center justify-between">
            <span className="text-white text-xs font-medium">11:53</span>
            <div className="flex items-center gap-1">
              <div className="w-4 h-2 bg-white/80 rounded-sm" />
              <div className="w-1 h-1 bg-white rounded-full" />
              <div className="w-1 h-1 bg-white rounded-full" />
            </div>
          </div>

          {/* WhatsApp Header */}
          <div className="bg-emerald-600 px-4 py-3 flex items-center gap-3">
            <div className="w-2 h-4 border-l-2 border-white" />
            <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold text-sm">WAOS</p>
              <p className="text-emerald-100 text-xs">online</p>
            </div>
            <div className="flex items-center gap-4 text-white">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M15.9 14.3H15l-.3-.3c1-1.1 1.6-2.7 1.6-4.3 0-3.7-3-6.7-6.7-6.7S3 6 3 9.7s3 6.7 6.7 6.7c1.6 0 3.2-.6 4.3-1.6l.3.3v.8l5.1 5.1 1.5-1.5-5-5.2zm-6.2 0c-2.6 0-4.6-2.1-4.6-4.6s2.1-4.6 4.6-4.6 4.6 2.1 4.6 4.6-2 4.6-4.6 4.6z"/></svg>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>
            </div>
          </div>

          {/* Chat Area */}
          <div className="bg-[#e5ddd5] bg-opacity-50 p-4 min-h-[320px] space-y-3" style={{backgroundImage: 'url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyBAMAAADsEZWCAAAAG1BMVEXMzMyWlpacnJyqqqrFxcWxsbGjo6O3t7e+vr6HesKoAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAAQklEQVQ4jWNgGAWjYBSMglEwCkbBKBgFo2AUjIJRMApGwSgYBaNgFIyCUTAKRsEoGAWjYBSMglEwCkbBKBgFowAAAvYAIRE9YAAAAABJRU5ErkJggg==")'}}>
            {messages.map((msg, index) => {
              if (msg.type === 'system') {
                return (
                  <div key={index} className="flex justify-center">
                    <span className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full">
                      {msg.text}
                    </span>
                  </div>
                );
              }
              if (msg.type === 'quickReply') {
                return (
                  <div key={index} className="flex flex-wrap gap-2 justify-end mt-2">
                    {msg.options.map((option, i) => (
                      <button key={i} className="bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs px-3 py-1.5 rounded-full hover:bg-emerald-100 transition-colors">
                        {option}
                      </button>
                    ))}
                  </div>
                );
              }
              return (
                <div
                  key={index}
                  className={`flex ${msg.type === 'sent' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg px-3 py-2 shadow-sm ${
                      msg.type === 'sent'
                        ? 'bg-emerald-100 rounded-tr-none'
                        : 'bg-white rounded-tl-none'
                    }`}
                  >
                    <p className="text-gray-800 text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.type === 'sent' ? 'text-emerald-600' : 'text-gray-400'}`}>
                      {msg.time} {msg.type === 'sent' && '✓✓'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Input Area */}
          <div className="bg-gray-100 px-3 py-2 flex items-center gap-2">
            <div className="flex-1 bg-white rounded-full px-4 py-2 flex items-center">
              <span className="text-gray-400 text-sm">Type a message</span>
            </div>
            <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
              <Send className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Phone Notch */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 w-24 h-6 bg-gray-900 rounded-full" />
    </div>
  );
};

export const WhyWAOSSection = () => {
  return (
    <section className="py-16 bg-white">
      {whySections.map((section, sectionIndex) => (
        <div
          key={section.id}
          className={`py-16 ${sectionIndex % 2 === 1 ? 'bg-gray-50' : 'bg-white'}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
              section.reverse ? 'lg:flex-row-reverse' : ''
            }`}>
              {/* Content */}
              <div className={section.reverse ? 'lg:order-2' : ''}>
                {/* Badge */}
                <span className="inline-block text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-4 px-3 py-1 bg-emerald-50 rounded-full border border-emerald-100">
                  {section.badge}
                </span>

                {/* Title */}
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                  {section.title}
                </h2>

                {/* Highlight Tag */}
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm mb-8">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-gray-700 font-medium">{section.highlight}</span>
                </div>

                {/* Features List */}
                <div className="space-y-6">
                  {section.features.map((feature, index) => (
                    <div key={index}>
                      <h4 className="font-bold text-gray-900 mb-2">{feature.title}</h4>
                      <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Phone Mockup */}
              <div className={`flex justify-center ${section.reverse ? 'lg:order-1' : ''}`}>
                <PhoneMockup messages={section.phone.messages} />
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

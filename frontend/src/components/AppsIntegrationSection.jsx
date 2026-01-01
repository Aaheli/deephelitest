import React from 'react';
import { Check, ExternalLink } from 'lucide-react';

const integrationApps = [
  { name: 'WhatsApp Business', status: 'connected', icon: '💬', color: 'bg-green-500' },
  { name: 'Facebook Lead Ads', status: 'connected', icon: '📘', color: 'bg-blue-600' },
  { name: 'Custom Lead API', status: 'not-connected', icon: '🔗', color: 'bg-gray-400' },
  { name: 'Custom WhatsApp API', status: 'not-connected', icon: '📱', color: 'bg-gray-400' },
  { name: 'Instagram', status: 'connected', icon: '📷', color: 'bg-pink-500' },
  { name: 'LinkedIn', status: 'not-connected', icon: '💼', color: 'bg-blue-700' },
  { name: 'Google My Business', status: 'connected', icon: '🏢', color: 'bg-blue-500' },
  { name: 'IndiaMart', status: 'not-connected', icon: '🛒', color: 'bg-blue-600' },
  { name: 'Google Sheet', status: 'connected', icon: '📊', color: 'bg-green-600' },
  { name: 'YouTube', status: 'not-connected', icon: '▶️', color: 'bg-red-600' },
];

const IntegrationCard = ({ app }) => {
  const isConnected = app.status === 'connected';
  
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-3 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-2">
        <div className={`w-8 h-8 ${app.color} rounded-lg flex items-center justify-center text-white text-sm`}>
          {app.icon}
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full ${
          isConnected ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
        }`}>
          {isConnected ? '● Connected' : '● Not Connected'}
        </span>
      </div>
      <h4 className="text-xs font-semibold text-gray-900 mb-1">{app.name}</h4>
      <p className="text-[10px] text-gray-500 mb-2 line-clamp-2">
        {isConnected ? 'Automate your account and sync data seamlessly.' : 'Connect to enable automation features.'}
      </p>
      <div className="flex gap-2">
        <button className="text-[10px] px-2 py-1 bg-gray-100 text-gray-600 rounded hover:bg-gray-200 transition-colors">
          Manage
        </button>
        <button className={`text-[10px] px-2 py-1 rounded transition-colors ${
          isConnected 
            ? 'bg-emerald-500 text-white hover:bg-emerald-600' 
            : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
        }`}>
          {isConnected ? 'Connect' : 'Configure'}
        </button>
      </div>
    </div>
  );
};

export const AppsIntegrationSection = () => {
  const features = [
    'Preloaded App\'s',
    'Social Media Leads',
    'Google Sheet',
    '3rd Party App\'s Integration'
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-emerald-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Content */}
          <div>
            {/* Badge */}
            <span className="inline-block text-emerald-600 font-bold text-sm uppercase tracking-wider mb-4">
              10+ APPS INTEGRATION
            </span>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Single Click 3rd Party Apps Integration, Facebook Ads, Instagram Ads, Google Ads etc.
            </h2>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              Integrating third-party apps like Facebook Ads, Instagram Ads, Google Ads, and other platforms with the WhatsApp Official API involves a few key steps, since WhatsApp doesn't natively support direct integration with these ad platforms. However, you can achieve the integration with the help of certain tools, third-party services, and custom development.
            </p>

            {/* Feature Tags */}
            <div className="flex flex-wrap gap-3">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm"
                >
                  <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                  <span className="text-sm font-medium text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Tablet Mockup */}
          <div className="relative">
            {/* Tablet Frame */}
            <div className="relative bg-gray-800 rounded-[2rem] p-3 shadow-2xl mx-auto max-w-lg">
              {/* Tablet Screen */}
              <div className="bg-gray-100 rounded-[1.5rem] overflow-hidden">
                {/* Browser Header */}
                <div className="bg-white px-4 py-2 border-b border-gray-200 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 bg-gray-100 rounded-md px-3 py-1 text-xs text-gray-500 ml-2">
                    Dashboard → Integration
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="bg-gray-50 p-4">
                  {/* Dashboard Header */}
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-gray-900">Integration</h3>
                    <p className="text-xs text-gray-500">Configure and manage your app integrations</p>
                  </div>

                  {/* Search Bar */}
                  <div className="bg-white rounded-lg border border-gray-200 px-3 py-2 mb-4 flex items-center">
                    <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <span className="text-xs text-gray-400">Search</span>
                  </div>

                  {/* Integration Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {integrationApps.slice(0, 8).map((app, index) => (
                      <IntegrationCard key={index} app={app} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Tablet Home Button */}
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-16 h-1 bg-gray-600 rounded-full" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute -z-10 top-8 left-8 w-full h-full bg-emerald-200/30 rounded-[2rem]" />
            <div className="absolute -z-20 top-16 left-16 w-full h-full bg-emerald-100/30 rounded-[2rem]" />
          </div>
        </div>
      </div>
    </section>
  );
};

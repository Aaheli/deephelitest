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
    'Pre-built Connectors',
    'Social Media Channels',
    'Spreadsheet Sync',
    'Custom API Support'
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-emerald-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Content */}
          <div>
            {/* Badge */}
            <span className="inline-block text-emerald-600 font-bold text-sm uppercase tracking-wider mb-4">
              10+ APPS INTEGRATION
            </span>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Connect All Your Marketing Channels in One Click
            </h2>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              Seamlessly integrate your favorite platforms including Facebook Ads, Instagram, Google Ads, LinkedIn, and more with WAOS. Our pre-built connectors eliminate complex setup processes, allowing you to centralize all your lead sources and automate customer engagement across every channel.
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

          {/* Right - Desktop Mockup */}
          <div className="relative">
            {/* Desktop Monitor Frame */}
            <div className="relative mx-auto max-w-2xl">
              {/* Monitor Screen */}
              <div className="bg-gray-800 rounded-xl p-2 shadow-2xl">
                {/* Screen */}
                <div className="bg-gray-100 rounded-lg overflow-hidden">
                  {/* Browser Header */}
                  <div className="bg-white px-4 py-2.5 border-b border-gray-200 flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <div className="flex-1 bg-gray-100 rounded-md px-4 py-1.5 text-sm text-gray-500 ml-2 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      app.waos.com/dashboard/integrations
                    </div>
                  </div>

                  {/* Dashboard Content */}
                  <div className="bg-gray-50 p-5">
                    {/* Dashboard Header */}
                    <div className="flex items-center justify-between mb-5">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">Integration Hub</h3>
                        <p className="text-sm text-gray-500">Manage all your connected apps and services</p>
                      </div>
                      <button className="px-4 py-2 bg-emerald-500 text-white text-sm font-medium rounded-lg hover:bg-emerald-600 transition-colors">
                        + Add New
                      </button>
                    </div>

                    {/* Search Bar */}
                    <div className="bg-white rounded-lg border border-gray-200 px-4 py-2.5 mb-5 flex items-center">
                      <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <span className="text-sm text-gray-400">Search integrations...</span>
                    </div>

                    {/* Integration Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {integrationApps.slice(0, 8).map((app, index) => (
                        <IntegrationCard key={index} app={app} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Monitor Stand */}
              <div className="flex justify-center mt-2">
                <div className="w-24 h-6 bg-gray-700 rounded-b-lg" />
              </div>
              <div className="flex justify-center">
                <div className="w-40 h-3 bg-gray-600 rounded-b-xl" />
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -z-10 top-8 -right-4 w-full h-full bg-emerald-200/30 rounded-xl" />
            <div className="absolute -z-20 top-16 -right-8 w-full h-full bg-emerald-100/30 rounded-xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

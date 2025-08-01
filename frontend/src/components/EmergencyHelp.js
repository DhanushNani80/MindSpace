import React, { useState } from 'react';

const EmergencyHelp = () => {
  const [selectedCrisis, setSelectedCrisis] = useState(null);

  const crisisTypes = [
    {
      id: 'suicide',
      title: 'Suicidal Thoughts',
      icon: '🆘',
      color: 'bg-red-500',
      description: 'If you are having thoughts of suicide or self-harm',
      resources: [
        { name: 'National Suicide Prevention Lifeline', contact: '988', type: 'phone', available: '24/7' },
        { name: 'Crisis Text Line', contact: 'Text HOME to 741741', type: 'text', available: '24/7' },
        { name: 'International Association for Suicide Prevention', contact: 'https://www.iasp.info/resources/Crisis_Centres/', type: 'web', available: '24/7' }
      ]
    },
    {
      id: 'panic',
      title: 'Panic Attack',
      icon: '😰',
      color: 'bg-orange-500',
      description: 'If you are experiencing a panic attack or severe anxiety',
      resources: [
        { name: 'Crisis Text Line', contact: 'Text HOME to 741741', type: 'text', available: '24/7' },
        { name: 'SAMHSA National Helpline', contact: '1-800-662-4357', type: 'phone', available: '24/7' },
        { name: 'Anxiety and Depression Association', contact: 'https://adaa.org/finding-help', type: 'web', available: 'Always' }
      ]
    },
    {
      id: 'abuse',
      title: 'Domestic Violence',
      icon: '🛡️',
      color: 'bg-purple-500',
      description: 'If you are experiencing domestic violence or abuse',
      resources: [
        { name: 'National Domestic Violence Hotline', contact: '1-800-799-7233', type: 'phone', available: '24/7' },
        { name: 'National Domestic Violence Hotline', contact: 'Text START to 88788', type: 'text', available: '24/7' },
        { name: 'National Domestic Violence Hotline', contact: 'https://www.thehotline.org/', type: 'web', available: '24/7' }
      ]
    },
    {
      id: 'substance',
      title: 'Substance Abuse',
      icon: '💊',
      color: 'bg-blue-500',
      description: 'If you need help with substance abuse or addiction',
      resources: [
        { name: 'SAMHSA National Helpline', contact: '1-800-662-4357', type: 'phone', available: '24/7' },
        { name: 'Substance Abuse Treatment Locator', contact: 'https://findtreatment.samhsa.gov/', type: 'web', available: 'Always' },
        { name: 'Narcotics Anonymous', contact: 'https://www.na.org/', type: 'web', available: 'Always' }
      ]
    }
  ];

  const immediateHelp = [
    {
      title: 'Call 911',
      description: 'For immediate medical emergencies',
      icon: '🚨',
      action: 'tel:911'
    },
    {
      title: 'Go to Emergency Room',
      description: 'Visit your nearest hospital emergency room',
      icon: '🏥',
      action: null
    },
    {
      title: 'Call Crisis Hotline',
      description: 'National Suicide Prevention Lifeline',
      icon: '📞',
      action: 'tel:988'
    }
  ];

  const copingStrategies = [
    {
      title: '5-4-3-2-1 Grounding Technique',
      description: 'Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste',
      icon: '🧘‍♀️'
    },
    {
      title: 'Deep Breathing',
      description: 'Breathe in for 4 counts, hold for 4, breathe out for 6',
      icon: '🫁'
    },
    {
      title: 'Call Someone',
      description: 'Reach out to a trusted friend, family member, or counselor',
      icon: '📱'
    },
    {
      title: 'Safe Space',
      description: 'Go to a place where you feel safe and comfortable',
      icon: '🏠'
    }
  ];

  const getContactIcon = (type) => {
    switch (type) {
      case 'phone': return '📞';
      case 'text': return '💬';
      case 'web': return '🌐';
      default: return '📞';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-primary">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="card mb-8 bg-red-50 border-l-4 border-red-500">
          <div className="flex items-center space-x-3">
            <div className="text-3xl">🆘</div>
            <div>
              <h1 className="text-3xl font-bold text-red-900 mb-2">Emergency Help & Crisis Support</h1>
              <p className="text-red-800">
                If you're in immediate danger or having thoughts of self-harm, please reach out for help immediately.
              </p>
            </div>
          </div>
        </div>

        {/* Immediate Help */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">🚨 Immediate Help</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {immediateHelp.map((help, index) => (
              <div key={index} className="border-2 border-red-200 rounded-lg p-6 text-center hover:border-red-400 transition-colors">
                <div className="text-4xl mb-3">{help.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{help.title}</h3>
                <p className="text-gray-600 mb-4">{help.description}</p>
                {help.action && (
                  <a
                    href={help.action}
                    className="btn btn-danger w-full"
                  >
                    {help.title}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Crisis Resources */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">📞 Crisis Resources by Type</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {crisisTypes.map((crisis) => (
              <div
                key={crisis.id}
                onClick={() => setSelectedCrisis(selectedCrisis === crisis.id ? null : crisis.id)}
                className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                  selectedCrisis === crisis.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-3 mb-3">
                  <div className="text-2xl">{crisis.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-900">{crisis.title}</h3>
                </div>
                <p className="text-gray-600 text-sm mb-4">{crisis.description}</p>

                {selectedCrisis === crisis.id && (
                  <div className="space-y-3 fade-in">
                    {crisis.resources.map((resource, index) => (
                      <div key={index} className="bg-white rounded-lg p-3 border border-gray-200">
                        <div className="flex items-start space-x-2">
                          <div className="text-lg">{getContactIcon(resource.type)}</div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{resource.name}</h4>
                            <p className="text-sm text-gray-600">{resource.contact}</p>
                            <p className="text-xs text-gray-500">Available: {resource.available}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Coping Strategies */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">🛠️ Immediate Coping Strategies</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {copingStrategies.map((strategy, index) => (
              <div key={index} className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <div className="text-2xl">{strategy.icon}</div>
                  <div>
                    <h3 className="font-semibold text-blue-900 mb-2">{strategy.title}</h3>
                    <p className="text-blue-800 text-sm">{strategy.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Important Notice */}
        <div className="card bg-gray-50 border-l-4 border-gray-500">
          <div className="flex items-start space-x-3">
            <div className="text-2xl">ℹ️</div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Important Notice</h3>
              <div className="text-gray-700 space-y-2">
                <p>• This is not a substitute for professional medical care</p>
                <p>• If you're in immediate danger, call 911 or go to your nearest emergency room</p>
                <p>• All crisis hotlines are free, confidential, and available 24/7</p>
                <p>• You don't have to go through this alone - help is available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyHelp;

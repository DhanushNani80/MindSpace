import React, { useState } from 'react';
import { showToast } from '../utils/toast';

const Settings = () => {
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: true,
      sms: false,
      reminders: true
    },
    privacy: {
      profileVisible: true,
      shareProgress: false,
      anonymousMode: false
    },
    preferences: {
      theme: 'light',
      language: 'en',
      timezone: 'UTC',
      dateFormat: 'MM/DD/YYYY'
    }
  });

  const handleNotificationChange = (key) => {
    setSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [key]: !prev.notifications[key]
      }
    }));
    showToast.success('Notification settings updated');
  };

  const handlePrivacyChange = (key) => {
    setSettings(prev => ({
      ...prev,
      privacy: {
        ...prev.privacy,
        [key]: !prev.privacy[key]
      }
    }));
    showToast.success('Privacy settings updated');
  };

  const handlePreferenceChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [key]: value
      }
    }));
    showToast.success('Preferences updated');
  };

  const ToggleSwitch = ({ checked, onChange, label, description }) => (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
      <div>
        <h4 className="font-medium text-gray-900">{label}</h4>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
      <button
        onClick={onChange}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          checked ? 'bg-blue-600' : 'bg-gray-300'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-primary">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="card mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">⚙️ App Settings</h1>
          <p className="text-gray-600">
            Customize your MindSpace experience with these settings.
          </p>
        </div>

        <div className="space-y-8">
          {/* Notification Settings */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">🔔 Notifications</h2>
            
            <div className="space-y-4">
              <ToggleSwitch
                checked={settings.notifications.email}
                onChange={() => handleNotificationChange('email')}
                label="📧 Email Notifications"
                description="Receive updates and reminders via email"
              />
              
              <ToggleSwitch
                checked={settings.notifications.push}
                onChange={() => handleNotificationChange('push')}
                label="📱 Push Notifications"
                description="Get instant notifications on your device"
              />
              
              <ToggleSwitch
                checked={settings.notifications.sms}
                onChange={() => handleNotificationChange('sms')}
                label="💬 SMS Notifications"
                description="Receive important alerts via text message"
              />
              
              <ToggleSwitch
                checked={settings.notifications.reminders}
                onChange={() => handleNotificationChange('reminders')}
                label="⏰ Daily Reminders"
                description="Get reminders for mood tracking and self-care"
              />
            </div>
          </div>

          {/* Privacy Settings */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">🔐 Privacy & Security</h2>
            
            <div className="space-y-4">
              <ToggleSwitch
                checked={settings.privacy.profileVisible}
                onChange={() => handlePrivacyChange('profileVisible')}
                label="👁️ Public Profile"
                description="Make your profile visible to other users"
              />
              
              <ToggleSwitch
                checked={settings.privacy.shareProgress}
                onChange={() => handlePrivacyChange('shareProgress')}
                label="📊 Share Progress"
                description="Allow sharing of your wellness progress"
              />
              
              <ToggleSwitch
                checked={settings.privacy.anonymousMode}
                onChange={() => handlePrivacyChange('anonymousMode')}
                label="🕶️ Anonymous Mode"
                description="Hide your identity in forum posts"
              />
            </div>
          </div>

          {/* App Preferences */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">🎨 App Preferences</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="form-group">
                <label className="form-label">🌙 Theme</label>
                <select
                  value={settings.preferences.theme}
                  onChange={(e) => handlePreferenceChange('theme', e.target.value)}
                  className="form-input"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="auto">Auto</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">🌍 Language</label>
                <select
                  value={settings.preferences.language}
                  onChange={(e) => handlePreferenceChange('language', e.target.value)}
                  className="form-input"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">🕐 Timezone</label>
                <select
                  value={settings.preferences.timezone}
                  onChange={(e) => handlePreferenceChange('timezone', e.target.value)}
                  className="form-input"
                >
                  <option value="UTC">UTC</option>
                  <option value="EST">Eastern Time</option>
                  <option value="PST">Pacific Time</option>
                  <option value="CST">Central Time</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">📅 Date Format</label>
                <select
                  value={settings.preferences.dateFormat}
                  onChange={(e) => handlePreferenceChange('dateFormat', e.target.value)}
                  className="form-input"
                >
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>
            </div>
          </div>

          {/* Data Management */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">💾 Data Management</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div>
                  <h4 className="font-medium text-blue-900">📥 Export Data</h4>
                  <p className="text-sm text-blue-600">Download all your data in JSON format</p>
                </div>
                <button className="btn btn-primary">
                  Export
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <div>
                  <h4 className="font-medium text-yellow-900">🗑️ Clear Cache</h4>
                  <p className="text-sm text-yellow-600">Clear app cache and temporary data</p>
                </div>
                <button className="btn btn-warning">
                  Clear
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-200">
                <div>
                  <h4 className="font-medium text-red-900">🔄 Reset Settings</h4>
                  <p className="text-sm text-red-600">Reset all settings to default values</p>
                </div>
                <button className="btn btn-danger">
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Support */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">🆘 Support & Help</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className="flex items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <span className="mr-3 text-2xl">📚</span>
                <div className="text-left">
                  <h4 className="font-medium text-gray-900">Help Center</h4>
                  <p className="text-sm text-gray-600">Browse FAQs and guides</p>
                </div>
              </button>

              <button className="flex items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <span className="mr-3 text-2xl">💬</span>
                <div className="text-left">
                  <h4 className="font-medium text-gray-900">Contact Support</h4>
                  <p className="text-sm text-gray-600">Get help from our team</p>
                </div>
              </button>

              <button className="flex items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <span className="mr-3 text-2xl">🐛</span>
                <div className="text-left">
                  <h4 className="font-medium text-gray-900">Report Bug</h4>
                  <p className="text-sm text-gray-600">Help us improve the app</p>
                </div>
              </button>

              <button className="flex items-center justify-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <span className="mr-3 text-2xl">ℹ️</span>
                <div className="text-left">
                  <h4 className="font-medium text-gray-900">About</h4>
                  <p className="text-sm text-gray-600">App version and info</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

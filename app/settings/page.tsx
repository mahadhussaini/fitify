'use client'

import { useState } from 'react'
import Layout from '@/components/layout/Layout'
import Button from '@/components/ui/Button'
import { Switch } from '@headlessui/react'
import {
  BellIcon,
  MoonIcon,
  SunIcon,
  Cog6ToothIcon,
  DevicePhoneMobileIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  UserIcon,
  GlobeAltIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'
import toast from 'react-hot-toast'

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    // Notifications
    workoutReminders: true,
    dailyGoals: true,
    weeklyReports: false,
    achievementAlerts: true,
    pushNotifications: true,

    // Appearance
    darkMode: false,
    compactView: false,
    animations: true,

    // Units & Preferences
    weightUnit: 'kg',
    distanceUnit: 'km',
    heightUnit: 'cm',

    // Privacy & Data
    dataSharing: false,
    analytics: true,
    autoBackup: true,

    // Workout Preferences
    restTimer: true,
    soundEffects: true,
    voiceGuidance: false,
    autoPause: true
  })

  const updateSetting = (key: string, value: boolean | string) => {
    setSettings(prev => ({ ...prev, [key]: value }))
    toast.success('Setting updated successfully')
  }

  const settingsSections = [
    {
      title: 'Notifications',
      icon: BellIcon,
      items: [
        {
          label: 'Workout Reminders',
          description: 'Get notified about scheduled workouts',
          key: 'workoutReminders',
          type: 'toggle'
        },
        {
          label: 'Daily Goals',
          description: 'Notifications for daily goal progress',
          key: 'dailyGoals',
          type: 'toggle'
        },
        {
          label: 'Weekly Reports',
          description: 'Weekly progress summary emails',
          key: 'weeklyReports',
          type: 'toggle'
        },
        {
          label: 'Achievement Alerts',
          description: 'Celebrate when you unlock achievements',
          key: 'achievementAlerts',
          type: 'toggle'
        },
        {
          label: 'Push Notifications',
          description: 'Enable browser push notifications',
          key: 'pushNotifications',
          type: 'toggle'
        }
      ]
    },
    {
      title: 'Appearance',
      icon: SunIcon,
      items: [
        {
          label: 'Dark Mode',
          description: 'Toggle between light and dark themes',
          key: 'darkMode',
          type: 'toggle'
        },
        {
          label: 'Compact View',
          description: 'Use a more compact layout',
          key: 'compactView',
          type: 'toggle'
        },
        {
          label: 'Animations',
          description: 'Enable smooth animations and transitions',
          key: 'animations',
          type: 'toggle'
        }
      ]
    },
    {
      title: 'Units & Measurements',
      icon: ChartBarIcon,
      items: [
        {
          label: 'Weight Unit',
          description: 'Choose your preferred weight unit',
          key: 'weightUnit',
          type: 'select',
          options: [
            { value: 'kg', label: 'Kilograms (kg)' },
            { value: 'lbs', label: 'Pounds (lbs)' }
          ]
        },
        {
          label: 'Distance Unit',
          description: 'Choose your preferred distance unit',
          key: 'distanceUnit',
          type: 'select',
          options: [
            { value: 'km', label: 'Kilometers (km)' },
            { value: 'mi', label: 'Miles (mi)' }
          ]
        },
        {
          label: 'Height Unit',
          description: 'Choose your preferred height unit',
          key: 'heightUnit',
          type: 'select',
          options: [
            { value: 'cm', label: 'Centimeters (cm)' },
            { value: 'ft', label: 'Feet & Inches (ft)' }
          ]
        }
      ]
    },
    {
      title: 'Workout Preferences',
      icon: Cog6ToothIcon,
      items: [
        {
          label: 'Rest Timer',
          description: 'Show countdown timer between sets',
          key: 'restTimer',
          type: 'toggle'
        },
        {
          label: 'Sound Effects',
          description: 'Play sounds for workout actions',
          key: 'soundEffects',
          type: 'toggle'
        },
        {
          label: 'Voice Guidance',
          description: 'Audio instructions during workouts',
          key: 'voiceGuidance',
          type: 'toggle'
        },
        {
          label: 'Auto-pause',
          description: 'Automatically pause when switching apps',
          key: 'autoPause',
          type: 'toggle'
        }
      ]
    },
    {
      title: 'Privacy & Data',
      icon: ShieldCheckIcon,
      items: [
        {
          label: 'Data Sharing',
          description: 'Share anonymized data to improve the app',
          key: 'dataSharing',
          type: 'toggle'
        },
        {
          label: 'Analytics',
          description: 'Help us improve with usage analytics',
          key: 'analytics',
          type: 'toggle'
        },
        {
          label: 'Auto Backup',
          description: 'Automatically backup your workout data',
          key: 'autoBackup',
          type: 'toggle'
        }
      ]
    }
  ]

  const handleExportData = () => {
    // Simulate data export
    toast.success('Data export started. You will receive an email when ready.')
  }

  const handleImportData = () => {
    // Simulate data import
    toast.success('Data import feature coming soon!')
  }

  const handleResetSettings = () => {
    if (confirm('Are you sure you want to reset all settings to default?')) {
      setSettings({
        workoutReminders: true,
        dailyGoals: true,
        weeklyReports: false,
        achievementAlerts: true,
        pushNotifications: true,
        darkMode: false,
        compactView: false,
        animations: true,
        weightUnit: 'kg',
        distanceUnit: 'km',
        heightUnit: 'cm',
        dataSharing: false,
        analytics: true,
        autoBackup: true,
        restTimer: true,
        soundEffects: true,
        voiceGuidance: false,
        autoPause: true
      })
      toast.success('Settings reset to defaults')
    }
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="card">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary-100 dark:bg-primary-900 rounded-lg">
              <Cog6ToothIcon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Settings
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Customize your Fitify experience
              </p>
            </div>
          </div>
        </div>

        {/* Settings Sections */}
        <div className="space-y-6">
          {settingsSections.map((section, sectionIndex) => (
            <div key={sectionIndex} className="card">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                  <section.icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {section.title}
                </h2>
              </div>

              <div className="space-y-4">
                {section.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-center justify-between py-4 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                        {item.label}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {item.description}
                      </p>
                    </div>

                    <div className="ml-4">
                      {item.type === 'toggle' && (
                        <Switch
                          checked={settings[item.key as keyof typeof settings] as boolean}
                          onChange={(value) => updateSetting(item.key, value)}
                          className={cn(
                            'relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
                            settings[item.key as keyof typeof settings]
                              ? 'bg-primary-600'
                              : 'bg-gray-200 dark:bg-gray-700'
                          )}
                        >
                          <span
                            className={cn(
                              'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                              settings[item.key as keyof typeof settings]
                                ? 'translate-x-6'
                                : 'translate-x-1'
                            )}
                          />
                        </Switch>
                      )}

                      {item.type === 'select' && 'options' in item && (
                        <select
                          value={settings[item.key as keyof typeof settings] as string}
                          onChange={(e) => updateSetting(item.key, e.target.value)}
                          className="block w-48 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                        >
                          {item.options.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Data Management Section */}
        <div className="card">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <DevicePhoneMobileIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Data Management
            </h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                  Export Your Data
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Download all your workout data and progress
                </p>
              </div>
              <Button
                onClick={handleExportData}
                variant="secondary"
                size="sm"
              >
                Export Data
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
              <div>
                <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                  Import Data
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Import workout data from another device
                </p>
              </div>
              <Button
                onClick={handleImportData}
                variant="secondary"
                size="sm"
              >
                Import Data
              </Button>
            </div>

            <div className="flex items-center justify-between p-4 border border-red-200 dark:border-red-800 rounded-lg">
              <div>
                <h3 className="text-sm font-medium text-red-900 dark:text-red-100">
                  Reset All Settings
                </h3>
                <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                  This will reset all preferences to default values
                </p>
              </div>
              <Button
                onClick={handleResetSettings}
                variant="danger"
                size="sm"
              >
                Reset Settings
              </Button>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="card">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
              <InformationCircleIcon className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              About Fitify
            </h2>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                  Version
                </h3>
                <p className="text-lg font-mono text-gray-600 dark:text-gray-400">
                  1.0.0
                </p>
              </div>

              <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                  Last Updated
                </h3>
                <p className="text-lg font-mono text-gray-600 dark:text-gray-400">
                  September 2025
                </p>
              </div>
            </div>

            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <h3 className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-2">
                What's New in v1.0.0
              </h3>
              <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                <li>• Complete fitness tracking dashboard</li>
                <li>• Interactive workout timer and sessions</li>
                <li>• Nutrition and meal logging system</li>
                <li>• Progress charts and analytics</li>
                <li>• Achievement system and gamification</li>
                <li>• Social feed and community features</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}

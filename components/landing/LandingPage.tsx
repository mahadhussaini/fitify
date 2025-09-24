'use client'

import { useState } from 'react'
import LoginForm from '@/components/auth/LoginForm'
import RegisterForm from '@/components/auth/RegisterForm'
import ThemeToggle from '@/components/ui/ThemeToggle'
import { 
  PlayCircleIcon, 
  ChartBarIcon, 
  TrophyIcon, 
  UserGroupIcon,
  DevicePhoneMobileIcon,
  ShieldCheckIcon 
} from '@heroicons/react/24/outline'

export default function LandingPage() {
  const [isLogin, setIsLogin] = useState(true)

  const features = [
    {
      icon: PlayCircleIcon,
      title: 'Video Tutorials',
      description: 'Step-by-step exercise videos with professional trainers'
    },
    {
      icon: ChartBarIcon,
      title: 'Progress Tracking',
      description: 'Detailed analytics and charts to monitor your fitness journey'
    },
    {
      icon: TrophyIcon,
      title: 'Achievements',
      description: 'Unlock badges and reach milestones to stay motivated'
    },
    {
      icon: UserGroupIcon,
      title: 'Personalized Plans',
      description: 'Custom workout routines tailored to your fitness level'
    },
    {
      icon: DevicePhoneMobileIcon,
      title: 'Mobile Optimized',
      description: 'Seamless experience across all your devices'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Secure & Private',
      description: 'Your data is protected with enterprise-grade security'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-50">
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <img src="/logo.svg" alt="Fitify" className="h-8 w-auto" />
          </div>
          <ThemeToggle />
        </div>
      </header>

      <div className="flex min-h-screen">
        {/* Left Side - Features */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary-600 to-purple-700 p-12 text-white">
          <div className="max-w-lg mx-auto my-auto">
            <h1 className="text-4xl font-bold mb-6">
              Transform Your Fitness Journey
            </h1>
            <p className="text-xl mb-8 text-primary-100">
              Join thousands of users who have achieved their fitness goals with personalized workouts, progress tracking, and gamification.
            </p>
            
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <feature.icon className="w-6 h-6 text-primary-200 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg">{feature.title}</h3>
                    <p className="text-primary-100">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Auth Forms */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            {/* Mobile Header */}
            <div className="lg:hidden text-center mb-8">
              <div className="flex items-center justify-center mb-4">
                <img src="/logo.svg" alt="Fitify" className="h-12 w-auto" />
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                Your personal fitness companion
              </p>
            </div>

            {isLogin ? (
              <LoginForm onToggleMode={() => setIsLogin(false)} />
            ) : (
              <RegisterForm onToggleMode={() => setIsLogin(true)} />
            )}
          </div>
        </div>
      </div>

      {/* Mobile Features */}
      <div className="lg:hidden bg-white dark:bg-gray-800 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Why Choose Fitify?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <feature.icon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

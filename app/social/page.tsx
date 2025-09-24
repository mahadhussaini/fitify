'use client'

import { useState } from 'react'
import Layout from '@/components/layout/Layout'
import SocialFeed from '@/components/social/SocialFeed'

export default function SocialPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Social Feed
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Connect with friends, share your achievements, and get inspired by the community.
          </p>
        </div>

        <SocialFeed />
      </div>
    </Layout>
  )
}

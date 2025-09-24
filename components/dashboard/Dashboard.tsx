'use client'

import Layout from '@/components/layout/Layout'
import DashboardHeader from './DashboardHeader'
import StatsOverview from './StatsOverview'
import TodaysWorkout from './TodaysWorkout'
import ProgressChart from './ProgressChart'
import RecentActivity from './RecentActivity'
import DailyGoals from './DailyGoals'
import QuickActions from './QuickActions'

export default function Dashboard() {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <DashboardHeader />

        {/* Stats Overview */}
        <StatsOverview />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-6">
          {/* Left Column - 2/3 width */}
          <div className="xl:col-span-2 space-y-4 sm:space-y-6">
            <TodaysWorkout />
            <ProgressChart />
            <RecentActivity />
          </div>

          {/* Right Column - 1/3 width */}
          <div className="space-y-4 sm:space-y-6">
            <DailyGoals />
            <QuickActions />
          </div>
        </div>
      </div>
    </Layout>
  )
}

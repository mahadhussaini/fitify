import Layout from '@/components/layout/Layout'
import AchievementsDashboard from '@/components/achievements/AchievementsDashboard'

export default function AchievementsPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Achievements
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Celebrate your fitness milestones and unlock rewards for your dedication.
          </p>
        </div>

        <AchievementsDashboard />
      </div>
    </Layout>
  )
}

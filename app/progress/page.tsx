import Layout from '@/components/layout/Layout'
import ProgressDashboard from '@/components/progress/ProgressDashboard'

export default function ProgressPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Progress Tracking
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Monitor your fitness journey with detailed analytics and measurements.
          </p>
        </div>

        <ProgressDashboard />
      </div>
    </Layout>
  )
}

import Layout from '@/components/layout/Layout'
import WorkoutLibrary from '@/components/workouts/WorkoutLibrary'

export default function WorkoutsPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Workout Library
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Discover exercises, browse by category, and create your perfect workout routine.
          </p>
        </div>

        <WorkoutLibrary />
      </div>
    </Layout>
  )
}

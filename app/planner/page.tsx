import Layout from '@/components/layout/Layout'
import WorkoutPlanner from '@/components/planner/WorkoutPlanner'

export default function PlannerPage() {
  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Workout Planner
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            Plan your workouts, schedule sessions, and set reminders to stay on track.
          </p>
        </div>

        <WorkoutPlanner />
      </div>
    </Layout>
  )
}

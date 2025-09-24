import { WorkoutProgram, programDifficulties } from '@/data/programs'
import Button from '@/components/ui/Button'
import {
  ClockIcon,
  UserGroupIcon,
  StarIcon,
  PlayIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline'
import { StarIcon as StarIconSolid } from '@heroicons/react/24/solid'

interface ProgramCardProps {
  program: WorkoutProgram
  featured?: boolean
}

export default function ProgramCard({ program, featured }: ProgramCardProps) {
  const difficulty = programDifficulties.find(d => d.id === program.difficulty)

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'strength':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'cardio':
        return 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200'
      case 'mixed':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      case 'specialty':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'strength':
        return '💪'
      case 'cardio':
        return '❤️'
      case 'mixed':
        return '🏃‍♀️'
      case 'specialty':
        return '🎯'
      default:
        return '🏋️‍♀️'
    }
  }

  return (
    <div className={`card hover:shadow-lg transition-all ${featured ? 'border-2 border-primary-200 dark:border-primary-700' : ''}`}>
      {featured && (
        <div className="flex items-center space-x-1 text-primary-600 dark:text-primary-400 text-sm font-medium mb-3">
          <StarIconSolid className="w-4 h-4" />
          <span>Featured Program</span>
        </div>
      )}

      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-3xl">{getCategoryIcon(program.category)}</div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {program.name}
            </h3>
            <span className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(program.category)}`}>
              {program.category}
            </span>
          </div>
        </div>
        {difficulty && (
          <span className={`px-2 py-1 text-xs rounded-full ${difficulty.color}`}>
            {difficulty.name}
          </span>
        )}
      </div>

      <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
        {program.description}
      </p>

      {/* Program Stats */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <ClockIcon className="w-4 h-4 text-gray-400 mr-1" />
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              {program.estimatedTimePerSession}m
            </span>
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">per session</div>
        </div>
        <div className="text-center">
          <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">
            {program.sessionsPerWeek}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">sessions/week</div>
        </div>
        <div className="text-center">
          <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">
            {program.duration}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">weeks</div>
        </div>
      </div>

      {/* Target Goals */}
      <div className="mb-4">
        <div className="text-sm font-medium text-gray-900 dark:text-white mb-2">
          You'll achieve:
        </div>
        <div className="flex flex-wrap gap-1">
          {program.targetGoals.slice(0, 2).map((goal, index) => (
            <span
              key={index}
              className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
            >
              {goal}
            </span>
          ))}
          {program.targetGoals.length > 2 && (
            <span className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full">
              +{program.targetGoals.length - 2} more
            </span>
          )}
        </div>
      </div>

      {/* Equipment */}
      <div className="mb-6">
        <div className="text-sm font-medium text-gray-900 dark:text-white mb-2">
          Equipment needed:
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {program.equipment.join(', ')}
        </div>
      </div>

      {/* Prerequisites */}
      {program.prerequisites && program.prerequisites.length > 0 && (
        <div className="mb-6 p-3 bg-yellow-50 dark:bg-yellow-900 rounded-lg">
          <div className="flex items-start space-x-2">
            <InformationCircleIcon className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-sm font-medium text-yellow-800 dark:text-yellow-200 mb-1">
                Prerequisites:
              </div>
              <div className="text-sm text-yellow-700 dark:text-yellow-300">
                {program.prerequisites.join(', ')}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <Button className="flex-1">
          <PlayIcon className="w-4 h-4 mr-2" />
          Start Program
        </Button>
        <Button variant="secondary" className="flex-1">
          View Details
        </Button>
      </div>

      {/* Popularity Indicator */}
      {program.popular && (
        <div className="flex items-center justify-center mt-3 text-orange-600 dark:text-orange-400">
          <StarIcon className="w-4 h-4 mr-1" />
          <span className="text-sm font-medium">Popular Choice</span>
        </div>
      )}
    </div>
  )
}

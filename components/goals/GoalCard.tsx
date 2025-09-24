import { Goal, calculateGoalProgress, getUpcomingMilestones, getCompletedMilestones, isGoalOverdue } from '@/data/goals'
import { format, differenceInDays } from 'date-fns'
import {
  PencilIcon,
  TrashIcon,
  CheckCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline'
import { CheckCircleIcon as CheckCircleIconSolid } from '@heroicons/react/24/solid'

interface GoalCardProps {
  goal: Goal
}

export default function GoalCard({ goal }: GoalCardProps) {
  const progress = calculateGoalProgress(goal)
  const daysLeft = differenceInDays(new Date(goal.targetDate), new Date())
  const isOverdue = isGoalOverdue(goal)
  const upcomingMilestones = getUpcomingMilestones(goal)
  const completedMilestones = getCompletedMilestones(goal)

  const getStatusColor = (status: Goal['status']) => {
    switch (status) {
      case 'completed':
        return 'border-green-500 bg-green-50 dark:bg-green-900'
      case 'active':
        return isOverdue ? 'border-red-500 bg-red-50 dark:bg-red-900' : 'border-primary-500 bg-primary-50 dark:bg-primary-900'
      case 'paused':
        return 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900'
      default:
        return 'border-gray-200 dark:border-gray-700'
    }
  }

  const getPriorityColor = (priority: Goal['priority']) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getCategoryIcon = (category: Goal['category']) => {
    switch (category) {
      case 'weight':
        return '⚖️'
      case 'fitness':
        return '🏃‍♂️'
      case 'strength':
        return '💪'
      case 'nutrition':
        return '🥗'
      case 'endurance':
        return '🏃‍♀️'
      case 'flexibility':
        return '🤸‍♀️'
      case 'health':
        return '❤️'
      default:
        return '🎯'
    }
  }

  return (
    <div className={`card border-l-4 ${getStatusColor(goal.status)}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">{getCategoryIcon(goal.category)}</div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {goal.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">
              {goal.category} • {goal.type.replace('_', ' ')}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(goal.priority)}`}>
            {goal.priority}
          </span>
          <button className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            <PencilIcon className="w-4 h-4" />
          </button>
          <button className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400">
            <TrashIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {goal.description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
          {goal.description}
        </p>
      )}

      {/* Progress */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-900 dark:text-white">
            Progress
          </span>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {goal.currentValue.toFixed(1)} / {goal.targetValue} {goal.unit}
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all duration-300 ${
              progress >= 90 ? 'bg-green-500' :
              progress >= 70 ? 'bg-yellow-500' : 'bg-primary-500'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-right mt-1">
          <span className="text-sm font-medium text-gray-900 dark:text-white">
            {progress.toFixed(0)}%
          </span>
        </div>
      </div>

      {/* Timeline */}
      <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-4">
        <span>
          Started {format(new Date(goal.startDate), 'MMM d, yyyy')}
        </span>
        <span className={isOverdue ? 'text-red-600 dark:text-red-400' : ''}>
          {daysLeft > 0 ? `${daysLeft} days left` : daysLeft === 0 ? 'Due today' : `${Math.abs(daysLeft)} days overdue`}
        </span>
      </div>

      {/* Milestones */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-900 dark:text-white">
            Milestones
          </span>
          <span className="text-xs text-gray-600 dark:text-gray-400">
            {completedMilestones.length}/{goal.milestones.length} completed
          </span>
        </div>

        {upcomingMilestones.slice(0, 2).map((milestone) => (
          <div key={milestone.id} className="flex items-center space-x-3 p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="w-6 h-6 border-2 border-gray-300 dark:border-gray-600 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                {milestone.title}
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">
                {milestone.targetValue} {goal.unit}
              </div>
            </div>
          </div>
        ))}

        {completedMilestones.length > 0 && (
          <div className="flex items-center space-x-2 text-sm text-green-600 dark:text-green-400">
            <CheckCircleIconSolid className="w-4 h-4" />
            <span>{completedMilestones.length} milestone{completedMilestones.length !== 1 ? 's' : ''} achieved</span>
          </div>
        )}
      </div>

      {/* Status Indicators */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          {goal.status === 'completed' ? (
            <CheckCircleIconSolid className="w-5 h-5 text-green-600" />
          ) : isOverdue ? (
            <ExclamationTriangleIcon className="w-5 h-5 text-red-600" />
          ) : (
            <ClockIcon className="w-5 h-5 text-primary-600" />
          )}
          <span className={`text-sm font-medium capitalize ${
            goal.status === 'completed' ? 'text-green-600' :
            isOverdue ? 'text-red-600' : 'text-primary-600'
          }`}>
            {goal.status}
            {isOverdue && ' (Overdue)'}
          </span>
        </div>

        <div className="text-xs text-gray-500 dark:text-gray-400">
          Updated {format(new Date(goal.updatedAt), 'MMM d')}
        </div>
      </div>
    </div>
  )
}

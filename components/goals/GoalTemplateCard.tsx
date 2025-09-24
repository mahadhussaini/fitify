import { GoalTemplate } from '@/data/goals'
import Button from '@/components/ui/Button'
import {
  ClockIcon,
  TrophyIcon,
  PlusIcon,
  TagIcon
} from '@heroicons/react/24/outline'

interface GoalTemplateCardProps {
  template: GoalTemplate
}

export default function GoalTemplateCard({ template }: GoalTemplateCardProps) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'weight':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'fitness':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'strength':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'nutrition':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getCategoryIcon = (category: string) => {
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
    <div className="card hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-3xl">{getCategoryIcon(template.category)}</div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {template.name}
            </h3>
            <span className={`px-2 py-1 text-xs rounded-full ${getCategoryColor(template.category)}`}>
              {template.category}
            </span>
          </div>
        </div>
      </div>

      <p className="text-gray-600 dark:text-gray-400 mb-4">
        {template.description}
      </p>

      {/* Goal Details */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center space-x-3">
          <TagIcon className="w-5 h-5 text-primary-600" />
          <span className="text-sm text-gray-900 dark:text-white">
            Target: <strong>{template.defaultTarget} {template.unit}</strong>
          </span>
        </div>

        <div className="flex items-center space-x-3">
          <ClockIcon className="w-5 h-5 text-primary-600" />
          <span className="text-sm text-gray-900 dark:text-white">
            Duration: <strong>{template.duration} days</strong>
          </span>
        </div>

        <div className="flex items-center space-x-3">
          <TrophyIcon className="w-5 h-5 text-primary-600" />
          <span className="text-sm text-gray-900 dark:text-white">
            Milestones: <strong>{template.milestones.length}</strong>
          </span>
        </div>
      </div>

      {/* Milestones Preview */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-900 dark:text-white mb-3">
          Key Milestones
        </h4>
        <div className="space-y-2">
          {template.milestones.slice(0, 3).map((milestone, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                <span className="text-xs font-medium text-primary-600">
                  {index + 1}
                </span>
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900 dark:text-white">
                  {milestone.title}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  {milestone.description}
                </div>
              </div>
              {milestone.reward && (
                <span className="text-sm">{milestone.reward}</span>
              )}
            </div>
          ))}
          {template.milestones.length > 3 && (
            <div className="text-sm text-gray-600 dark:text-gray-400 text-center">
              +{template.milestones.length - 3} more milestones
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <Button className="flex-1">
          <PlusIcon className="w-4 h-4 mr-2" />
          Use Template
        </Button>
        <Button variant="secondary" className="flex-1">
          Preview
        </Button>
      </div>
    </div>
  )
}

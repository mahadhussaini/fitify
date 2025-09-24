import {
  UserGroupIcon,
  UsersIcon,
  AdjustmentsHorizontalIcon
} from '@heroicons/react/24/outline'

interface FeedFiltersProps {
  filter: 'all' | 'friends' | 'following'
  onFilterChange: (filter: 'all' | 'friends' | 'following') => void
}

export default function FeedFilters({ filter, onFilterChange }: FeedFiltersProps) {
  const filters = [
    {
      id: 'all' as const,
      label: 'All Posts',
      icon: UserGroupIcon,
      description: 'See posts from everyone'
    },
    {
      id: 'friends' as const,
      label: 'Friends',
      icon: UsersIcon,
      description: 'Posts from your friends'
    },
    {
      id: 'following' as const,
      label: 'Following',
      icon: UserGroupIcon,
      description: 'People you follow'
    }
  ]

  return (
    <div className="flex items-center justify-between">
      <div className="flex space-x-2">
        {filters.map((filterOption) => (
          <button
            key={filterOption.id}
            onClick={() => onFilterChange(filterOption.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === filterOption.id
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <filterOption.icon className="w-4 h-4" />
            <span>{filterOption.label}</span>
          </button>
        ))}
      </div>

      <button className="flex items-center space-x-2 px-3 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
        <AdjustmentsHorizontalIcon className="w-4 h-4" />
        <span className="text-sm">More Filters</span>
      </button>
    </div>
  )
}

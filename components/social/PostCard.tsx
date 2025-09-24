import { formatDistanceToNow } from 'date-fns'
import {
  HeartIcon,
  ChatBubbleLeftIcon,
  ShareIcon,
  TrophyIcon,
  FireIcon,
  TagIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid'

interface Post {
  id: string
  user: {
    id: string
    name: string
    avatar: string
    level: number
  }
  type: 'workout_completed' | 'achievement_unlocked' | 'goal_progress' | 'meal_shared' | 'milestone_achieved'
  content: string
  media?: {
    type: 'image' | 'chart'
    url?: string
    data?: any
  }
  stats?: {
    duration?: number
    calories?: number
    exercises?: number
    protein?: number
    carbs?: number
    fat?: number
  }
  timestamp: string
  likes: number
  comments: number
  isLiked: boolean
}

interface PostCardProps {
  post: Post
  onLike: () => void
}

export default function PostCard({ post, onLike }: PostCardProps) {
  const getPostTypeIcon = (type: string) => {
    switch (type) {
      case 'workout_completed':
        return <FireIcon className="w-5 h-5 text-orange-500" />
      case 'achievement_unlocked':
        return <TrophyIcon className="w-5 h-5 text-yellow-500" />
      case 'goal_progress':
        return <TagIcon className="w-5 h-5 text-blue-500" />
      case 'meal_shared':
        return <span className="text-lg">🍽️</span>
      case 'milestone_achieved':
        return <TrophyIcon className="w-5 h-5 text-purple-500" />
      default:
        return <span className="text-lg">💪</span>
    }
  }

  const getPostTypeLabel = (type: string) => {
    switch (type) {
      case 'workout_completed':
        return 'Completed Workout'
      case 'achievement_unlocked':
        return 'Achievement Unlocked'
      case 'goal_progress':
        return 'Goal Progress'
      case 'meal_shared':
        return 'Shared Meal'
      case 'milestone_achieved':
        return 'Milestone Reached'
      default:
        return 'Post'
    }
  }

  return (
    <div className="card">
      {/* Post Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
            <span className="text-white font-medium text-sm">
              {post.user.avatar}
            </span>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-medium text-gray-900 dark:text-white">
                {post.user.name}
              </span>
              <span className="text-xs bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 px-2 py-1 rounded-full">
                Level {post.user.level}
              </span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
              {getPostTypeIcon(post.type)}
              <span>{getPostTypeLabel(post.type)}</span>
              <span>•</span>
              <span>{formatDistanceToNow(new Date(post.timestamp), { addSuffix: true })}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Post Content */}
      <div className="mb-3">
        <p className="text-gray-900 dark:text-white">
          {post.content}
        </p>
      </div>

      {/* Media */}
      {post.media && (
        <div className="mb-3">
          {post.media.type === 'image' && post.media.url && (
            <img
              src={post.media.url}
              alt="Post media"
              className="w-full h-48 object-cover rounded-lg"
            />
          )}
          {post.media.type === 'chart' && post.media.data && (
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">Progress</span>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {Math.round((post.media.data.current / post.media.data.goal) * 100)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-primary-500 h-2 rounded-full"
                  style={{ width: `${(post.media.data.current / post.media.data.goal) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Stats */}
      {post.stats && (
        <div className="mb-3 flex flex-wrap gap-2">
          {post.stats.duration && (
            <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full">
              {post.stats.duration} min
            </span>
          )}
          {post.stats.calories && (
            <span className="text-xs bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-2 py-1 rounded-full">
              {post.stats.calories} cal
            </span>
          )}
          {post.stats.exercises && (
            <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full">
              {post.stats.exercises} exercises
            </span>
          )}
          {post.stats.protein && (
            <span className="text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded-full">
              {post.stats.protein}g protein
            </span>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-6">
          <button
            onClick={onLike}
            className={`flex items-center space-x-1 text-sm transition-colors ${
              post.isLiked
                ? 'text-red-600 dark:text-red-400'
                : 'text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400'
            }`}
          >
            {post.isLiked ? (
              <HeartIconSolid className="w-5 h-5" />
            ) : (
              <HeartIcon className="w-5 h-5" />
            )}
            <span>{post.likes}</span>
          </button>

          <button className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
            <ChatBubbleLeftIcon className="w-5 h-5" />
            <span>{post.comments}</span>
          </button>

          <button className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
            <ShareIcon className="w-5 h-5" />
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  )
}

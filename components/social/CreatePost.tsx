'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'
import {
  PhotoIcon,
  ChartBarIcon,
  TrophyIcon,
  FireIcon
} from '@heroicons/react/24/outline'

interface CreatePostProps {
  onPost: (post: any) => void
}

export default function CreatePost({ onPost }: CreatePostProps) {
  const [content, setContent] = useState('')
  const [postType, setPostType] = useState<'general' | 'workout' | 'achievement' | 'goal'>('general')
  const [isExpanded, setIsExpanded] = useState(false)

  const quickPostTypes = [
    {
      type: 'workout' as const,
      icon: FireIcon,
      label: 'Share Workout',
      placeholder: 'Share your workout results...'
    },
    {
      type: 'achievement' as const,
      icon: TrophyIcon,
      label: 'Achievement',
      placeholder: 'Celebrate your achievement...'
    },
    {
      type: 'goal' as const,
      icon: ChartBarIcon,
      label: 'Goal Update',
      placeholder: 'Update your progress...'
    }
  ]

  const handleSubmit = () => {
    if (!content.trim()) return

    const newPost = {
      type: postType === 'workout' ? 'workout_completed' :
            postType === 'achievement' ? 'achievement_unlocked' :
            postType === 'goal' ? 'goal_progress' : 'workout_completed',
      content: content.trim()
    }

    onPost(newPost)
    setContent('')
    setIsExpanded(false)
    setPostType('general')
  }

  return (
    <div className="card">
      {!isExpanded ? (
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
            <span className="text-white font-medium text-sm">DU</span>
          </div>
          <button
            onClick={() => setIsExpanded(true)}
            className="flex-1 text-left p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-primary-500 transition-colors text-gray-500 dark:text-gray-400"
          >
            What's on your mind? Share your fitness journey...
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Post Type Selector */}
          <div className="flex space-x-2">
            {quickPostTypes.map((type) => (
              <button
                key={type.type}
                onClick={() => setPostType(type.type)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                  postType === type.type
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                <type.icon className="w-4 h-4" />
                <span>{type.label}</span>
              </button>
            ))}
          </div>

          {/* Content Input */}
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={
              postType === 'workout' ? 'Share your workout results...' :
              postType === 'achievement' ? 'Celebrate your achievement...' :
              postType === 'goal' ? 'Update your progress...' :
              'Share your fitness journey...'
            }
            className="input-field resize-none"
            rows={3}
          />

          {/* Media Upload Options */}
          <div className="flex items-center justify-between">
            <div className="flex space-x-2">
              <button className="flex items-center space-x-1 p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                <PhotoIcon className="w-5 h-5" />
                <span className="text-sm">Photo</span>
              </button>
              <button className="flex items-center space-x-1 p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                <ChartBarIcon className="w-5 h-5" />
                <span className="text-sm">Progress</span>
              </button>
            </div>

            <div className="flex space-x-2">
              <Button
                variant="secondary"
                onClick={() => {
                  setIsExpanded(false)
                  setContent('')
                  setPostType('general')
                }}
              >
                Cancel
              </Button>
              <Button onClick={handleSubmit} disabled={!content.trim()}>
                Post
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

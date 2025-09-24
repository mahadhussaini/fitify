'use client'

import { useState } from 'react'
import PostCard from './PostCard'
import CreatePost from './CreatePost'
import FeedFilters from './FeedFilters'

// Mock social feed data
const mockPosts = [
  {
    id: '1',
    user: {
      id: '2',
      name: 'Sarah Chen',
      avatar: 'SC',
      level: 9
    },
    type: 'workout_completed',
    content: 'Just crushed my HIIT session! 30 minutes of pure intensity 🔥',
    media: {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    stats: {
      duration: 30,
      calories: 320,
      exercises: 8
    },
    timestamp: '2024-01-15T14:30:00Z',
    likes: 12,
    comments: 3,
    isLiked: false
  },
  {
    id: '2',
    user: {
      id: '3',
      name: 'Mike Rodriguez',
      avatar: 'MR',
      level: 6
    },
    type: 'achievement_unlocked',
    content: 'Finally hit my 10K steps goal for the week! 🏃‍♂️ The consistency is paying off!',
    timestamp: '2024-01-15T12:15:00Z',
    likes: 8,
    comments: 2,
    isLiked: true
  },
  {
    id: '3',
    user: {
      id: '4',
      name: 'Emma Wilson',
      avatar: 'EW',
      level: 5
    },
    type: 'goal_progress',
    content: 'Halfway to my weight loss goal! Lost 2.5kg in the first month. Feeling motivated! 💪',
    media: {
      type: 'chart',
      data: {
        before: 70,
        current: 67.5,
        goal: 65
      }
    },
    timestamp: '2024-01-15T10:45:00Z',
    likes: 15,
    comments: 5,
    isLiked: false
  },
  {
    id: '4',
    user: {
      id: '5',
      name: 'David Kim',
      avatar: 'DK',
      level: 5
    },
    type: 'meal_shared',
    content: 'Post-workout recovery meal: Grilled chicken breast, sweet potato, and broccoli. Fueling up for gains! 🥩🥔🥦',
    media: {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    stats: {
      calories: 450,
      protein: 35,
      carbs: 45,
      fat: 12
    },
    timestamp: '2024-01-15T08:20:00Z',
    likes: 6,
    comments: 1,
    isLiked: false
  },
  {
    id: '5',
    user: {
      id: '1',
      name: 'Demo User',
      avatar: 'DU',
      level: 3
    },
    type: 'milestone_achieved',
    content: 'Reached 5 workout streak! The daily grind is becoming a habit. What keeps you motivated? 🤔',
    timestamp: '2024-01-14T19:30:00Z',
    likes: 9,
    comments: 4,
    isLiked: false
  }
]

export default function SocialFeed() {
  const [posts, setPosts] = useState(mockPosts)
  const [filter, setFilter] = useState<'all' | 'friends' | 'following'>('all')

  const handleLike = (postId: string) => {
    setPosts(prevPosts =>
      prevPosts.map(post =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1
            }
          : post
      )
    )
  }

  const handleNewPost = (newPost: any) => {
    const post = {
      id: Date.now().toString(),
      user: {
        id: '1',
        name: 'Demo User',
        avatar: 'DU',
        level: 3
      },
      ...newPost,
      likes: 0,
      comments: 0,
      isLiked: false,
      timestamp: new Date().toISOString()
    }
    setPosts(prevPosts => [post, ...prevPosts])
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Create Post */}
      <CreatePost onPost={handleNewPost} />

      {/* Feed Filters */}
      <FeedFilters filter={filter} onFilterChange={setFilter} />

      {/* Posts Feed */}
      <div className="space-y-4">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post as any}
            onLike={() => handleLike(post.id)}
          />
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <button className="btn-secondary">
          Load More Posts
        </button>
      </div>

      {/* Community Stats */}
      <div className="card bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900 dark:to-purple-900">
        <div className="text-center">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Join the Community
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Connect with fitness enthusiasts, share your journey, and stay motivated together.
          </p>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-primary-600">1,247</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Active Members</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary-600">8,432</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Workouts Shared</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary-600">15,621</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Achievements</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

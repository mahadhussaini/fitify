'use client'

import { useState } from 'react'
import { sampleGoals, calculateGoalProgress, getUpcomingMilestones, getCompletedMilestones, isGoalOverdue } from '@/data/goals'
import { format, differenceInDays } from 'date-fns'
import GoalCard from './GoalCard'
import {
  PlusIcon,
  FunnelIcon
} from '@heroicons/react/24/outline'

export default function ActiveGoals() {
  const [filter, setFilter] = useState<'all' | 'active' | 'completed' | 'overdue'>('all')
  const [sortBy, setSortBy] = useState<'progress' | 'deadline' | 'priority'>('progress')

  const filteredGoals = sampleGoals.filter(goal => {
    switch (filter) {
      case 'active':
        return goal.status === 'active'
      case 'completed':
        return goal.status === 'completed'
      case 'overdue':
        return isGoalOverdue(goal)
      default:
        return true
    }
  }).sort((a, b) => {
    switch (sortBy) {
      case 'progress':
        return calculateGoalProgress(b) - calculateGoalProgress(a)
      case 'deadline':
        return new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime()
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 }
        return priorityOrder[b.priority] - priorityOrder[a.priority]
      default:
        return 0
    }
  })

  const totalGoals = sampleGoals.length
  const activeGoals = sampleGoals.filter(g => g.status === 'active').length
  const completedGoals = sampleGoals.filter(g => g.status === 'completed').length
  const overdueGoals = sampleGoals.filter(g => isGoalOverdue(g)).length

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            My Goals
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Track your progress and achieve your fitness milestones
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{activeGoals}</div>
            <div className="text-xs text-gray-500">Active</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{completedGoals}</div>
            <div className="text-xs text-gray-500">Completed</div>
          </div>
          {overdueGoals > 0 && (
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{overdueGoals}</div>
              <div className="text-xs text-gray-500">Overdue</div>
            </div>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between">
        <div className="flex space-x-2">
          {['all', 'active', 'completed', 'overdue'].map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType as any)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors capitalize ${
                filter === filterType
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {filterType}
              {filterType !== 'all' && (
                <span className="ml-1">
                  ({filterType === 'active' ? activeGoals :
                    filterType === 'completed' ? completedGoals :
                    filterType === 'overdue' ? overdueGoals : totalGoals})
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600 dark:text-gray-400">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 bg-white dark:bg-gray-700"
          >
            <option value="progress">Progress</option>
            <option value="deadline">Deadline</option>
            <option value="priority">Priority</option>
          </select>
        </div>
      </div>

      {/* Goals Grid */}
      {filteredGoals.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredGoals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-4xl mb-4">🎯</div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No goals found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {filter === 'all' ? 'Start by creating your first goal!' : `No ${filter} goals yet.`}
          </p>
          {filter === 'all' && (
            <button className="btn-primary">
              <PlusIcon className="w-4 h-4 mr-2" />
              Create Goal
            </button>
          )}
        </div>
      )}

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-primary-500 transition-colors">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                <PlusIcon className="w-5 h-5 text-primary-600" />
              </div>
              <div className="text-left">
                <div className="font-medium text-gray-900 dark:text-white">Create Goal</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Set a new fitness goal</div>
              </div>
            </div>
          </button>

          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-green-500 transition-colors">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                <div className="w-5 h-5 text-green-600">📋</div>
              </div>
              <div className="text-left">
                <div className="font-medium text-gray-900 dark:text-white">Browse Templates</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Use pre-built goals</div>
              </div>
            </div>
          </button>

          <button className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-purple-500 transition-colors">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                <div className="w-5 h-5 text-purple-600">📊</div>
              </div>
              <div className="text-left">
                <div className="font-medium text-gray-900 dark:text-white">View Progress</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Check goal analytics</div>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}

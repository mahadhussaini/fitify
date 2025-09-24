'use client'

import { useState } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { getProgressDataForChart, sampleProgressEntries } from '@/data/progress'
import { exercises } from '@/data/exercises'
import { format } from 'date-fns'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import {
  PlusIcon,
  ChevronDownIcon
} from '@heroicons/react/24/outline'
// Menu components temporarily disabled due to import issues
import { cn } from '@/lib/utils'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

export default function PerformanceTab() {
  const [showAddEntry, setShowAddEntry] = useState(false)
  const [selectedExercise, setSelectedExercise] = useState('')
  const [newPerformance, setNewPerformance] = useState('')
  const [newDate, setNewDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [newNotes, setNewNotes] = useState('')
  const [selectedExerciseId, setSelectedExerciseId] = useState('3') // Bench Press by default

  const selectedExerciseData = exercises.find(e => e.id === selectedExerciseId)
  const performanceData = getProgressDataForChart('exercise-performance', selectedExerciseId)

  const chartData = {
    labels: performanceData.map(d => format(new Date(d.date), 'MMM d')),
    datasets: [
      {
        label: `${selectedExerciseData?.name} (lbs)`,
        data: performanceData.map(d => d.value),
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgb(34, 197, 94)',
        pointBorderColor: 'white',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(17, 24, 39, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
        callbacks: {
          afterBody: (context: any) => {
            const dataIndex = context[0].dataIndex
            const entry = performanceData[dataIndex]
            return entry.notes ? `\n${entry.notes}` : ''
          }
        }
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
      },
      y: {
        grid: {
          color: 'rgba(107, 114, 128, 0.1)',
        },
        border: {
          display: false,
        },
        ticks: {
          callback: (value: any) => `${value} lbs`
        }
      },
    },
  }

  const handleAddEntry = () => {
    if (!newPerformance || !selectedExercise) return

    // In a real app, this would save to backend
    console.log('Adding performance entry:', {
      exerciseId: selectedExercise,
      performance: parseFloat(newPerformance),
      date: newDate,
      notes: newNotes
    })

    setShowAddEntry(false)
    setNewPerformance('')
    setNewNotes('')
    alert('Performance entry added successfully!')
  }

  const getExercisePerformance = (exerciseId: string) => {
    return sampleProgressEntries
      .filter(entry => entry.type === 'exercise-performance' && entry.exerciseId === exerciseId)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  }

  const getPersonalRecords = () => {
    const records: { [key: string]: any } = {}

    sampleProgressEntries
      .filter(entry => entry.type === 'exercise-performance')
      .forEach(entry => {
        if (!entry.exerciseId) return

        const exercise = exercises.find(e => e.id === entry.exerciseId)
        if (!exercise) return

        if (!records[entry.exerciseId] || entry.value > records[entry.exerciseId].value) {
          records[entry.exerciseId] = {
            exercise,
            value: entry.value,
            date: entry.date,
            unit: entry.unit
          }
        }
      })

    return Object.values(records)
  }

  const personalRecords = getPersonalRecords()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Exercise Performance
          </h2>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Track your strength gains and personal records
          </p>
        </div>
        <Button
          onClick={() => setShowAddEntry(true)}
          leftIcon={<PlusIcon className="w-4 h-4" />}
        >
          Add Performance
        </Button>
      </div>

      {/* Personal Records */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Personal Records 🏆
        </h3>
        {personalRecords.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {personalRecords.map((record: any) => (
              <div key={record.exercise.id} className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900 dark:to-orange-900 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-yellow-600 dark:text-yellow-400">🏆</span>
                  <span className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                    Personal Record
                  </span>
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {record.value} {record.unit}
                </div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">
                  {record.exercise.name}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  Set on {format(new Date(record.date), 'MMM d, yyyy')}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-gray-400 dark:bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-xl">📈</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              No personal records yet. Start tracking your performance!
            </p>
          </div>
        )}
      </div>

      {/* Performance Chart */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {selectedExerciseData?.name} Performance
          </h3>

          <select
            value={selectedExerciseId}
            onChange={(e) => setSelectedExerciseId(e.target.value)}
            className="px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 border-0 focus:ring-2 focus:ring-primary-500"
          >
            {exercises
              .filter(exercise => getExercisePerformance(exercise.id).length > 0)
              .map((exercise) => (
              <option key={exercise.id} value={exercise.id}>
                {exercise.name}
              </option>
            ))}
          </select>
        </div>

        {performanceData.length > 0 ? (
          <div className="h-80">
            <Line data={chartData} options={chartOptions} />
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-12 h-12 bg-gray-400 dark:bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-xl">📈</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No performance data
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Start tracking your {selectedExerciseData?.name} performance
            </p>
            <Button onClick={() => setShowAddEntry(true)}>
              Add First Entry
            </Button>
          </div>
        )}
      </div>

      {/* Performance History */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Performance History
        </h3>
        <div className="space-y-4">
          {exercises.map((exercise) => {
            const performances = getExercisePerformance(exercise.id)
            if (performances.length === 0) return null

            const latest = performances[0]
            const previous = performances[1]
            const change = previous ? latest.value - previous.value : 0

            return (
              <div key={exercise.id} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-b-0 last:pb-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900 dark:text-white">
                    {exercise.name}
                  </h4>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {latest.value} {latest.unit}
                    </span>
                    {change !== 0 && (
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        change > 0
                          ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                          : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                      }`}>
                        {change > 0 ? '+' : ''}{change} {latest.unit}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {performances.slice(0, 5).map((performance) => (
                    <div
                      key={performance.id}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm"
                    >
                      <span className="font-medium">{performance.value}{performance.unit}</span>
                      <span className="text-gray-500 dark:text-gray-400 ml-2">
                        {format(new Date(performance.date), 'MMM d')}
                      </span>
                    </div>
                  ))}
                  {performances.length > 5 && (
                    <div className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm text-gray-500 dark:text-gray-400">
                      +{performances.length - 5} more
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Add Entry Modal */}
      {showAddEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Add Performance Entry
              </h3>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Exercise
                </label>
                <select
                  value={selectedExercise}
                  onChange={(e) => setSelectedExercise(e.target.value)}
                  className="input-field"
                  required
                >
                  <option value="">Select exercise</option>
                  {exercises.map((exercise) => (
                    <option key={exercise.id} value={exercise.id}>
                      {exercise.name}
                    </option>
                  ))}
                </select>
              </div>

              <Input
                label="Performance (weight/reps)"
                type="number"
                step="0.5"
                value={newPerformance}
                onChange={(e) => setNewPerformance(e.target.value)}
                placeholder="e.g., 185 (for weight) or 12 (for reps)"
                required
              />

              <Input
                label="Date"
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                required
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Notes (Optional)
                </label>
                <textarea
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="How did it feel? Any observations?"
                  rows={3}
                  className="input-field resize-none"
                />
              </div>
            </div>

            <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-end space-x-3">
              <Button
                variant="secondary"
                onClick={() => setShowAddEntry(false)}
              >
                Cancel
              </Button>
              <Button onClick={handleAddEntry}>
                Add Entry
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

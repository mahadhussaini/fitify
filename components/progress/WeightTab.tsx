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
import { getProgressDataForChart, getLatestWeight, sampleProgressEntries } from '@/data/progress'
import { format } from 'date-fns'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import {
  PlusIcon,
  ScaleIcon,
  CalendarIcon
} from '@heroicons/react/24/outline'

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

export default function WeightTab() {
  const [showAddEntry, setShowAddEntry] = useState(false)
  const [newWeight, setNewWeight] = useState('')
  const [newDate, setNewDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [newNotes, setNewNotes] = useState('')
  const [timeframe, setTimeframe] = useState<'1M' | '3M' | '6M' | '1Y'>('3M')

  const weightData = getProgressDataForChart('weight')
  const latestWeight = getLatestWeight()

  // Filter data based on timeframe
  const filteredData = weightData.filter(entry => {
    const entryDate = new Date(entry.date)
    const now = new Date()
    const daysDiff = (now.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24)

    switch (timeframe) {
      case '1M': return daysDiff <= 30
      case '3M': return daysDiff <= 90
      case '6M': return daysDiff <= 180
      case '1Y': return daysDiff <= 365
      default: return true
    }
  })

  const chartData = {
    labels: filteredData.map(d => format(new Date(d.date), 'MMM d')),
    datasets: [
      {
        label: 'Weight (lbs)',
        data: filteredData.map(d => d.value),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgb(59, 130, 246)',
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
            const entry = filteredData[dataIndex]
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
    elements: {
      point: {
        hoverBorderWidth: 3,
      },
    },
  }

  const handleAddEntry = () => {
    if (!newWeight) return

    // In a real app, this would save to backend
    console.log('Adding weight entry:', {
      weight: parseFloat(newWeight),
      date: newDate,
      notes: newNotes
    })

    setShowAddEntry(false)
    setNewWeight('')
    setNewNotes('')
    alert('Weight entry added successfully!')
  }

  const calculateChange = () => {
    if (filteredData.length < 2) return null

    const first = filteredData[0].value
    const last = filteredData[filteredData.length - 1].value
    const change = last - first

    return {
      value: Math.abs(change),
      direction: change > 0 ? 'up' : 'down',
      percentage: Math.abs((change / first) * 100)
    }
  }

  const change = calculateChange()

  return (
    <div className="space-y-6">
      {/* Header with Add Button */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Weight Tracking
          </h2>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Monitor your weight progress over time
          </p>
        </div>
        <Button
          onClick={() => setShowAddEntry(true)}
          leftIcon={<PlusIcon className="w-4 h-4" />}
        >
          Add Entry
        </Button>
      </div>

      {/* Current Weight & Change */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <ScaleIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Current Weight
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {latestWeight ? `${latestWeight.value} lbs` : 'Not logged'}
              </p>
              {latestWeight && (
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {format(new Date(latestWeight.date), 'MMM d, yyyy')}
                </p>
              )}
            </div>
          </div>
        </div>

        {change && (
          <div className="card">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${
                change.direction === 'down'
                  ? 'bg-green-100 dark:bg-green-900'
                  : 'bg-red-100 dark:bg-red-900'
              }`}>
                <span className="text-2xl">
                  {change.direction === 'down' ? '📉' : '📈'}
                </span>
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {change.direction === 'down' ? 'Weight Loss' : 'Weight Gain'}
                </p>
                <p className={`text-2xl font-bold ${
                  change.direction === 'down'
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-red-600 dark:text-red-400'
                }`}>
                  {change.value.toFixed(1)} lbs
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {change.percentage.toFixed(1)}% change
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <CalendarIcon className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Total Entries
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {weightData.length}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Since {weightData.length > 0 ? format(new Date(weightData[0].date), 'MMM yyyy') : 'start'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Timeframe Selector */}
      <div className="flex items-center space-x-2">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Timeframe:
        </span>
        {['1M', '3M', '6M', '1Y'].map((period) => (
          <button
            key={period}
            onClick={() => setTimeframe(period as any)}
            className={`px-3 py-1 text-sm rounded-lg transition-colors ${
              timeframe === period
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {period}
          </button>
        ))}
      </div>

      {/* Weight Chart */}
      <div className="card">
        <div className="h-80">
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Weight History Table */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Weight History
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-2 px-4 font-medium text-gray-900 dark:text-white">
                  Date
                </th>
                <th className="text-left py-2 px-4 font-medium text-gray-900 dark:text-white">
                  Weight
                </th>
                <th className="text-left py-2 px-4 font-medium text-gray-900 dark:text-white">
                  Change
                </th>
                <th className="text-left py-2 px-4 font-medium text-gray-900 dark:text-white">
                  Notes
                </th>
              </tr>
            </thead>
            <tbody>
              {weightData.slice().reverse().map((entry, index) => {
                const previousEntry = weightData[weightData.length - 1 - index - 1]
                const change = previousEntry ? entry.value - previousEntry.value : 0

                return (
                  <tr key={entry.date} className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-3 px-4 text-gray-900 dark:text-white">
                      {format(new Date(entry.date), 'MMM d, yyyy')}
                    </td>
                    <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">
                      {entry.value} lbs
                    </td>
                    <td className="py-3 px-4">
                      {index < weightData.length - 1 && (
                        <span className={`flex items-center ${
                          change < 0 ? 'text-green-600' : change > 0 ? 'text-red-600' : 'text-gray-500'
                        }`}>
                          {change !== 0 && (
                            <span className="mr-1">
                              {change < 0 ? '📉' : '📈'}
                            </span>
                          )}
                          {change === 0 ? '-' : `${change > 0 ? '+' : ''}${change.toFixed(1)} lbs`}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                      {entry.notes || '-'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Entry Modal */}
      {showAddEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Add Weight Entry
              </h3>
            </div>

            <div className="p-6 space-y-4">
              <Input
                label="Weight (lbs)"
                type="number"
                step="0.1"
                value={newWeight}
                onChange={(e) => setNewWeight(e.target.value)}
                placeholder="Enter your weight"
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
                  placeholder="How did you feel? Any observations?"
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

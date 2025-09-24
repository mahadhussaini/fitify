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
import { getProgressDataForChart, bodyMeasurementParts, sampleProgressEntries } from '@/data/progress'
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

export default function MeasurementsTab() {
  const [showAddEntry, setShowAddEntry] = useState(false)
  const [selectedBodyPart, setSelectedBodyPart] = useState('')
  const [newMeasurement, setNewMeasurement] = useState('')
  const [newDate, setNewDate] = useState(format(new Date(), 'yyyy-MM-dd'))
  const [newNotes, setNewNotes] = useState('')
  const [selectedPart, setSelectedPart] = useState('waist')

  const selectedPartData = bodyMeasurementParts.find(p => p.id === selectedPart)
  const measurementData = getProgressDataForChart('body-measurement', undefined, selectedPart)

  const chartData = {
    labels: measurementData.map(d => format(new Date(d.date), 'MMM d')),
    datasets: [
      {
        label: `${selectedPartData?.name} (${selectedPartData?.unit})`,
        data: measurementData.map(d => d.value),
        borderColor: 'rgb(147, 51, 234)',
        backgroundColor: 'rgba(147, 51, 234, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'rgb(147, 51, 234)',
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
            const entry = measurementData[dataIndex]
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
          callback: (value: any) => `${value}"`
        }
      },
    },
  }

  const handleAddEntry = () => {
    if (!newMeasurement || !selectedBodyPart) return

    // In a real app, this would save to backend
    console.log('Adding measurement entry:', {
      bodyPart: selectedBodyPart,
      measurement: parseFloat(newMeasurement),
      date: newDate,
      notes: newNotes
    })

    setShowAddEntry(false)
    setNewMeasurement('')
    setNewNotes('')
    alert('Measurement added successfully!')
  }

  const getLatestMeasurement = (bodyPart: string) => {
    const measurements = sampleProgressEntries
      .filter(entry => entry.type === 'body-measurement' && entry.bodyPart === bodyPart)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    return measurements[0] || null
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Body Measurements
          </h2>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Track changes in your body composition
          </p>
        </div>
        <Button
          onClick={() => setShowAddEntry(true)}
          leftIcon={<PlusIcon className="w-4 h-4" />}
        >
          Add Measurement
        </Button>
      </div>

      {/* Current Measurements Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {bodyMeasurementParts.map((part) => {
          const latest = getLatestMeasurement(part.id)
          return (
            <div
              key={part.id}
              className={cn(
                'card text-center cursor-pointer transition-all',
                selectedPart === part.id && 'ring-2 ring-primary-500'
              )}
              onClick={() => setSelectedPart(part.id)}
            >
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {latest ? `${latest.value}"` : '--'}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                {part.name}
              </div>
              {latest && (
                <div className="text-xs text-gray-500 dark:text-gray-500">
                  {format(new Date(latest.date), 'MMM d')}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Measurement Chart */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {selectedPartData?.name} Progress
          </h3>

          <select
            value={selectedPart}
            onChange={(e) => setSelectedPart(e.target.value)}
            className="px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 border-0 focus:ring-2 focus:ring-primary-500"
          >
            {bodyMeasurementParts.map((part) => (
              <option key={part.id} value={part.id}>
                {part.name}
              </option>
            ))}
          </select>
        </div>

        {measurementData.length > 0 ? (
          <div className="h-80">
            <Line data={chartData} options={chartOptions} />
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-12 h-12 bg-gray-400 dark:bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-xl">📏</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No measurements yet
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Start tracking your {selectedPartData?.name.toLowerCase()} measurements
            </p>
            <Button onClick={() => setShowAddEntry(true)}>
              Add First Measurement
            </Button>
          </div>
        )}
      </div>

      {/* Measurement History */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Measurement History
        </h3>
        <div className="space-y-4">
          {bodyMeasurementParts.map((part) => {
            const measurements = sampleProgressEntries
              .filter(entry => entry.type === 'body-measurement' && entry.bodyPart === part.id)
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

            if (measurements.length === 0) return null

            return (
              <div key={part.id} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-b-0 last:pb-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900 dark:text-white capitalize">
                    {part.name}
                  </h4>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Latest: {measurements[0].value}"
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {measurements.slice(0, 5).map((measurement) => (
                    <div
                      key={measurement.id}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm"
                    >
                      <span className="font-medium">{measurement.value}"</span>
                      <span className="text-gray-500 dark:text-gray-400 ml-2">
                        {format(new Date(measurement.date), 'MMM d')}
                      </span>
                    </div>
                  ))}
                  {measurements.length > 5 && (
                    <div className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm text-gray-500 dark:text-gray-400">
                      +{measurements.length - 5} more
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
                Add Body Measurement
              </h3>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Body Part
                </label>
                <select
                  value={selectedBodyPart}
                  onChange={(e) => setSelectedBodyPart(e.target.value)}
                  className="input-field"
                  required
                >
                  <option value="">Select body part</option>
                  {bodyMeasurementParts.map((part) => (
                    <option key={part.id} value={part.id}>
                      {part.name}
                    </option>
                  ))}
                </select>
              </div>

              <Input
                label="Measurement (inches)"
                type="number"
                step="0.1"
                value={newMeasurement}
                onChange={(e) => setNewMeasurement(e.target.value)}
                placeholder="Enter measurement in inches"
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
                  placeholder="Any observations or notes?"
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
                Add Measurement
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

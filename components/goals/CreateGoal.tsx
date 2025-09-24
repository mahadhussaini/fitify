'use client'

import { useState } from 'react'
import { goalTemplates, GoalCategory, GoalType } from '@/data/goals'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import {
  PlusIcon,
  DocumentIcon,
  LightBulbIcon
} from '@heroicons/react/24/outline'

export default function CreateGoal() {
  const [useTemplate, setUseTemplate] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState('')
  const [customGoal, setCustomGoal] = useState({
    title: '',
    description: '',
    category: 'fitness' as GoalCategory,
    type: 'workout_frequency' as GoalType,
    targetValue: 1,
    unit: '',
    startDate: new Date().toISOString().split('T')[0],
    targetDate: '',
    priority: 'medium' as 'low' | 'medium' | 'high'
  })

  const categories = [
    { id: 'fitness', name: 'Fitness', icon: '🏃‍♂️' },
    { id: 'weight', name: 'Weight', icon: '⚖️' },
    { id: 'strength', name: 'Strength', icon: '💪' },
    { id: 'nutrition', name: 'Nutrition', icon: '🥗' },
    { id: 'endurance', name: 'Endurance', icon: '🏃‍♀️' },
    { id: 'flexibility', name: 'Flexibility', icon: '🤸‍♀️' },
    { id: 'health', name: 'Health', icon: '❤️' }
  ]

  const types = [
    { id: 'weight_loss', name: 'Weight Loss', unit: 'kg' },
    { id: 'weight_gain', name: 'Weight Gain', unit: 'kg' },
    { id: 'muscle_gain', name: 'Muscle Gain', unit: 'kg' },
    { id: 'strength_increase', name: 'Strength Increase', unit: 'lbs' },
    { id: 'endurance_improvement', name: 'Endurance Improvement', unit: 'minutes' },
    { id: 'flexibility_improvement', name: 'Flexibility Improvement', unit: 'sessions' },
    { id: 'workout_frequency', name: 'Workout Frequency', unit: 'workouts' },
    { id: 'calorie_intake', name: 'Calorie Intake', unit: 'calories' },
    { id: 'protein_intake', name: 'Protein Intake', unit: 'g' },
    { id: 'steps_per_day', name: 'Steps per Day', unit: 'steps' },
    { id: 'sleep_hours', name: 'Sleep Hours', unit: 'hours' },
    { id: 'water_intake', name: 'Water Intake', unit: 'ml' }
  ]

  const handleTemplateSelect = (templateId: string) => {
    const template = goalTemplates.find(t => t.id === templateId)
    if (template) {
      setCustomGoal({
        title: template.name,
        description: template.description,
        category: template.category,
        type: template.type,
        targetValue: template.defaultTarget,
        unit: template.unit,
        startDate: new Date().toISOString().split('T')[0],
        targetDate: new Date(Date.now() + template.duration * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        priority: 'medium'
      })
    }
    setSelectedTemplate(templateId)
  }

  const handleCustomGoalChange = (field: string, value: any) => {
    setCustomGoal(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    const goalData = useTemplate && selectedTemplate ?
      { ...customGoal, templateId: selectedTemplate } :
      customGoal

    console.log('Creating goal:', goalData)
    // In a real app, this would save to backend
    alert('Goal created successfully!')
  }

  return (
    <div className="space-y-6">
      {/* Template vs Custom Toggle */}
      <div className="flex space-x-2">
        <button
          onClick={() => setUseTemplate(false)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            !useTemplate
              ? 'bg-primary-600 text-white'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          <LightBulbIcon className="w-4 h-4" />
          <span>Custom Goal</span>
        </button>
        <button
          onClick={() => setUseTemplate(true)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            useTemplate
              ? 'bg-primary-600 text-white'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          <DocumentIcon className="w-4 h-4" />
          <span>Use Template</span>
        </button>
      </div>

      {useTemplate ? (
        /* Template Selection */
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Choose a Goal Template
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {goalTemplates.map((template) => (
              <div
                key={template.id}
                onClick={() => handleTemplateSelect(template.id)}
                className={`card cursor-pointer transition-all ${
                  selectedTemplate === template.id
                    ? 'ring-2 ring-primary-500 border-primary-500'
                    : 'hover:shadow-lg'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {template.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {template.category} • {template.duration} weeks
                    </p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    template.category === 'weight' ? 'bg-blue-100 text-blue-800' :
                    template.category === 'fitness' ? 'bg-green-100 text-green-800' :
                    template.category === 'strength' ? 'bg-red-100 text-red-800' :
                    'bg-purple-100 text-purple-800'
                  }`}>
                    {template.category}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {template.description}
                </p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-900 dark:text-white">
                    Target: {template.defaultTarget} {template.unit}
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">
                    {template.milestones.length} milestones
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Custom Goal Form */
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Create Custom Goal
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Goal Title"
              value={customGoal.title}
              onChange={(e) => handleCustomGoalChange('title', e.target.value)}
              placeholder="e.g., Lose 5kg in 3 months"
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Category
              </label>
              <select
                value={customGoal.category}
                onChange={(e) => handleCustomGoalChange('category', e.target.value)}
                className="input-field"
              >
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.icon} {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Goal Type
              </label>
              <select
                value={customGoal.type}
                onChange={(e) => handleCustomGoalChange('type', e.target.value)}
                className="input-field"
              >
                {types.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>

            <Input
              label="Target Value"
              type="number"
              value={customGoal.targetValue}
              onChange={(e) => handleCustomGoalChange('targetValue', parseFloat(e.target.value))}
            />

            <Input
              label="Unit"
              value={customGoal.unit}
              onChange={(e) => handleCustomGoalChange('unit', e.target.value)}
              placeholder="e.g., kg, workouts, hours"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Input
              label="Start Date"
              type="date"
              value={customGoal.startDate}
              onChange={(e) => handleCustomGoalChange('startDate', e.target.value)}
            />

            <Input
              label="Target Date"
              type="date"
              value={customGoal.targetDate}
              onChange={(e) => handleCustomGoalChange('targetDate', e.target.value)}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Priority
              </label>
              <select
                value={customGoal.priority}
                onChange={(e) => handleCustomGoalChange('priority', e.target.value)}
                className="input-field"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Description (Optional)
            </label>
            <textarea
              value={customGoal.description}
              onChange={(e) => handleCustomGoalChange('description', e.target.value)}
              placeholder="Describe your goal and motivation..."
              rows={3}
              className="input-field resize-none"
            />
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-end space-x-4">
        <Button variant="secondary">
          Save as Draft
        </Button>
        <Button onClick={handleSubmit}>
          <PlusIcon className="w-4 h-4 mr-2" />
          Create Goal
        </Button>
      </div>
    </div>
  )
}

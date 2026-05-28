import { Flame, Droplet, Wheat, Leaf, Apple, Heart as HeartIcon, Activity } from 'lucide-react'

const NutritionInfo = ({ nutrition, servings = 1 }) => {
  if (!nutrition) return null

  const nutritionItems = [
    { 
      label: 'Calories', 
      value: nutrition.calories, 
      unit: 'kcal', 
      icon: Flame, 
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200'
    },
    { 
      label: 'Protein', 
      value: nutrition.protein, 
      unit: 'g', 
      icon: Activity, 
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    { 
      label: 'Carbs', 
      value: nutrition.carbs, 
      unit: 'g', 
      icon: Wheat, 
      color: 'text-amber-500',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200'
    },
    { 
      label: 'Fat', 
      value: nutrition.fat, 
      unit: 'g', 
      icon: Droplet, 
      color: 'text-purple-500',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200'
    },
    { 
      label: 'Fiber', 
      value: nutrition.fiber, 
      unit: 'g', 
      icon: Leaf, 
      color: 'text-green-500',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    },
    { 
      label: 'Sugar', 
      value: nutrition.sugar, 
      unit: 'g', 
      icon: Apple, 
      color: 'text-pink-500',
      bgColor: 'bg-pink-50',
      borderColor: 'border-pink-200'
    },
    { 
      label: 'Sodium', 
      value: nutrition.sodium, 
      unit: 'mg', 
      icon: Activity, 
      color: 'text-gray-500',
      bgColor: 'bg-gray-50',
      borderColor: 'border-gray-200'
    },
    { 
      label: 'Cholesterol', 
      value: nutrition.cholesterol, 
      unit: 'mg', 
      icon: HeartIcon, 
      color: 'text-red-500',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200'
    },
  ]

  const additionalNutrients = [
    { label: 'Saturated Fat', value: nutrition.saturatedFat, unit: 'g' },
    { label: 'Calcium', value: nutrition.calcium, unit: 'mg' },
    { label: 'Iron', value: nutrition.iron, unit: 'mg' },
    { label: 'Vitamin A', value: nutrition.vitaminA, unit: 'IU' },
    { label: 'Vitamin C', value: nutrition.vitaminC, unit: 'mg' },
  ].filter(item => item.value !== null && item.value !== undefined)

  const mainNutrients = nutritionItems.filter(item => item.value !== null && item.value !== undefined)

  if (mainNutrients.length === 0) return null

  return (
    <div className="card relative">
      <div className="absolute top-4 right-4 opacity-10">
        <Activity className="w-16 h-16 text-primary-600" />
      </div>
      <h2 className="text-3xl font-bold text-gray-900 mb-6 font-display flex items-center space-x-3 relative z-10">
        <span className="text-gold-600">◆</span>
        <span>Nutrition Facts</span>
        {servings > 1 && (
          <span className="text-lg font-normal text-gray-500 ml-2">
            (per serving)
          </span>
        )}
      </h2>

      {/* Main Nutrients Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {mainNutrients.map((item, index) => {
          const Icon = item.icon
          return (
            <div
              key={index}
              className={`${item.bgColor} ${item.borderColor} border-2 rounded-lg p-4 transition-all hover:shadow-md`}
            >
              <div className="flex items-center space-x-2 mb-2">
                <Icon className={`h-5 w-5 ${item.color}`} />
                <span className="text-sm font-medium text-gray-600">{item.label}</span>
              </div>
              <div className="flex items-baseline space-x-1">
                <span className={`text-2xl font-bold ${item.color}`}>
                  {item.value}
                </span>
                <span className="text-sm text-gray-500">{item.unit}</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Additional Nutrients */}
      {additionalNutrients.length > 0 && (
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Nutrients</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {additionalNutrients.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
              >
                <span className="text-sm font-medium text-gray-700">{item.label}</span>
                <span className="text-sm font-semibold text-gray-900">
                  {item.value} {item.unit}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Daily Value Reference */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          * Percent Daily Values are based on a 2,000 calorie diet. Your daily values may be higher or lower depending on your calorie needs.
        </p>
      </div>
    </div>
  )
}

export default NutritionInfo


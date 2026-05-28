import { Link } from 'react-router-dom'
import { Clock, Users, Heart } from 'lucide-react'
import { CherryBlossom } from './DragonDecorative'

const RecipeCard = ({ recipe, showActions = false, onToggleFavorite }) => {
  return (
    <div className="card group cursor-pointer transform hover:-translate-y-1 relative overflow-hidden">
      {/* Decorative corner element */}
      <div className="absolute top-2 right-2 opacity-10 group-hover:opacity-20 transition-opacity">
        <CherryBlossom className="w-8 h-8" color="#DC143C" />
      </div>
      <div className="aspect-w-16 aspect-h-9 mb-5 overflow-hidden rounded-md">
        {recipe.imageURL ? (
          <img
            src={recipe.imageURL}
            alt={recipe.title}
            className="w-full h-52 object-cover rounded-md transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-52 bg-gradient-to-br from-primary-100 via-gold-50 to-primary-50 rounded-md flex items-center justify-center">
            <span className="text-gray-400 text-sm font-medium">No image</span>
          </div>
        )}
      </div>
      
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-900 line-clamp-2 font-display group-hover:text-primary-600 transition-colors">
          {recipe.title}
        </h3>
        
        {recipe.cuisine && (
          <span className="inline-block px-3 py-1.5 text-xs font-semibold text-primary-700 bg-primary-50 border border-primary-200 rounded-full">
            {recipe.cuisine}
          </span>
        )}
        
        <div className="flex items-center space-x-5 text-sm text-gray-600 border-t border-gray-100 pt-3">
          {recipe.readyInMinutes && (
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-primary-500" />
              <span className="font-medium">{recipe.readyInMinutes} min</span>
            </div>
          )}
          {recipe.servings && (
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-gold-600" />
              <span className="font-medium">{recipe.servings} {recipe.servings === 1 ? 'serving' : 'servings'}</span>
            </div>
          )}
        </div>
        
        {recipe.ingredients && recipe.ingredients.length > 0 && (
          <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
            {recipe.ingredients.slice(0, 3).map((ing, idx) => {
              const ingText = typeof ing === 'string' ? ing : (ing.original || ing.name || '');
              return ingText;
            }).join(', ')}
            {recipe.ingredients.length > 3 && '...'}
          </p>
        )}
        
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <Link
            to={`/recipes/${recipe._id || recipe.externalId}`}
            className="text-primary-600 hover:text-primary-700 font-semibold text-sm transition-colors flex items-center space-x-1 group/link"
          >
            <span>View Recipe</span>
            <span className="transform group-hover/link:translate-x-1 transition-transform">→</span>
          </Link>
          
          {showActions && (
            <button
              onClick={() => onToggleFavorite && onToggleFavorite(recipe)}
              className="text-gray-400 hover:text-primary-600 transition-colors p-1 rounded-full hover:bg-primary-50"
            >
              <Heart className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default RecipeCard

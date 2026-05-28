import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Clock, Users, Edit, Trash2, Heart, Flame } from 'lucide-react'
import DragonDecorative, { CherryBlossom, WavePattern } from '../components/DragonDecorative'
import NutritionInfo from '../components/NutritionInfo'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

const RecipeDetail = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isFavorited, setIsFavorited] = useState(false)
  const [favoriteLoading, setFavoriteLoading] = useState(false)

  useEffect(() => {
    fetchRecipe()
  }, [id])

  useEffect(() => {
    if (recipe && user) {
      checkFavoriteStatus()
    }
  }, [recipe, user])

  const fetchRecipe = async () => {
    try {
      // Check if ID looks like a MongoDB ObjectId (24 hex chars) or external ID (numeric)
      // MongoDB ObjectIds are exactly 24 hexadecimal characters
      // External IDs from Spoonacular are numeric strings
      const isMongoId = /^[0-9a-fA-F]{24}$/.test(id)
      const isNumeric = /^\d+$/.test(id)
      
      if (isMongoId) {
        // Try database first for MongoDB ObjectIds
        try {
          const response = await api.get(`/recipes/${id}`)
          setRecipe(response.data)
          return
        } catch (dbError) {
          // If 404, recipe doesn't exist in database
          if (dbError.response?.status === 404) {
            console.log('Recipe not found in database, trying external API...')
            // Try external as fallback
            try {
              const externalResponse = await api.get(`/external/recipes/${id}`)
              setRecipe(externalResponse.data)
              return
            } catch (externalError) {
              console.error('Error fetching from external API:', externalError)
              throw externalError
            }
          } else {
            throw dbError
          }
        }
      } else if (isNumeric) {
        // Numeric ID - likely external recipe, try external API first
        try {
          console.log('Fetching external recipe with ID:', id)
          const externalResponse = await api.get(`/external/recipes/${id}`)
          console.log('External recipe response:', externalResponse.data)
          setRecipe(externalResponse.data)
          return
        } catch (externalError) {
          // If external fails, try database as fallback (in case it was saved)
          if (externalError.response?.status === 404) {
            try {
              const response = await api.get(`/recipes/${id}`)
              setRecipe(response.data)
              return
            } catch (dbError) {
              console.error('Error fetching recipe:', dbError)
              throw externalError
            }
          } else {
            console.error('Error fetching from external API:', externalError)
            throw externalError
          }
        }
      } else {
        // ID doesn't match MongoDB or numeric format - try both
        console.log('ID format unclear, trying database first:', id)
        try {
          const response = await api.get(`/recipes/${id}`)
          setRecipe(response.data)
          return
        } catch (dbError) {
          if (dbError.response?.status === 404) {
            try {
              const externalResponse = await api.get(`/external/recipes/${id}`)
              setRecipe(externalResponse.data)
              return
            } catch (externalError) {
              throw externalError
            }
          } else {
            throw dbError
          }
        }
      }
    } catch (error) {
      console.error('Error fetching recipe:', error)
      console.error('Error details:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        id: id
      })
      // Don't set recipe, so it shows "not found" message
    } finally {
      setLoading(false)
    }
  }

  const checkFavoriteStatus = async () => {
    if (!user) return
    try {
      const response = await api.get(`/favorites/check/${id}`)
      setIsFavorited(response.data.isFavorited)
    } catch (error) {
      console.error('Error checking favorite status:', error)
    }
  }

  const handleToggleFavorite = async () => {
    if (!user) {
      navigate('/login')
      return
    }

    setFavoriteLoading(true)
    try {
      if (isFavorited) {
        await api.delete(`/favorites/${id}`)
        setIsFavorited(false)
      } else {
        await api.post(`/favorites/${id}`)
        setIsFavorited(true)
      }
    } catch (error) {
      console.error('Error toggling favorite:', error)
      if (error.response?.status === 401) {
        navigate('/login')
      }
    } finally {
      setFavoriteLoading(false)
    }
  }

  const handleDelete = async () => {
    // Don't allow deleting external recipes
    if (recipe?.externalId && !recipe?._id) {
      return
    }
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      try {
        await api.delete(`/recipes/${id}`)
        window.location.href = '/recipes'
      } catch (error) {
        console.error('Error deleting recipe:', error)
      }
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  if (!recipe) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Recipe not found</h2>
        <Link to="/recipes" className="btn-primary">
          Back to Recipes
        </Link>
      </div>
    )
  }

  const isExternalRecipe = !!recipe.externalId && !recipe._id
  const isOwner = user && recipe.ownerUserId === user.id

  return (
    <div className="max-w-5xl mx-auto space-y-10 relative">
      {/* Decorative dragon elements */}
      <div className="absolute -left-32 top-20 opacity-5 hidden lg:block">
        <DragonDecorative className="w-64 h-64" color="#DC143C" />
      </div>
      <div className="absolute -right-32 bottom-20 opacity-5 hidden lg:block">
        <DragonDecorative className="w-56 h-56" color="#D4AF37" />
      </div>
      
      {/* Header */}
      <div className="flex items-start justify-between relative z-10">
        <div className="flex-1">
          <h1 className="text-4xl font-bold text-gray-900 mb-4 font-display">{recipe.title}</h1>
          {recipe.cuisine && (
            <span className="inline-block px-4 py-2 text-sm font-semibold text-primary-700 bg-primary-50 border border-primary-200 rounded-full">
              {recipe.cuisine}
            </span>
          )}
        </div>
        
        <div className="flex items-center space-x-3">
          {isOwner && !isExternalRecipe && (
            <>
              <Link
                to={`/recipes/${id}/edit`}
                className="btn-secondary flex items-center space-x-2"
              >
                <Edit className="h-4 w-4" />
                <span>Edit</span>
              </Link>
              <button
                onClick={handleDelete}
                className="btn-secondary text-red-600 hover:text-red-700 flex items-center space-x-2"
              >
                <Trash2 className="h-4 w-4" />
                <span>Delete</span>
              </button>
            </>
          )}
          {user && (
            <button
              onClick={handleToggleFavorite}
              disabled={favoriteLoading}
              className={`btn-secondary flex items-center space-x-2 ${
                isFavorited ? 'text-primary-600 border-primary-300 bg-primary-50' : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              <Heart className={`h-4 w-4 ${isFavorited ? 'fill-current' : ''}`} />
              <span>{isFavorited ? 'Favorited' : 'Add to Favorites'}</span>
            </button>
          )}
          {isExternalRecipe && recipe.sourceUrl && (
            <a
              href={recipe.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              View Original Recipe
            </a>
          )}
        </div>
      </div>

      {/* Image */}
      {recipe.imageURL && (
        <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-xl shadow-restaurant-lg">
          <img
            src={recipe.imageURL}
            alt={recipe.title}
            className="w-full h-80 object-cover"
          />
        </div>
      )}

      {/* Recipe Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {recipe.readyInMinutes && (
          <div className="card">
            <div className="flex items-center space-x-3">
              <Clock className="h-6 w-6 text-primary-500" />
              <div>
                <p className="text-sm text-gray-500">Cook Time</p>
                <p className="font-semibold">{recipe.readyInMinutes} minutes</p>
              </div>
            </div>
          </div>
        )}
        
        {recipe.servings && (
          <div className="card">
            <div className="flex items-center space-x-3">
              <Users className="h-6 w-6 text-primary-500" />
              <div>
                <p className="text-sm text-gray-500">Servings</p>
                <p className="font-semibold">{recipe.servings} {recipe.servings === 1 ? 'serving' : 'servings'}</p>
              </div>
            </div>
          </div>
        )}
        
        {recipe.nutrition?.calories && (
          <div className="card">
            <div className="flex items-center space-x-3">
              <Flame className="h-6 w-6 text-orange-500" />
              <div>
                <p className="text-sm text-gray-500">Calories</p>
                <p className="font-semibold">{recipe.nutrition.calories} kcal</p>
              </div>
            </div>
          </div>
        )}
        
        {recipe.cuisine && (
          <div className="card">
            <div className="flex items-center space-x-3">
              <Heart className="h-6 w-6 text-primary-500" />
              <div>
                <p className="text-sm text-gray-500">Cuisine</p>
                <p className="font-semibold">{recipe.cuisine}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Recipe Summary */}
      {(recipe.tags?.length > 0 || recipe.cuisine) && (
        <div className="card">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 font-display">About This Recipe</h2>
          <div className="flex flex-wrap gap-3">
            {recipe.cuisine && (
              <span className="px-4 py-2 bg-primary-50 border border-primary-200 text-primary-700 rounded-full text-sm font-semibold">
                {recipe.cuisine} Cuisine
              </span>
            )}
            {recipe.tags?.map((tag, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-gold-50 border border-gold-200 text-gold-700 rounded-full text-sm font-semibold"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Nutrition Information */}
      {recipe.nutrition && (
        <NutritionInfo nutrition={recipe.nutrition} servings={recipe.servings} />
      )}

      {/* Ingredients */}
      {recipe.ingredients && recipe.ingredients.length > 0 && (
        <div className="card relative">
          <div className="absolute top-4 right-4 opacity-10">
            <CherryBlossom className="w-16 h-16" color="#DC143C" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6 font-display flex items-center space-x-3 relative z-10">
            <span className="text-primary-600">◆</span>
            <span>Ingredients</span>
            {recipe.servings && (
              <span className="text-lg font-normal text-gray-500 ml-2">
                ({recipe.servings} {recipe.servings === 1 ? 'serving' : 'servings'})
              </span>
            )}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recipe.ingredients.map((ingredient, index) => {
              // Handle both old format (string) and new format (object)
              const ingredientText = typeof ingredient === 'string' 
                ? ingredient 
                : ingredient.original || ingredient.name || '';
              const ingredientAmount = typeof ingredient === 'object' && ingredient.amount 
                ? `${ingredient.amount} ${ingredient.unit || ''}`.trim()
                : null;
              
              return (
                <div
                  key={index}
                  className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-all group"
                >
                  <span className="w-3 h-3 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full mt-1.5 flex-shrink-0 shadow-sm group-hover:scale-125 transition-transform"></span>
                  <div className="flex-1">
                    {ingredientAmount && (
                      <span className="text-sm font-semibold text-primary-600 mr-2">
                        {ingredientAmount}
                      </span>
                    )}
                    <span className="text-gray-700 text-lg leading-relaxed">{ingredientText}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Instructions */}
      {recipe.steps && recipe.steps.length > 0 ? (
        <div className="card relative">
          <div className="absolute top-4 left-4 opacity-10">
            <CherryBlossom className="w-16 h-16" color="#D4AF37" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6 font-display flex items-center space-x-3 relative z-10">
            <span className="text-gold-600">◆</span>
            <span>Instructions</span>
          </h2>
          <ol className="space-y-6">
            {recipe.steps.map((step, index) => (
              <li key={index} className="flex items-start space-x-5">
                <span className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-lg flex items-center justify-center font-bold text-lg flex-shrink-0 shadow-restaurant">
                  {index + 1}
                </span>
                <p className="text-gray-700 text-lg leading-relaxed pt-1.5">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      ) : recipe.sourceUrl ? (
        <div className="card">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 font-display flex items-center space-x-3">
            <span className="text-gold-600">◆</span>
            <span>Instructions</span>
          </h2>
          <p className="text-gray-600 mb-6 text-lg leading-relaxed">
            Full recipe instructions are available on the source website.
          </p>
          <a
            href={recipe.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-block"
          >
            View Full Recipe
          </a>
        </div>
      ) : null}
    </div>
  )
}

export default RecipeDetail

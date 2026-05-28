import { useState, useEffect } from 'react'
import { Heart } from 'lucide-react'
import RecipeCard from '../components/RecipeCard'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

const Favorites = () => {
  const { user } = useAuth()
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchFavorites()
    } else {
      setLoading(false)
    }
  }, [user])

  const fetchFavorites = async () => {
    try {
      const response = await api.get('/favorites')
      // Ensure response.data is an array
      const favoritesList = Array.isArray(response.data) ? response.data : []
      
      // Handle both saved recipes and external recipe IDs
      const favoritesData = await Promise.all(
        favoritesList.map(async (fav) => {
          // If it's a MongoDB ObjectId (saved recipe), return as is
          if (fav && fav._id) {
            return fav
          }
          // If it's an external ID (string/number or object with externalId), fetch from external API
          const externalId = typeof fav === 'string' || typeof fav === 'number' 
            ? fav 
            : fav?.externalId;
          
          if (externalId) {
            try {
              const externalResponse = await api.get(`/external/recipes/${externalId}`)
              return externalResponse.data
            } catch (error) {
              console.error(`Error fetching external recipe ${externalId}:`, error)
              return null
            }
          }
          return fav
        })
      )
      setFavorites(favoritesData.filter(Boolean))
    } catch (error) {
      console.error('Error fetching favorites:', error)
      if (error.response?.status === 401) {
        // User not authenticated
        setFavorites([])
      }
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Favorite Recipes</h1>

      {favorites.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Heart className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No favorites yet</h3>
          <p className="text-gray-600">
            Start exploring recipes and add them to your favorites
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favorites.map((recipe, index) => (
            <RecipeCard 
              key={recipe._id || recipe.externalId || index} 
              recipe={recipe} 
              showActions={true} 
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorites

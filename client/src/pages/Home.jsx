import { useState, useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { Search, ChefHat, ArrowRight, Star, TrendingUp, Globe } from 'lucide-react'
import RecipeCard from '../components/RecipeCard'
import DragonDecorative, { CherryBlossom, WavePattern } from '../components/DragonDecorative'
import HeroCarousel from '../components/HeroCarousel'
import api from '../services/api'

const Home = () => {
  console.log('Home component rendering...')
  const location = useLocation()
  const [searchTerm, setSearchTerm] = useState('')
  const [externalRecipes, setExternalRecipes] = useState([])
  const [loading, setLoading] = useState(false)
  const [totalResults, setTotalResults] = useState(0)
  const [hasMore, setHasMore] = useState(false)
  const [offset, setOffset] = useState(0)

  const performSearch = async (term, resetOffset = true) => {
    if (!term.trim()) return

    setLoading(true)
    if (resetOffset) setOffset(0)
    try {
      const response = await api.get(`/external/recipes?q=${encodeURIComponent(term)}&number=24${resetOffset ? '' : `&offset=${offset}`}`)
      // Handle both old format (array) and new format (object with results)
      if (Array.isArray(response.data)) {
        if (resetOffset) {
          setExternalRecipes(response.data)
        } else {
          setExternalRecipes(prev => [...prev, ...response.data])
        }
        setTotalResults(response.data.length)
        setHasMore(false)
      } else {
        if (resetOffset) {
          setExternalRecipes(response.data.results || [])
        } else {
          setExternalRecipes(prev => [...prev, ...(response.data.results || [])])
        }
        setTotalResults(response.data.totalResults || 0)
        setHasMore(response.data.hasMore || false)
      }
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    await performSearch(searchTerm, true)
  }

  // Check if search term was passed from navbar
  useEffect(() => {
    if (location.state?.searchTerm) {
      const term = location.state.searchTerm
      setSearchTerm(term)
      // Trigger search automatically
      performSearch(term, true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state])

  const loadMore = async () => {
    if (!hasMore || loading || !searchTerm.trim()) return

    setLoading(true)
    const newOffset = offset + 24
    try {
      const response = await api.get(`/external/recipes?q=${encodeURIComponent(searchTerm)}&number=24&offset=${newOffset}`)
      if (Array.isArray(response.data)) {
        setExternalRecipes(prev => [...prev, ...response.data])
        setHasMore(false)
      } else {
        setExternalRecipes(prev => [...prev, ...(response.data.results || [])])
        setHasMore(response.data.hasMore || false)
        setOffset(newOffset)
      }
    } catch (error) {
      console.error('Load more error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <div className="relative -mt-8 pt-8 pb-16 lg:pt-16 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute top-1/2 -left-24 w-72 h-72 bg-gold-100 rounded-full blur-3xl opacity-50"></div>
        </div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm text-sm font-medium text-gray-600 animate-fade-in">
              <Star className="w-4 h-4 text-gold-500 fill-gold-500" />
              <span>#1 Cooking Community</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold font-display tracking-tight text-gray-900 leading-tight">
              Master the Art of <span className="text-primary-600 relative">
                Cooking
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-gold-400 opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Discover thousands of recipes, share your culinary masterpieces, and connect with food lovers from around the world.
            </p>

            <form onSubmit={handleSearch} className="relative max-w-xl mx-auto lg:mx-0">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-gold-500 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-200"></div>
                <div className="relative flex items-center bg-white rounded-xl shadow-restaurant p-2">
                  <Search className="ml-4 w-6 h-6 text-gray-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="What are you craving today?"
                    className="w-full px-4 py-3 text-lg bg-transparent border-none focus:ring-0 placeholder-gray-400 text-gray-900"
                  />
                  <button type="submit" className="bg-primary-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-md">
                    Search
                  </button>
                </div>
              </div>
            </form>

            <div className="flex items-center justify-center lg:justify-start gap-8 text-sm font-medium text-gray-500">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                12k+ Recipes
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                Community Verified
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                Daily Updates
              </div>
            </div>
          </div>

          <div className="relative lg:h-[600px] hidden lg:block">
            <HeroCarousel />
          </div>
        </div>
      </div>

      {/* Search Results */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      )}

      {externalRecipes.length > 0 && (
        <div className="animate-slide-up">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 font-display">
                Search Results
              </h2>
              <p className="text-gray-600 mt-2">Found {totalResults} recipes for "{searchTerm}"</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {externalRecipes.map((recipe, index) => (
              <RecipeCard key={recipe.externalId || recipe._id || index} recipe={recipe} />
            ))}
          </div>

          {hasMore && (
            <div className="flex justify-center mt-12">
              <button
                onClick={loadMore}
                disabled={loading}
                className="btn-secondary px-8 py-3 text-lg"
              >
                {loading ? 'Loading...' : 'Load More Recipes'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Featured Cuisines */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 font-display">Explore Cuisines</h2>
            <p className="text-gray-600 mt-2">Travel the world from your kitchen</p>
          </div>
          <Link to="/recipes" className="text-primary-600 font-medium hover:text-primary-700 flex items-center gap-1">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            {
              name: 'Italian',
              img: 'https://images.unsplash.com/photo-1498579150354-977475b7ea0b?auto=format&fit=crop&w=600&q=80',
              dishes: ['Pasta', 'Pizza', 'Risotto']
            },
            {
              name: 'Japanese',
              img: 'https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?auto=format&fit=crop&w=600&q=80',
              dishes: ['Sushi', 'Ramen', 'Tempura']
            },
            {
              name: 'Mexican',
              img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80',
              dishes: ['Tacos', 'Burritos', 'Guacamole']
            },
            {
              name: 'Indian',
              img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=436&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
              dishes: ['Curry', 'Naan', 'Biryani']
            },
          ].map((cuisine, idx) => (
            <div
              key={idx}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-lg"
              onClick={() => { setSearchTerm(cuisine.name); performSearch(cuisine.name, true) }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10"></div>
              <img
                src={cuisine.img}
                alt={cuisine.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute bottom-0 left-0 p-6 z-20 w-full">
                <h3 className="text-white text-2xl font-bold mb-2">{cuisine.name}</h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  {cuisine.dishes.map((dish, i) => (
                    <span key={i} className="text-xs font-medium text-white/90 bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full">
                      {dish}
                    </span>
                  ))}
                </div>
                <span className="text-primary-300 text-sm font-medium group-hover:text-primary-200 transition-colors flex items-center gap-1">
                  Explore Recipes <ArrowRight size={14} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-white rounded-3xl shadow-sm border border-gray-100 px-8 md:px-16">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-display mb-4">Why Choose Cookit?</h2>
          <p className="text-gray-600 text-lg">Everything you need to elevate your cooking game, all in one place.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3 hover:rotate-0 transition-all">
              <ChefHat size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Create & Share</h3>
            <p className="text-gray-600 leading-relaxed">
              Build your personal cookbook. Share your family recipes with a community of food lovers.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-gold-100 text-gold-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform -rotate-3 hover:rotate-0 transition-all">
              <Globe size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Global Discovery</h3>
            <p className="text-gray-600 leading-relaxed">
              Explore diverse cuisines and cultural dishes. Find inspiration for your next meal.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3 hover:rotate-0 transition-all">
              <TrendingUp size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Track Favorites</h3>
            <p className="text-gray-600 leading-relaxed">
              Save recipes you love. Organize your weekly meal plans with ease.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative rounded-3xl overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?auto=format&fit=crop&w=1600&q=80"
            alt="Cooking background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/40"></div>
        </div>

        <div className="relative z-10 py-20 px-8 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-white max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Ready to Start Cooking?</h2>
            <p className="text-gray-200 text-lg">Join our community of home chefs and start your culinary journey today.</p>
          </div>
          <div className="flex gap-4">
            <Link to="/register" className="bg-primary-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary-700 transition-all shadow-lg hover:shadow-primary-600/30">
              Get Started
            </Link>
            <Link to="/recipes" className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all">
              Browse Recipes
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

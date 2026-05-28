import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Search, User, LogOut, ChefHat, Menu, X } from 'lucide-react'

const Navbar = () => {
  console.log('Navbar component rendering...')
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (!searchTerm.trim()) return
    
    // Navigate to home page with search term
    navigate('/', { state: { searchTerm: searchTerm.trim() } })
    setSearchTerm('')
  }

  return (
    <nav className="bg-white shadow-restaurant border-b-2 border-primary-500 sticky top-0 z-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex items-center justify-between h-20">
          {/* Left: Logo */}
          <Link to="/" className="flex items-center space-x-3 group" onClick={() => setMobileOpen(false)}>
            <div className="relative">
              <ChefHat className="h-10 w-10 text-primary-600 group-hover:text-primary-700 transition-colors" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-gold-500 rounded-full"></div>
            </div>
            <span className="text-2xl font-bold text-gray-900 font-display tracking-tight">
              <span className="text-primary-600">Cook</span>
              <span className="text-gold-600">it</span>
            </span>
          </Link>

          {/* Center: Search (hidden on small, visible md+) */}
          <div className="hidden md:block flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search recipes..."
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-md focus:ring-2 focus:ring-primary-400 focus:border-primary-400 bg-white transition-all"
              />
            </form>
          </div>

          {/* Right: Desktop links */}
          <div className="hidden md:flex items-center space-x-6">
            {user ? (
              <>
                <Link to="/recipes" className="text-gray-700 hover:text-primary-600 font-medium transition-colors relative group">
                  My Recipes
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 transition-all group-hover:w-full"></span>
                </Link>
                <Link to="/favorites" className="text-gray-700 hover:text-primary-600 font-medium transition-colors relative group">
                  Favorites
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 transition-all group-hover:w-full"></span>
                </Link>
                <Link to="/add-recipe" className="btn-primary">Add Recipe</Link>
                {user.isAdmin && (
                  <Link to="/admin/dashboard" className="text-gray-700 hover:text-primary-600 font-medium transition-colors relative group">
                    Admin Panel
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 transition-all group-hover:w-full"></span>
                  </Link>
                )}
                <div className="flex items-center space-x-2">
                  <User className="h-5 w-5 text-gray-500" />
                  <span className="text-sm text-gray-700">{user.name}</span>
                  {user.isAdmin && (
                    <span className="ml-2 inline-block text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded">Admin</span>
                  )}
                </div>
                <button onClick={handleLogout} className="text-gray-500 hover:text-gray-700 transition-colors">
                  <LogOut className="h-5 w-5" />
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-primary-600 font-medium transition-colors relative group">
                  Login
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 transition-all group-hover:w-full"></span>
                </Link>
                <Link to="/register" className="btn-primary">Sign Up</Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-primary-700 hover:bg-primary-50 focus:outline-none"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile search */}
        <div className="md:hidden py-3">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search recipes..."
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-md focus:ring-2 focus:ring-primary-400 focus:border-primary-400 bg-white transition-all"
            />
          </form>
        </div>

        {/* Mobile menu panel */}
        {mobileOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <Link to="/recipes" onClick={() => setMobileOpen(false)} className="text-gray-700 hover:text-primary-600 font-medium">
                My Recipes
              </Link>
              <Link to="/favorites" onClick={() => setMobileOpen(false)} className="text-gray-700 hover:text-primary-600 font-medium">
                Favorites
              </Link>
              <Link to="/add-recipe" onClick={() => setMobileOpen(false)} className="btn-primary text-center">
                Add Recipe
              </Link>
              {user && user.isAdmin && (
                <Link to="/admin/dashboard" onClick={() => setMobileOpen(false)} className="text-gray-700 hover:text-primary-600 font-medium">
                  Admin Panel
                </Link>
              )}
              {user ? (
                <button onClick={() => { setMobileOpen(false); handleLogout() }} className="text-gray-600 hover:text-red-600 font-medium text-left">
                  Logout
                </button>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="text-gray-700 hover:text-primary-600 font-medium">
                    Login
                  </Link>
                  <Link to="/register" onClick={() => setMobileOpen(false)} className="btn-primary text-center">
                    Sign Up
                  </Link>
                </>
              )}
            </div>
            {user && (
              <div className="flex items-center space-x-2 pt-2 border-t border-gray-100">
                <User className="h-5 w-5 text-gray-500" />
                <span className="text-sm text-gray-700">{user.name}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar

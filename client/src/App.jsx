import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import MyRecipes from './pages/MyRecipes'
import RecipeDetail from './pages/RecipeDetail'
import AddRecipe from './pages/AddRecipe'
import EditRecipe from './pages/EditRecipe'
import Favorites from './pages/Favorites'
import Admin from './pages/Admin'
import ProtectedRoute from './components/ProtectedRoute'
import AdminProtectedRoute from './components/AdminProtectedRoute'
import AdminDashboard from './pages/admin/AdminDashboard'
import ManageUsers from './pages/admin/ManageUsers'
import ManageRecipes from './pages/admin/ManageRecipes'

import { NotificationProvider } from './context/NotificationContext'

function App() {
  console.log('App component rendering...')

  return (
    <NotificationProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-paper-50">
            <Navbar />
            <main className="container mx-auto px-4 py-8 max-w-7xl">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/recipes" element={
                  <ProtectedRoute>
                    <MyRecipes />
                  </ProtectedRoute>
                } />
                <Route path="/recipes/:id" element={<RecipeDetail />} />
                <Route path="/recipes/:id/edit" element={
                  <ProtectedRoute>
                    <EditRecipe />
                  </ProtectedRoute>
                } />
                <Route path="/add-recipe" element={
                  <ProtectedRoute>
                    <AddRecipe />
                  </ProtectedRoute>
                } />
                <Route path="/favorites" element={
                  <ProtectedRoute>
                    <Favorites />
                  </ProtectedRoute>
                } />
                <Route path="/admin" element={
                  <Navigate to="/admin/dashboard" replace />
                } />
                <Route path="/admin/dashboard" element={
                  <AdminProtectedRoute>
                    <AdminDashboard />
                  </AdminProtectedRoute>
                } />
                <Route path="/admin/users" element={
                  <AdminProtectedRoute>
                    <ManageUsers />
                  </AdminProtectedRoute>
                } />
                <Route path="/admin/recipes" element={
                  <AdminProtectedRoute>
                    <ManageRecipes />
                  </AdminProtectedRoute>
                } />
              </Routes>
            </main>
          </div>
        </Router>
      </AuthProvider>
    </NotificationProvider>
  )
}

export default App

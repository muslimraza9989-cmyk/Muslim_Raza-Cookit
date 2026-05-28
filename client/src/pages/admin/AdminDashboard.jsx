import React from 'react'
import { Link } from 'react-router-dom'
import { Users, Utensils } from 'lucide-react'

const AdminDashboard = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
      <p className="text-gray-600 mb-8">Manage your application users and content.</p>

      <div className="grid md:grid-cols-2 gap-6">
        <Link to="/admin/users" className="block group">
          <div className="bg-white p-6 rounded-xl shadow-sm border-2 border-transparent hover:border-primary-500 transition-all cursor-pointer h-full">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Users size={24} />
              </div>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Manage Users</h2>
            <p className="text-gray-600">View, search, create, and delete users. Manage admin privileges.</p>
          </div>
        </Link>

        <Link to="/admin/recipes" className="block group">
          <div className="bg-white p-6 rounded-xl shadow-sm border-2 border-transparent hover:border-primary-500 transition-all cursor-pointer h-full">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-orange-100 text-orange-600 rounded-lg group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <Utensils size={24} />
              </div>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Manage Recipes</h2>
            <p className="text-gray-600">View all recipes, search by title, and delete inappropriate content.</p>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default AdminDashboard

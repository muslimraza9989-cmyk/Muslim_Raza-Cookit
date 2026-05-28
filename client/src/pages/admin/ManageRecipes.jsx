import React, { useEffect, useState } from 'react'
import api from '../../services/api'
import { useNotification } from '../../context/NotificationContext'
import { Search, ChevronLeft, ChevronRight } from 'lucide-react'

const ManageRecipes = () => {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [search, setSearch] = useState('')
  const { addToast } = useNotification()

  const fetchRecipes = async () => {
    setLoading(true)
    try {
      const res = await api.get('/admin/recipes', {
        params: { page, limit: 10, search }
      })
      if (Array.isArray(res.data)) {
        setRecipes(res.data)
        setTotalPages(1)
      } else {
        setRecipes(res.data.recipes || [])
        setTotalPages(res.data.totalPages || 1)
      }
    } catch (err) {
      console.error('Failed to fetch admin recipes', err)
      addToast('Failed to load recipes', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRecipes()
  }, [page, search])

  const deleteRecipe = async (r) => {
    if (!window.confirm(`Delete recipe ${r.title}?`)) return
    try {
      await api.delete(`/admin/recipes/${r._id}`)
      setRecipes((prev) => prev.filter(p => p._id !== r._id))
      addToast('Recipe deleted successfully', 'success')
    } catch (err) {
      console.error(err)
      addToast('Failed to delete recipe', 'error')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Manage Recipes</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search recipes..."
            className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setPage(1)
            }}
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading recipes...</div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg border shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr className="border-b">
                  <th className="px-6 py-3 font-medium text-gray-500">Title</th>
                  <th className="px-6 py-3 font-medium text-gray-500">Owner</th>
                  <th className="px-6 py-3 font-medium text-gray-500">Created</th>
                  <th className="px-6 py-3 font-medium text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {recipes.map(r => (
                  <tr key={r._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">{r.title}</td>
                    <td className="px-6 py-4">
                      {r.ownerUserId ? (
                        <div className="flex flex-col">
                          <span className="font-medium text-gray-900">{r.ownerUserId.name}</span>
                          <span className="text-xs text-gray-500">{r.ownerUserId.email}</span>
                        </div>
                      ) : (
                        <span className="text-gray-400 italic">Unknown</span>
                      )}
                    </td>
                    <td className="px-6 py-4">{new Date(r.createdAt).toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => deleteRecipe(r)}
                        className="text-sm text-red-600 hover:text-red-700 font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-4">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="py-2 px-4 bg-white border rounded">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default ManageRecipes

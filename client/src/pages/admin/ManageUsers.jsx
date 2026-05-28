
import React, { useEffect, useState } from 'react'
import api from '../../services/api'
import { useNotification } from '../../context/NotificationContext'
import { Search, ChevronLeft, ChevronRight } from 'lucide-react'

const ManageUsers = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [search, setSearch] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [newUser, setNewUser] = useState({ name: '', email: '', password: '', isAdmin: false })
  const { addToast } = useNotification()

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const res = await api.get('/admin/users', {
        params: { page, limit: 10, search }
      })
      if (Array.isArray(res.data)) {
        setUsers(res.data)
        setTotalPages(1)
      } else {
        setUsers(res.data.users || [])
        setTotalPages(res.data.totalPages || 1)
      }
    } catch (err) {
      console.error('Failed to fetch admin users', err)
      addToast('Failed to load users', 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [page, search])

  const toggleAdmin = async (u) => {
    try {
      await api.put(`/admin/users/${u._id}`, { isAdmin: !u.isAdmin })
      setUsers((prev) => prev.map(p => p._id === u._id ? { ...p, isAdmin: !p.isAdmin } : p))
      addToast(`User ${u.name} is ${!u.isAdmin ? 'now an admin' : 'no longer an admin'}`, 'success')
    } catch (err) {
      console.error(err)
      addToast('Failed to update user', 'error')
    }
  }

  const deleteUser = async (u) => {
    if (!window.confirm(`Delete user ${u.email}?`)) return
    try {
      await api.delete(`/admin/users/${u._id}`)
      setUsers((prev) => prev.filter(p => p._id !== u._id))
      addToast('User deleted successfully', 'success')
    } catch (err) {
      console.error(err)
      addToast('Failed to delete user', 'error')
    }
  }

  const handleAddUser = async (e) => {
    e.preventDefault()
    try {
      await api.post('/admin/users', newUser)
      addToast('User created successfully', 'success')
      setShowAddModal(false)
      setNewUser({ name: '', email: '', password: '', isAdmin: false })
      fetchUsers()
    } catch (err) {
      console.error(err)
      addToast(err.response?.data?.message || 'Failed to create user', 'error')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Manage Users</h1>
        <div className="flex gap-4">
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
          >
            Add User
          </button>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search users..."
              className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
            />
          </div>
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Add New User</h2>
            <form onSubmit={handleAddUser} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 border p-2"
                  value={newUser.name}
                  onChange={e => setNewUser({ ...newUser, name: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  required
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 border p-2"
                  value={newUser.email}
                  onChange={e => setNewUser({ ...newUser, email: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 border p-2"
                  value={newUser.password}
                  onChange={e => setNewUser({ ...newUser, password: e.target.value })}
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isAdmin"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={newUser.isAdmin}
                  onChange={e => setNewUser({ ...newUser, isAdmin: e.target.checked })}
                />
                <label htmlFor="isAdmin" className="ml-2 block text-sm text-gray-900">
                  Is Admin
                </label>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-md"
                >
                  Create User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-center py-8">Loading users...</div>
      ) : (
        <>
          <div className="overflow-x-auto bg-white rounded-lg border shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr className="border-b">
                  <th className="px-6 py-3 font-medium text-gray-500">Name</th>
                  <th className="px-6 py-3 font-medium text-gray-500">Email</th>
                  <th className="px-6 py-3 font-medium text-gray-500">Admin</th>
                  <th className="px-6 py-3 font-medium text-gray-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {users.map(u => (
                  <tr key={u._id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">{u.name}</td>
                    <td className="px-6 py-4">{u.email}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${u.isAdmin ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'}`}>
                        {u.isAdmin ? 'Admin' : 'User'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-3">
                        <button
                          onClick={() => toggleAdmin(u)}
                          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                        >
                          {u.isAdmin ? 'Revoke' : 'Make Admin'}
                        </button>
                        <button
                          onClick={() => deleteUser(u)}
                          className="text-sm text-red-600 hover:text-red-700 font-medium"
                        >
                          Delete
                        </button>
                      </div>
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

export default ManageUsers

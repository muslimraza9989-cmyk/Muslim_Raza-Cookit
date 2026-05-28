import { useEffect, useState } from 'react'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'

const Admin = () => {
  const { user } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    const fetchUsers = async () => {
      try {
        const res = await api.get('/admin/users')
        if (mounted) setUsers(res.data)
      } catch (err) {
        console.error('Failed to load users', err)
      } finally {
        if (mounted) setLoading(false)
      }
    }
    fetchUsers()
    return () => { mounted = false }
  }, [])

  const refresh = async () => {
    setLoading(true)
    try {
      const res = await api.get('/admin/users')
      setUsers(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const toggleAdmin = async (u) => {
    try {
      await api.put(`/admin/users/${u._id}`, { isAdmin: !u.isAdmin })
      await refresh()
    } catch (err) {
      console.error('Failed to toggle admin', err)
    }
  }

  const deleteUser = async (u) => {
    if (!window.confirm(`Delete user ${u.email}? This cannot be undone.`)) return
    try {
      await api.delete(`/admin/users/${u._id}`)
      await refresh()
    } catch (err) {
      console.error('Failed to delete user', err)
    }
  }

  if (!user) {
    return <div className="text-center py-12">Please login to access admin panel.</div>
  }

  if (!user.isAdmin) {
    return <div className="text-center py-12">You are not authorized to view this page.</div>
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Admin — Users</h1>
      {loading ? (
        <div>Loading…</div>
      ) : (
        <div className="overflow-x-auto bg-white rounded border">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="px-4 py-2">Name</th>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">Admin</th>
                <th className="px-4 py-2">Created</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-2">{u.name}</td>
                  <td className="px-4 py-2">{u.email}</td>
                  <td className="px-4 py-2">{u.isAdmin ? 'Yes' : 'No'}</td>
                  <td className="px-4 py-2">{new Date(u.createdAt).toLocaleString()}</td>
                  <td className="px-4 py-2">
                    <div className="flex gap-2 items-center">
                      {/** Prevent self-modification (can't revoke your own admin or delete self) */}
                      <button onClick={() => toggleAdmin(u)} disabled={user.id === u._id} className="btn-secondary">
                        {u.isAdmin ? 'Revoke Admin' : 'Make Admin'}
                      </button>
                      <button onClick={() => deleteUser(u)} disabled={user.id === u._id} className={user.id === u._id ? 'opacity-50 cursor-not-allowed' : 'text-red-600'}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Admin

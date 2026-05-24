import { useState, useEffect, useCallback } from 'react'
import { getUsers } from './api/users'
import UserTable from './components/UserTable'
import UserManage from './components/UserManage'
import './App.css'

export default function App() {
  const [tab, setTab]       = useState('users')
  const [users, setUsers]   = useState([])
  const [loading, setLoading] = useState(true)

  const fetchUsers = useCallback(async () => {
    setLoading(true)
    try {
      const res = await getUsers()
      setUsers(res.data.data)
    } catch {
      setUsers([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchUsers() }, [fetchUsers])

  return (
    <div className="app">
      <header className="app-header">
        <h1>User Management</h1>
        <nav className="tabs">
          <button
            className={`tab ${tab === 'users' ? 'tab--active' : ''}`}
            onClick={() => setTab('users')}
          >
            All Users
          </button>
          <button
            className={`tab ${tab === 'manage' ? 'tab--active' : ''}`}
            onClick={() => setTab('manage')}
          >
            Manage
          </button>
        </nav>
      </header>

      <main className="app-main">
        {tab === 'users'  && <UserTable  users={users} loading={loading} />}
        {tab === 'manage' && <UserManage users={users} onRefresh={fetchUsers} />}
      </main>
    </div>
  )
}

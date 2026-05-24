import { useState } from 'react'
import { createUser, updateUser, deleteUser } from '../api/users'

const EMPTY = { firstName: '', lastName: '', email: '', password: '', role: 'user' }

export default function UserManage({ users, onRefresh }) {
  const [form, setForm]     = useState(EMPTY)
  const [editId, setEditId] = useState(null)
  const [error, setError]   = useState('')
  const [success, setSuccess] = useState('')

  const flash = (msg, isError = false) => {
    isError ? setError(msg) : setSuccess(msg)
    setTimeout(() => { setError(''); setSuccess('') }, 3000)
  }

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      if (editId) {
        const payload = { firstName: form.firstName, lastName: form.lastName, email: form.email, role: form.role }
        if (form.password) payload.password = form.password
        await updateUser(editId, payload)
        flash('User updated successfully!')
      } else {
        await createUser(form)
        flash('User created successfully!')
      }
      setForm(EMPTY)
      setEditId(null)
      onRefresh()
    } catch (err) {
      flash(err.response?.data?.error || 'Something went wrong', true)
    }
  }

  const handleEdit = (u) => {
    setEditId(u._id)
    setForm({ firstName: u.firstName, lastName: u.lastName, email: u.email, password: '', role: u.role })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (u) => {
    if (!confirm(`Delete "${u.firstName} ${u.lastName}"?`)) return
    try {
      await deleteUser(u._id)
      flash('User deleted.')
      onRefresh()
    } catch (err) {
      flash(err.response?.data?.error || 'Delete failed', true)
    }
  }

  const handleCancel = () => {
    setForm(EMPTY)
    setEditId(null)
    setError('')
  }

  return (
    <div className="manage-layout">
      <div className="form-card">
        <h2>{editId ? 'Edit User' : 'Add New User'}</h2>

        {error   && <p className="alert alert-error">{error}</p>}
        {success && <p className="alert alert-success">{success}</p>}

        <form onSubmit={handleSubmit} className="user-form">
          <div className="form-row">
            <label>
              First Name
              <input name="firstName" value={form.firstName} onChange={handleChange} required placeholder="John" />
            </label>
            <label>
              Last Name
              <input name="lastName" value={form.lastName} onChange={handleChange} required placeholder="Doe" />
            </label>
          </div>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="john@example.com" />
          </label>
          <label>
            Password {editId && <span className="hint">(leave blank to keep current)</span>}
            <input name="password" type="password" value={form.password} onChange={handleChange} required={!editId} placeholder="••••••••" minLength={8} />
          </label>
          <label>
            Role
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="user">user</option>
              <option value="admin">admin</option>
            </select>
          </label>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editId ? 'Save Changes' : 'Add User'}
            </button>
            {editId && (
              <button type="button" className="btn btn-ghost" onClick={handleCancel}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="list-card">
        <h2>All Users <span className="count">({users.length})</span></h2>
        {users.length === 0 ? (
          <p className="status-text">No users yet.</p>
        ) : (
          <ul className="user-list">
            {users.map((u) => (
              <li key={u._id} className={`user-item ${editId === u._id ? 'user-item--active' : ''}`}>
                <div className="user-info">
                  <strong>{u.firstName} {u.lastName}</strong>
                  <span className="user-email">{u.email}</span>
                </div>
                <div className="user-meta">
                  <span className={`badge badge-${u.role}`}>{u.role}</span>
                  <button className="btn btn-sm btn-outline" onClick={() => handleEdit(u)}>Edit</button>
                  <button className="btn btn-sm btn-danger"  onClick={() => handleDelete(u)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default function UserTable({ users, loading }) {
  if (loading) return <p className="status-text">Loading...</p>
  if (!users.length) return <p className="status-text">No users found.</p>

  return (
    <div className="table-wrapper">
      <table className="user-table">
        <thead>
          <tr>
            <th>#</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Role</th>
            <th>Email</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u, i) => (
            <tr key={u._id}>
              <td>{i + 1}</td>
              <td>{u.firstName}</td>
              <td>{u.lastName}</td>
              <td>
                <span className={`badge badge-${u.role}`}>{u.role}</span>
              </td>
              <td>{u.email}</td>
              <td>{new Date(u.createdAt).toLocaleDateString('th-TH')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

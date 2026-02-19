import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch('https://dummyjson.com/users?limit=6')
      .then(res => res.json())
      .then(data => setUsers(data.users))
  }, [])

  return (
    <div className="app">
      <h1>User Profiles</h1>

      <div className="table-wrapper">
        <table className="lux-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Email</th>
              <th>Gender</th>
              <th>Age</th>
              <th>Company</th>
              <th>Avatar</th>
            </tr>
          </thead>

          <tbody>
            {users.map(user => {
              const avatarUrl =
                user.gender === 'female'
                  ? `https://randomuser.me/api/portraits/women/${user.id % 100}.jpg`
                  : `https://randomuser.me/api/portraits/men/${user.id % 100}.jpg`

              return (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.firstName} {user.lastName}</td>
                  <td>{user.email}</td>
                  <td>{user.gender}</td>
                  <td>{user.age}</td>
                  <td>{user.company?.name}</td>
                  <td>
                    <img
                      src={avatarUrl}
                      alt={user.firstName}
                      onClick={() => window.open(avatarUrl, '_blank')}
                    />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App

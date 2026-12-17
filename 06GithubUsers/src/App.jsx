import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [users, setUsers] = useState([])

  const fetchUsers = async () => {
    try {
      const response = await fetch('https://api.github.com/users')
      const data = await response.json()
      setUsers(data)
    } catch (error) {
      console.error('Error fetching users:', error)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <>
      <div className='bg-black text-white h-100vh flex flex-col items-center'>
        <h1 className='text-center text-2xl m-3'>Github Users</h1>
        <div className='flex justify-center items-center flex-wrap mx-auto max-w-screen-xl'>
          {users.map((user) => (
            <div key={user.id} className='bg-gray-800 m-3 p-3 rounded-lg w-64'>
              <img src={user.avatar_url} alt={user.login} className='w-full h-48 object-cover rounded-lg' />
              <h2 className='text-center text-xl mt-2'>{user.login}</h2>
              <a href={user.html_url} target='_blank' rel='noopener noreferrer' className='text-blue-400 hover:underline'>
                View Profile
              </a>
            </div>
          ))}
        </div>
        <button
          onClick={fetchUsers}
          className='mt-5 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg'
        >
          Fetch Users
        </button>
      </div>
    </>
  )
}

export default App

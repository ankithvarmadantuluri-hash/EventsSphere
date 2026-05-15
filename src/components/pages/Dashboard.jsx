import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'

function Dashboard() {

  const { user, logout } =
    useContext(AuthContext)

  const navigate = useNavigate()

  const handleLogout = () => {

    logout()

    navigate('/')
  }

  return (

    <div className='dashboard'>

      <h1>User Dashboard</h1>

      <div className='dashboard-card'>

        <h2>
          Welcome {user.email}
        </h2>

        <p>
          Manage your bookings and
          upcoming events.
        </p>

        <p>Status: Logged In</p>

        <div className='dashboard-buttons'>

          <button
            onClick={() =>
              navigate('/events')
            }
          >
            Browse Events
          </button>

          <button onClick={handleLogout}>
            Logout
          </button>

        </div>

      </div>

    </div>

  )
}

export default Dashboard
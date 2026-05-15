import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className='navbar'>
      <h2>EventSphere</h2>

      <div>
        <Link to='/'>Home</Link>
        <Link to='/events'>Events</Link>
        <Link to='/cart'>Cart</Link>
        <Link to='/dashboard'>Dashboard</Link>
        <Link to='/orders'>Orders</Link>
        <Link to='/login'>Login</Link>
        
      </div>
    </nav>
  )
}

export default Navbar
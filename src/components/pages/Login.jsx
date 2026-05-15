import { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { CartContext } from '../../context/CartContext'

function Login() {

  const [email, setEmail] = useState('')

  const { login, user } = useContext(AuthContext)
  const { addToCart } =
  useContext(CartContext)

  const navigate = useNavigate()

  const handleSubmit = e => {

  e.preventDefault()

  login(email)

  // CHECK PENDING BOOKING
  const pendingBooking =
    JSON.parse(
      localStorage.getItem(
        'pendingBooking'
      )
    )

  if (pendingBooking) {

    const {
      event,
      selectedSeats,
      total
    } = pendingBooking

    addToCart({
      cartId: Date.now(),
      ...event,
      seats: selectedSeats,
      total
    })

    localStorage.removeItem(
      'pendingBooking'
    )

    navigate('/cart')

  } else {

    navigate('/')
  }
}

  // IF USER ALREADY LOGGED IN
  if (user) {
    return (
      <div className='login-form'>
        <h2>User Already Logged In</h2>

        <button onClick={() => navigate('/')}>
          Go To Home
        </button>
      </div>
    )
  }

  return (
    <form
      className='login-form'
      onSubmit={handleSubmit}
    >
      <h2>Login</h2>

      <input
        type='email'
        placeholder='Enter Email'
        required
        onChange={e => setEmail(e.target.value)}
      />

      <button type='submit'>
        Login
      </button>
    </form>
  )
}

export default Login
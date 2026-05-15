import { useParams, useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import {useState} from 'react'

import events from '../../data/events'

import { CartContext } from '../../context/CartContext'

import { AuthContext } from '../../context/AuthContext'

import SeatSelector from '../SeatSelector'

function EventDetails() {

  const { id } = useParams()

  const navigate = useNavigate()

  const event = events.find(
    item => item.id === parseInt(id)
  )

  const { addToCart } =
    useContext(CartContext)
  
    const [showCartButton, setShowCartButton] =
  useState(false)

  const { user } =
    useContext(AuthContext)

 const handleSeatBooking = (
  selectedSeats,
  total
) => {

  // USER NOT LOGGED IN
  if (!user) {

    // SAVE SELECTED DATA
    localStorage.setItem(
      'pendingBooking',
      JSON.stringify({
        event,
        selectedSeats,
        total
      })
    )

    navigate('/login')

    return
  }

  // ADD TO CART
  addToCart({
    cartId: Date.now(),
    ...event,
    seats: selectedSeats,
    total
  })

 setShowCartButton(true)

if (goToCart) {

  navigate('/cart')
}
}

  return (

    <div className='details'>

      <img
        src={event.image}
        alt={event.title}
      />

      <h1>{event.title}</h1>

      <p>{event.venue}</p>

      <p>{event.date}</p>

      <p>₹{event.price}</p>

      <SeatSelector
  ticketPrice={event.price}
  onSeatSelect={handleSeatBooking}
  eventId={event.id}
/>
      {
  showCartButton && (

    <button
      className='goto-cart-btn'
      onClick={() =>
        navigate('/cart')
      }
    >
      Go To Cart
    </button>
    

  )
}
<button
  className='back-events-btn'
  onClick={() =>
    navigate('/events')
  }
>
  Back To Events
</button>

    </div>

  )
}

export default EventDetails
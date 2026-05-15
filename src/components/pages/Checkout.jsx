import { useContext, useEffect } from 'react'

import { CartContext } from '../../context/CartContext'

import { useNavigate } from 'react-router-dom'

function Checkout() {

  const { placeOrder } =
    useContext(CartContext)

  const navigate = useNavigate()

  // PLACE ORDER + CLEAR CART
  useEffect(() => {

    placeOrder()

  }, [])

  return (

    <div className='checkout-page'>

      <div className='checkout-card'>

        <h1>
          Booking Successful 🎉
        </h1>

        <p>
          Your tickets have been booked
          successfully.
        </p>

        <p>
          Please pay your amount at the
          box office on the day of the
          event and collect your physical ticket(s).
        </p>
        
        <p>
          Thank you for choosing
          EventSphere.
        </p>

        {/* GO TO ORDERS BUTTON */}

        <button
          onClick={() =>
            navigate('/orders')
          }
        >
          Go To Orders
        </button>

      </div>

    </div>

  )
}

export default Checkout
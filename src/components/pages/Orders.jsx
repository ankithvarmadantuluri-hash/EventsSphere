import { useContext, useState }
from 'react'

import { useNavigate }
from 'react-router-dom'

import { CartContext }
from '../../context/CartContext'

function Orders() {

  const navigate = useNavigate()

  const {
    orders,
    cancelOrder
  } = useContext(CartContext)

  const [selectedOrder, setSelectedOrder] =
    useState(null)

  return (

    <div className='orders-page'>

      <h1>Your Orders</h1>

      {
        orders.length === 0 ? (

          <h2>No Orders Yet</h2>

        ) : (

          orders.map(item => (

            <div
              key={item.cartId}
              className='order-card'
            >

              <h2>{item.title}</h2>

              <p>
                Venue: {item.venue}
              </p>

              <p>
                Seats:
                {item.seats.join(', ')}
              </p>

              <p>
                Amount:
                ₹{item.total}
              </p>

              {
                selectedOrder === item.cartId ? (

                  <button
                    className='confirm-cancel-btn'
                    onClick={() => {

                      cancelOrder(
                        item.cartId
                      )

                      setSelectedOrder(null)
                    }}
                  >
                    Confirm Cancellation
                  </button>

                ) : (

                  <button
                    className='cancel-btn'
                    onClick={() =>
                      setSelectedOrder(
                        item.cartId
                      )
                    }
                  >
                    Cancel Ticket
                  </button>

                )
              }

            </div>

          ))

        )
      }

      <div className='browse-events-container'>

        <button
          className='browse-events-btn'
          onClick={() =>
            navigate('/events')
          }
        >
          Browse More Events
        </button>

      </div>

    </div>

  )
}

export default Orders
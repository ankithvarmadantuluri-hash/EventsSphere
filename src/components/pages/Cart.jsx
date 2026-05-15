import { useContext } from 'react'
import { CartContext } from '../../context/CartContext'
import { Link } from 'react-router-dom'

function Cart() {

  const { cart, removeFromCart } =
    useContext(CartContext)

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.total,
    0
  )

  if (cart.length === 0) {

    return (

      <div className='empty-cart'>

        <h2>Your Cart Is Empty</h2>

        <Link to='/events'>

          <button>
            Browse Events
          </button>

        </Link>

      </div>

    )
  }

  return (

    <div className='cart-page'>

      <h1>Booking Cart</h1>

      <div className='cart-container'>

        {cart.map(item => (

          <div
            key={item.id}
            className='cart-item'
          >

            <div>

              <h3>{item.title}</h3>

              <p>
                Venue: {item.venue}
              </p>

              <p>
                Seats:
                {item.seats.join(', ')}
              </p>

              <p>
                Total: ₹{item.total}
              </p>

            </div>

            <div className='cart-buttons'>

              <button
                onClick={() =>
                  removeFromCart(item.cartId)
                }
              >
                Remove
              </button>

            </div>

          </div>

        ))}

      </div>

      <div className='cart-total'>

        <h2>
          Grand Total: ₹{totalPrice}
        </h2>

        <Link to='/checkout'>

          <button>
            Proceed To Checkout
          </button>

        </Link>

      </div>

    </div>

  )
}
export default Cart
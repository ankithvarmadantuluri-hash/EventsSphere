import { createContext, useState } from 'react'

export const CartContext = createContext()

export const CartProvider = ({
  children
}) => {

  const [cart, setCart] = useState([])

 const [orders, setOrders] =
  useState(

    JSON.parse(
      localStorage.getItem('orders')
    ) || []

  )

  // ADD TO CART
  const addToCart = item => {

    setCart([...cart, item])
  }

  // REMOVE FROM CART
  const removeFromCart = cartId => {

    // FIND ITEM
    const itemToRemove =
      cart.find(
        item => item.cartId === cartId
      )

    // GET BOOKED SEATS
    const bookedSeats =
      JSON.parse(
        localStorage.getItem(
          'bookedSeats'
        )
      ) || []

    // REMOVE SEATS
    const updatedSeats =
      bookedSeats.filter(
        seat =>
          !itemToRemove.seats.includes(
            seat
          )
      )

    // UPDATE STORAGE
    localStorage.setItem(
      'bookedSeats',
      JSON.stringify(updatedSeats)
    )

    // REMOVE ITEM
    setCart(
      cart.filter(
        item => item.cartId !== cartId
      )
    )
  }

  // PLACE ORDER
  const placeOrder = () => {

  const updatedOrders = [
    ...orders,
    ...cart
  ]

  // UPDATE STATE
  setOrders(updatedOrders)

  // SAVE TO STORAGE
  localStorage.setItem(
    'orders',
    JSON.stringify(updatedOrders)
  )

  // CLEAR CART
  setCart([])
}
  const cancelOrder = cartId => {

  // FIND ORDER
  const orderToCancel =
    orders.find(
      item => item.cartId === cartId
    )

  // GET BOOKED SEATS
  const bookedSeats =
    JSON.parse(
      localStorage.getItem(
        'bookedSeats'
      )
    ) || []

  // REMOVE ORDER SEATS
  const updatedSeats =
    bookedSeats.filter(
      seat =>
        !orderToCancel.seats.includes(
          seat
        )
    )

  // UPDATE SEATS
  localStorage.setItem(
    'bookedSeats',
    JSON.stringify(updatedSeats)
  )

  // REMOVE ORDER
  const updatedOrders =
    orders.filter(
      item => item.cartId !== cartId
    )

  setOrders(updatedOrders)

  // UPDATE STORAGE
  localStorage.setItem(
    'orders',
    JSON.stringify(updatedOrders)
  )
}

  return (

    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        orders,
       placeOrder,
cancelOrder
      }}
    >

      {children}

    </CartContext.Provider>

  )
}
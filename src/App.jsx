import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'

import Home from './components/pages/Home'

import Events from './components/pages/Events'

import Login from './components/pages/Login'

import EventDetails from './components/pages/EventDetails'

import Cart from './components/pages/Cart'

import Dashboard from './components/pages/Dashboard'

import Checkout from './components/pages/Checkout'

import Orders from './components/pages/Orders'

import ProtectedRoute from './components/ProtectedRoute'

function App() {

  return (

    <>

      <Navbar />

      <Routes>

        <Route
          path='/'
          element={<Home />}
        />

        <Route
          path='/events'
          element={<Events />}
        />

        <Route
          path='/login'
          element={<Login />}
        />

        <Route
          path='/event/:id'
          element={<EventDetails />}
        />

        <Route
          path='/cart'
          element={
            <ProtectedRoute>

              <Cart />

            </ProtectedRoute>
          }
        />

        <Route
          path='/dashboard'
          element={
            <ProtectedRoute>

              <Dashboard />

            </ProtectedRoute>
          }
        />

        <Route
          path='/checkout'
          element={
            <ProtectedRoute>

              <Checkout />

            </ProtectedRoute>
          }
        />

        <Route
          path='/orders'
          element={
            <ProtectedRoute>

              <Orders />

            </ProtectedRoute>
          }
        />

      </Routes>

    </>

  )
}

export default App
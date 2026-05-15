import { useNavigate } from 'react-router-dom'
function Home() {
    const navigate = useNavigate()
  return (

    <div className='home-page'>

      {/* HERO SECTION */}

      <section className='hero-section'>

        <h1>EventSphere</h1>

        <p>
          Your one-stop destination for booking
          concerts, comedy shows, conferences,
          cultural events and live experiences.
        </p>

        <button
  onClick={() => navigate('/events')}
>
  Explore Events
</button>

      </section>

      {/* ABOUT SECTION */}

      <section className='about-section'>

        <h2>About The App</h2>

        <p>
          EventSphere is a modern event booking
          platform developed using ReactJS.
          Users can browse events, select seats,
          manage bookings, securely login and
          experience a smooth ticket booking
          workflow.
        </p>

        <p>
          This application demonstrates advanced
          frontend development concepts including
          routing, authentication, Context API,
          protected routes, hooks and dynamic UI
          rendering.
        </p>

      </section>

      {/* CONTACT SECTION */}

      <section className='contact-section'>

        <h2>Contact Us</h2>

        <p>Email: eventsphere@gmail.com</p>

        <p>Phone: +91 9876543210</p>

        <p>Location: Hyderabad, India</p>

      </section>

      {/* FOOTER */}

      <footer className='footer'>

        <p>
          © 2026 EventSphere.
          All Rights Reserved.
        </p>

      </footer>

    </div>

  )
}

export default Home
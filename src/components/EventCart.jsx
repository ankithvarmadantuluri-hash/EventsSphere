import { Link } from 'react-router-dom'

function EventCard({ event }) {
  return (
    <div className='card'>
      <img src={event.image} alt={event.title} />

      <h3>{event.title}</h3>
      <p>{event.venue}</p>
      <p>{event.date}</p>
      <p>₹{event.price}</p>

      <Link to={`/event/${event.id}`}>
        <button>View Details</button>
      </Link>
    </div>
  )
}

export default EventCard
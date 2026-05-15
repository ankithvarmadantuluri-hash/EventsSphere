import events from '../../data/events'
import EventCard from '../EventCart'

function Events() {
  return (
    <div className='events-container'>
      {events.map(event => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  )
}

export default Events
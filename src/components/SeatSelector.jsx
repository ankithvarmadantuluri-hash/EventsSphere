import { useEffect, useState } from 'react'

function SeatSelector({
  ticketPrice,
  onSeatSelect,
  eventId
}) {

  const totalSeats = 30
  const blockedSeatMap = {

  1: [2, 5, 9, 14],
  2: [1, 6, 11, 18],
  3: [4, 8, 15, 22],
  4: [3, 7, 12, 25],
  5: [5, 10, 20, 28],
  6: [2, 13, 19, 24],
  7: [6, 9, 17, 30],
  8: [1, 4, 14, 27],
  9: [8, 12, 21, 29],
  10: [7, 11, 18, 26],
  11: [3, 15, 22, 30],
  12: [5, 10, 16, 23]

}

const randomBlockedSeats =
  blockedSeatMap[eventId] || []
  // LOAD BOOKED SEATS
  const [bookedSeats, setBookedSeats] =
    useState([])

  // SELECTED SEATS
  const [selectedSeats, setSelectedSeats] =
    useState([])

  // LOAD FROM LOCAL STORAGE
  useEffect(() => {

    const savedSeats =
      JSON.parse(
        localStorage.getItem('bookedSeats')
      ) || []

    setBookedSeats(savedSeats)

  }, [])

  // HANDLE CLICK
  const handleSeatClick = seatNumber => {

    // IF ALREADY BOOKED
    if (

  bookedSeats.includes(seatNumber) ||

  randomBlockedSeats.includes(
    seatNumber
  )

) {
  return
}

    // REMOVE IF ALREADY SELECTED
    if (
      selectedSeats.includes(seatNumber)
    ) {

      setSelectedSeats(
        selectedSeats.filter(
          seat => seat !== seatNumber
        )
      )

    } else {

      // ADD NEW SEAT
      setSelectedSeats([
        ...selectedSeats,
        seatNumber
      ])
    }
  }

  const totalAmount =
    selectedSeats.length * ticketPrice

  // CONFIRM BOOKING
  const confirmSeats = () => {

    const updatedBookedSeats = [
      ...bookedSeats,
      ...selectedSeats
    ]

    // SAVE TO LOCAL STORAGE
    localStorage.setItem(
      'bookedSeats',
      JSON.stringify(updatedBookedSeats)
    )

    setBookedSeats(updatedBookedSeats)

    onSeatSelect(
      selectedSeats,
      totalAmount
    )

    setSelectedSeats([])
  }

  return (

    <div className='seat-container'>

      <h2>Select Your Seats</h2>

      <div className='seat-grid'>

        {[...Array(totalSeats)].map(
          (_, index) => {

            const seatNumber =
              index + 1

            const isBooked =

  bookedSeats.includes(seatNumber) ||

  randomBlockedSeats.includes(
    seatNumber
  )

            const isSelected =
              selectedSeats.includes(
                seatNumber
              )

            return (

              <div
                key={seatNumber}
                className={`seat
                  ${
                    isBooked
                      ? 'booked'
                      : ''
                  }
                  ${
                    isSelected
                      ? 'selected'
                      : ''
                  }
                `}
                onClick={() =>
                  handleSeatClick(
                    seatNumber
                  )
                }
              >
                {seatNumber}
              </div>

            )
          }
        )}

      </div>

      <div className='seat-info'>

        <p>
          Selected Seats:
          {
            selectedSeats.length > 0
              ? selectedSeats.join(', ')
              : ' None'
          }
        </p>

        <p>
          Total Amount:
          ₹{totalAmount}
        </p>

        <button
          disabled={
            selectedSeats.length === 0
          }
          onClick={confirmSeats}
        >
          Confirm Seats
        </button>

      </div>

    </div>

  )
}

export default SeatSelector

import { useEffect, useState } from 'react'
import axios from 'axios'

function MyBookings() {

  const [bookings, setBookings] = useState([])

  const getBookings = async () => {
    try {
      const response = await axios.get(
        'https://eventconnect-hkaz.onrender.com/bookings'
      )

      setBookings(response.data)

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getBookings()
  }, [])

  return (
    <div className="container py-5">

      <h2>My Bookings</h2>
      <p>View your submitted booking enquiries.</p>

      <div className="row g-4 mt-3">

        {bookings.length > 0 ? (

          bookings.map((booking) => (

            <div className="col-md-6" key={booking.id}>

              <div className="card shadow-sm p-3">

                <h5>{booking.customerName}</h5>

                <p>Phone: {booking.phone}</p>

                <p>Provider ID: {booking.providerId}</p>

                <p>Event Date: {booking.eventDate}</p>

                <p>Message: {booking.message}</p>

                <span className="badge bg-warning text-dark">
                  {booking.status}
                </span>

              </div>

            </div>

          ))

        ) : (

          <h5>No bookings found.</h5>

        )}

      </div>

    </div>
  )
}

export default MyBookings

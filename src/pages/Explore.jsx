import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllProvidersAPI } from '../services/api'
import { FaStar, FaMapMarkerAlt } from 'react-icons/fa'

function Explore() {
  const [teams, setTeams] = useState([])

  const getAllProviders = async () => {
    try {
      const response = await getAllProvidersAPI()
      setTeams(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getAllProviders()
  }, [])

  return (
    <div className="container py-5">

      <h2>Explore Event Services</h2>
      <p>Find the perfect professionals for your events.</p>

      <div className="row g-4 mt-3">

        {teams.map((team) => (
          <div className="col-md-6 col-lg-4" key={team.id}>

            <div className="team-card">

              <img
                src={team.image}
                alt={team.name}
                className="team-image"
              />

              <div className="team-content">

                <div className="d-flex justify-content-between">
                  <span className="team-category">
                    {team.category}
                  </span>

                  <span className="team-rating">
                    <FaStar /> {team.rating}
                  </span>
                </div>

                <h5>{team.name}</h5>

                <p className="team-location">
                  <FaMapMarkerAlt /> {team.location}
                </p>

                <hr />

                <h5 className="team-price">
                  Starting from ₹{team.price}
                </h5>

                <Link
                  to={`/team/${team.id}`}
                  className="team-details-btn"
                >
                  View Details
                </Link>

              </div>
            </div>

          </div>
        ))}

      </div>
    </div>
  )
}

export default Explore
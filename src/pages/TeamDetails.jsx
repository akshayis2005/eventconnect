import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'


function TeamDetails() {

  const { id } = useParams()

  const [team, setTeam] = useState(null)

  const getTeamDetails = async () => {
    try {
      const response = await axios.get(
        `http://localhost:3001/providers/${id}`
      )

      setTeam(response.data)

    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getTeamDetails()
  }, [id])

  if (!team) {
    return <h3 className="text-center mt-5">Loading...</h3>
  }

  return (
    <div className="container py-5">

      <div className="row g-4">

        <div className="col-md-6">
          <img
            src={team.image}
            alt={team.name}
            className="img-fluid rounded"
          />
        </div>

        <div className="col-md-6">

          <h2>{team.name}</h2>

          <p>{team.category}</p>

          <p>{team.location}</p>

          <h4>₹{team.price}</h4>

          <p>⭐ {team.rating}</p>
          <p><span className=''>Contact:</span> {team.email}</p>

          <p>{team.description}</p>

          <Link
  to={`/booking/${team.id}`}
  className="btn btn-primary mt-3"
>
  Book This Team
</Link>

        </div>

      </div>

    </div>
  )
}

export default TeamDetails
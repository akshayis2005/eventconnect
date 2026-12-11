
import {useEffect,useState} from 'react'
import { Link } from 'react-router-dom'
import {
  FaHeart,
  FaSearch,
  FaMapMarkerAlt,
  FaArrowRight,
  FaStar,
  FaCamera,
  FaUtensils,
  FaMusic,
  FaRing,
  FaBuilding
} from 'react-icons/fa'
import { getAllProvidersAPI } from '../services/api'



function Home() {
  
     const [teams,setTeams] = useState([])

     useEffect(()=>{
      getAllProviders()
     },[])
     const getAllProviders = async()=>{
      try{
        const response = await getAllProvidersAPI()
        setTeams(response.data)
      }catch(error){
        console.log(error);
        
      }
     }

    

  const categories = [
    { name: 'Wedding Planning', icon: <FaRing /> },
    { name: 'Decoration', icon: <FaBuilding /> },
    { name: 'Catering', icon: <FaUtensils /> },
    { name: 'Photography', icon: <FaCamera /> },
    { name: 'Stage Shows', icon: <FaMusic /> }
  ]



  return (
    <>
      {/* NAVBAR */}

      <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3">
        <div className="container">

          <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
            <FaHeart className="brand-icon" />
            <div>
              <h4 className="brand-name mb-0">EventConnect</h4>
              <small className="text-muted">
                Discover. Connect. Celebrate.
              </small>
            </div>
          </Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mainNavbar">

            <ul className="navbar-nav mx-auto gap-lg-3">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/explore">
                  Explore Services
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/explore">
                  Find Teams
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/bookings">
                  My Bookings
                </Link>
              </li>
            </ul>

            <Link to="/manage-teams" className="btn business-btn">
              List Your Business
            </Link>

          </div>
        </div>
      </nav>


      {/* HERO SECTION */}

      <section className="hero-section">
        <div className="hero-overlay">
          <div className="container text-center">

            <span className="hero-tag">
              YOUR EVENT, OUR EXPERTS
            </span>

            <h1>
              Make Your Events
              <br />
              <span>Unforgettable</span>
            </h1>

            <p>
              Discover the best event planners, decorators,
              caterers and entertainment teams in Kerala.
            </p>

            <div className="hero-search">

              <div className="search-field">
                <FaSearch />
                <input
                  type="text"
                  placeholder="What service are you looking for?"
                />
              </div>

              <div className="search-field">
                <FaMapMarkerAlt />
                <select>
                  <option value="">Select District</option>
                  <option>Kannur</option>
                  <option>Kozhikode</option>
                  <option>Wayanad</option>
                  <option>Ernakulam</option>
                  <option>Thrissur</option>
                  <option>Malappuram</option>
                </select>
              </div>

              <Link to="/explore" className="hero-search-btn">
                Search <FaArrowRight />
              </Link>

            </div>

            <div className="hero-bottom-text">
              <span>Wedding</span>
              <span>Decoration</span>
              <span>Catering</span>
              <span>Photography</span>
            </div>

          </div>
        </div>
      </section>


      {/* CATEGORIES SECTION */}

      <section className="categories-section py-5">
        <div className="container">

          <div className="section-heading text-center mb-5">
            <span>EXPLORE SERVICES</span>
            <h2>Everything You Need for Your Event</h2>
            <p>Find the perfect professionals for every occasion.</p>
          </div>

          <div className="row g-4">

            {categories.map((category, index) => (
              <div className="col-6 col-md-4 col-lg" key={index}>
                <Link
                  to="/explore"
                  className="category-card"
                >
                  <div className="category-icon">
                    {category.icon}
                  </div>

                  <h6>{category.name}</h6>
                </Link>
              </div>
            ))}

          </div>
        </div>
      </section>


      {/* FEATURED TEAMS */}

      <section className="featured-section py-5">
        <div className="container">

          <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">

            <div className="section-heading">
              <span>TOP PROFESSIONALS</span>
              <h2>Featured Event Teams</h2>
              <p>Meet some of the best event professionals in Kerala.</p>
            </div>

            <Link to="/explore" className="view-all-btn">
              View All <FaArrowRight />
            </Link>

          </div>

          <div className="row g-4">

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

                    <div className="d-flex justify-content-between align-items-center">

                      <div>
                        <small>Starting from</small>
                        <h5 className="team-price">{team.price}</h5>
                      </div>

                      <Link
                        to={`/team/${team.id}`}
                        className="team-details-btn"
                      >
                        View Details
                      </Link>

                    </div>

                  </div>
                </div>

              </div>
            ))}

          </div>
        </div>
      </section>


      {/* WHY CHOOSE US */}

      <section className="why-section py-5">
        <div className="container text-center">

          <span>WHY EVENTCONNECT?</span>

          <h2>Making Event Planning Easier</h2>

          <div className="row g-4 mt-4">

            <div className="col-md-4">
              <h4>01</h4>
              <h5>Find the Best Teams</h5>
              <p>Discover professional event teams in one place.</p>
            </div>

            <div className="col-md-4">
              <h4>02</h4>
              <h5>Compare Services</h5>
              <p>Explore different services and their prices.</p>
            </div>

            <div className="col-md-4">
              <h4>03</h4>
              <h5>Easy Booking</h5>
              <p>Contact your preferred team through our platform.</p>
            </div>

          </div>
        </div>
      </section>


      {/* FOOTER */}

      <footer className="footer-section">
        <div className="container py-5">

          <div className="row g-4">

            <div className="col-md-5">
              <h3>
                <FaHeart /> EventConnect
              </h3>

              <p>
                Connecting customers with the best event
                professionals across Kerala.
              </p>
            </div>

            <div className="col-md-3">
              <h5>Quick Links</h5>
              <Link to="/">Home</Link>
              <Link to="/explore">Explore Services</Link>
              <Link to="/bookings">My Bookings</Link>
            </div>

            <div className="col-md-4">
              <h5>For Event Professionals</h5>
              <Link to="/manage-teams">List Your Business</Link>
              <p>Grow your event business with EventConnect.</p>
            </div>

          </div>

          <hr />

          <p className="text-center mb-0">
            © 2026 EventConnect. All Rights Reserved.
          </p>

        </div>
      </footer>

    </>
  )
}

export default Home

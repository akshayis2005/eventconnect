
import React from 'react'
import { Link } from 'react-router-dom'
import { FaHeart } from 'react-icons/fa'

function Navbar() {
  return (
    <nav className="navbar navbar-expand-xl bg-white shadow-sm py-3">
      <div className="container">

        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <FaHeart className="brand-icon" />
          <div>
            <h4 className="mb-0 fw-bold brand-name">EventConnect</h4>
            <small className="text-muted">
              Discover. Connect. Celebrate.
            </small>
          </div>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">

          <ul className="navbar-nav mx-auto gap-xl-3">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/explore">
                Explore Services
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/teams">Find Teams</Link>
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
  )
}

export default Navbar

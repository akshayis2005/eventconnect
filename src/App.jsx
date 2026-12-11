import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Explore from "./pages/Explore"
import TeamDetails from "./pages/TeamDetails"
import Booking from "./pages/Booking"
import MyBookings from "./pages/MyBookings"
import ManageTeams from './pages/ManageTeams'

function App() {
  

  return (
    <>
    <Routes>
      <Route path="/" element={<Home/>} />
       <Route path="/explore" element={<Explore/>} />
       <Route path="/team/:id" element={<TeamDetails/>} />
       <Route path="/booking/:id" element={<Booking/>} />
       <Route path="/bookings" element={<MyBookings/>} />
<Route path="/manage-teams" element={<ManageTeams />} />
    </Routes>
    </>
  )
}

export default App

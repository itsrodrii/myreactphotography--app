import { NavLink } from "react-router-dom"

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>React Photography</h2>
      <nav>
        <NavLink to="/" className={({isActive}) => isActive ? "active-link" : ""}>Home</NavLink>
        <NavLink to="/search" className={({isActive}) => isActive ? "active-link" : ""}>Search</NavLink>
        <NavLink to="/collections" className={({isActive}) => isActive ? "active-link" : ""}>Collections</NavLink>
      </nav>
    </div>
  )
}

export default Sidebar
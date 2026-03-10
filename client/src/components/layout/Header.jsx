import { useAuth } from "../../context/AuthContext"
import { Link } from "react-router-dom"

const Header = () => {

  const { user, logout, isAuthenticated } = useAuth()

  return (
    <nav>

      {isAuthenticated() ? (
        <>
          <span>Hello {user?.name}</span>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
        </>
      )}

    </nav>
  )
}

export default Header
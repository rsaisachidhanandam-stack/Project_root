import { createContext, useContext, useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)

  const navigate = useNavigate()

  // restore auth on refresh
  useEffect(() => {

    const storedUser = localStorage.getItem("user")
    const storedToken = localStorage.getItem("token")

    if (storedUser && storedToken) {
      setUser (JSON.parse(storedUser))
      setToken(storedToken)
    }

    setLoading(false)

  }, [])

  // login function
  const login = (userData, jwtToken) => {

    setUser(userData)
    setToken(jwtToken)

    localStorage.setItem("user", JSON.stringify(userData))
    localStorage.setItem("token", jwtToken)

    navigate("/dashboard")
  }

  // logout function
  const logout = () => {

    setUser(null)
    setToken(null)

    localStorage.removeItem("user")
    localStorage.removeItem("token")

    navigate("/login")
  }

  // helper
  const isAuthenticated = () => {
    return !!token
  }

  const value = {
    user,
    token,
    loading,
    login,
    logout,
    isAuthenticated
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// custom hook
export const useAuth = () => {
  return useContext(AuthContext)
}
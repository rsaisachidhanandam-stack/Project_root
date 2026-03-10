import { useAuth } from "../context/AuthContext"

const Login = () => {
  const { login } = useAuth()

  const handleSubmit = () => {
    const user = {
      name: "Sai",
      email: "sai@example.com"
    }

    const token = "fake-jwt-token"

    login(user, token)
  }

  return (
    <div>
      <h1>Login Page</h1>
      <button onClick={handleSubmit}>Login</button>
    </div>
  )
}

export default Login
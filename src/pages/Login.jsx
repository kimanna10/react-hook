import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import FormField from "../components/FormField"
import { useNavigate } from "react-router"


function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const { user, login } = useAuth()
    const navigate = useNavigate()


    const handleSubmit = (e) => {
        e.preventDefault()
        const success = login(email, password)
        if (success) {
            navigate("/profile")
        } else {
            setError("Неверные данные!")
        }
    }

    return (
        <main className="min-h-screen flex justify-center items-center">
            <form onSubmit={handleSubmit} className="p-8 bg-blue-700 w-full">
                <h1>Login Page</h1>
                <FormField
                    label="Email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={error}
                    placeholder="Enter email"
                />
                <FormField
                    label="Password"
                    name="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    error={error}
                    placeholder="Enter password"
                />
                <button type="submit">Login</button>
            </form>
        </main>
    )
}
export default Login
import { useAuth } from "../context/AuthContext"
function Profile() {
    const { user, logout } = useAuth() // вытащить из коробки


    return (
        <main>
            <div>
                <h1>Profile Page</h1>
                <p>ID: {user.id}</p>
                <p>Username: {user.name}</p>
                <p>Email: {user.email} </p>
            </div>
            <button onClick={logout}>Logout</button>
        </main>
    )
}
export default Profile
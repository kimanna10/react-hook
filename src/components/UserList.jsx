import { useState, useEffect } from "react"
import { getUsers } from "../services/users"
import UserCard from "./UserCard"

function UserList() {
    const [users, setUsers] = useState([])
    const [error, setError] = useState(null)
    const [reload, setReload] = useState(0)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function loadUsers() {
            try {
                setLoading(true)
                setError(null)
                const data = await getUsers()
                setUsers(data)
            } catch (error) {
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }
        loadUsers()
    }, [reload])

    if (loading) {
        return (
            <div className="p-4">
                <p className="text-yellow-300">Идет загрузка...</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="p-4">
                <p className="text-red-500">{error}</p>
                <button onClick={() => setReload(prev => prev + 1)} className="bg-amber-50 text-black p-2 cursor-pointer">Загрузить снова</button>
            </div>
        )
    }

    return (
        <div className="p-4">
            <h2 className="mb-2">Список пользователей</h2>
            <div className="flex gap-2 flex-wrap">
                {users.map(user => (
                    <UserCard user={user} key={user.id} />
                ))}
            </div>
        </div>
    )
}
export default UserList
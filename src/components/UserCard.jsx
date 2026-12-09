function UserCard({ user }) {
    return (
        <div className="flex flex-col bg-amber-50 p-2 text-black">
            <h3>{user.name}</h3>
            <p>@{user.username}</p>
            <p>{user.address.street} {user.address.suite} {user.address.city}</p>
            <a href={`mailto:${user.email}`}>{user.email}</a>
            <a href={`tel:${user.phone}`}>{user.phone}</a>
            <a href={user.website}>{user.website}</a>
        </div >
    )
}
export default UserCard
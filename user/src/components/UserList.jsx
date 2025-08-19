import UserItem from "./UserItem";

export default function UserList({ users, deleteUser, startEditUser }) {
  return (
    <div className="user-list">
      <h2>User List</h2>
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        users.map((user) => (
          <UserItem
            key={user.id}
            user={user}
            deleteUser={deleteUser}
            startEditUser={startEditUser}
          />
        ))
      )}
    </div>
  );
}

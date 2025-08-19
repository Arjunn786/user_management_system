export default function UserItem({ user, deleteUser, startEditUser }) {
  return (
    <div className="user-item">
      <span>
        <strong>{user.name}</strong> — {user.role}
      </span>
      <div className="actions">
        <button onClick={() => startEditUser(user)}>Edit</button>
        <button onClick={() => deleteUser(user.id)}>Delete</button>
      </div>
    </div>
  );
}

import { useState } from "react";

export default function EditUserForm({ user, updateUser, cancelEdit }) {
  const [name, setName] = useState(user.name);
  const [role, setRole] = useState(user.role);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateUser(user.id, name, role);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Edit User</h2>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />
      <button type="submit">Update</button>
      <button type="button" onClick={cancelEdit}>Cancel</button>
    </form>
  );
}

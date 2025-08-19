import { useState } from "react";
import AddUserForm from "./components/AddUserForm";
import EditUserForm from "./components/EditUserForm";
import UserList from "./components/UserList";
import "./App.css";

export default function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "Alice", role: "Admin" },
    { id: 2, name: "Bob", role: "Editor" },
  ]);
  const [editingUser, setEditingUser] = useState(null);

  const addUser = (name, role) => {
    const newUser = {
      id: Date.now(),
      name,
      role,
    };
    setUsers([...users, newUser]);
  };

  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const startEditUser = (user) => {
    setEditingUser(user);
  };

  const updateUser = (id, name, role) => {
    setUsers(
      users.map((user) =>
        user.id === id ? { ...user, name, role } : user
      )
    );
    setEditingUser(null);
  };

  return (
    <div className="container">
      <h1>User Management App</h1>
      <AddUserForm addUser={addUser} />
      {editingUser && (
        <EditUserForm
          user={editingUser}
          updateUser={updateUser}
          cancelEdit={() => setEditingUser(null)}
        />
      )}
      <UserList
        users={users}
        deleteUser={deleteUser}
        startEditUser={startEditUser}
      />
    </div>
  );
}

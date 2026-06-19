import axios from "axios";
import { useEffect, useState } from "react";

const UpdateUser = () => {
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);
  const [newName, setNewName] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:3000/users")
      .then((res) => setUsers(res.data));
  }, []);

  const handleUpdate = (id) => {
    axios
      .put(`http://localhost:3000/users/${id}`, {
        name: newName,
        username: newUsername,
      })
      .then((res) => {
        setUsers(
          users.map((user) =>
            user.id === id
              ? { ...user, name: newName, username: newUsername }
              : user
          )
        );
        setEditId(null);
        setNewName("");
        setNewUsername("");
      });
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:3000/users/${id}`).then(() => {
      setUsers(users.filter((user) => user.id !== id));
    });
  };

  const handleCreate = () => {
    const newUser = {
      name: newName,
      username: newUsername,
    };
    axios
      .post("http://localhost:3000/users", newUser)
      .then((res) => {
        setUsers([...users, res.data]);
        setNewName("");
        setNewUsername("");
        setShowCreate(false);
      });
  };

  return (
    <div className="container">
      <button onClick={() => setShowCreate(!showCreate)}>
        {showCreate ? "Cancel" : "Create"}
      </button>
      {showCreate && (
        <div>
          <input
            type="text"
            placeholder="Name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Username"
            value={newUsername}
            onChange={(e) => setNewUsername(e.target.value)}
          />
          <button onClick={handleCreate}>Save</button>
        </div>
      )}
      {users.map((user) => (
        <div key={user.id} className="user-item">
          <h4>{user.name}</h4>
          <p>{user.username}</p>
          <button
            onClick={() => {
              setEditId(user.id);
              setNewName(user.name);
              setNewUsername(user.username);
            }}
          >
            Edit
          </button>
          <button onClick={() => handleDelete(user.id)}>Delete</button>
          {editId === user.id && (
            <div>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
              <input
                type="text"
                value={newUsername}
                onChange={(e) => setNewUsername(e.target.value)}
              />
              <button onClick={() => handleUpdate(user.id)}>Update</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default UpdateUser;
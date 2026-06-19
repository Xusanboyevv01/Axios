import axios from "axios";
import { useEffect, useState } from "react";

const UpdateUser = () => {

  const [users, setUsers] = useState([]);

  const [editId, setEditId] = useState(null);

  const [newName, setNewName] = useState("");
  const [newUsername, setNewUsername] = useState("");

  const [showCreate, setShowCreate] = useState(false);

  // GET USERS
  useEffect(() => {
    axios
      .get("http://localhost:3000/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err));
  }, []);

  // UPDATE USER
  const handleUpdate = (id) => {
    axios
      .put(`http://localhost:3000/users/${id}`, {
        name: newName,
        username: newUsername,
      })
      .then(() => {
        setUsers(
          users.map((user) =>
            user.id === id
              ? {
                  ...user,
                  name: newName,
                  username: newUsername,
                }
              : user
          )
        );

        setEditId(null);
        setNewName("");
        setNewUsername("");
      });
  };

  // DELETE USER
  const handleDelete = (id) => {
    axios
      .delete(`http://localhost:3000/users/${id}`)
      .then(() => {
        setUsers(users.filter((user) => user.id !== id));
      });
  };

  // CREATE USER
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
    <div>

      <button onClick={() => setShowCreate(!showCreate)}>
        Create User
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

          <button onClick={handleCreate}>Add</button>
        </div>
      )}

      {users.map((user) => (
        <div key={user.id}>

          {editId === user.id ? (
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

              <button onClick={() => handleUpdate(user.id)}>
                Save
              </button>

            </div>
          ) : (
            <div>

              <h2>{user.name}</h2>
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

              <button onClick={() => handleDelete(user.id)}>
                Delete
              </button>

            </div>
          )}

        </div>
      ))}

    </div>
  );
};

export default UpdateUser;
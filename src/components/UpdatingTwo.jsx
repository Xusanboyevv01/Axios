import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [users, setUsers] = useState([]);

  const [showCreate, setShowCreate] = useState(false);

  const [createName, setCreateName] = useState("");
  const [createUsername, setCreateUsername] = useState("");

  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editUsername, setEditUsername] = useState("");



  useEffect(() => {
    axios
      .get("http://localhost:3000/users")
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);




  const handleCreate = () => {

    const newUser = {
      id: Date.now(),
      name: createName,
      username: createUsername,
    };

    setUsers([...users, newUser]);

    setCreateName("");
    setCreateUsername("");

    setShowCreate(false);
  };




  const handleDelete = (id) => {
    const filtered = users.filter((user) => user.id !== id);

    setUsers(filtered);
  };




  const handleUpdate = (id) => {

    const updatedUsers = users.map((user) => {

      if (user.id === id) {
        return {
          ...user,
          name: editName,
          username: editUsername,
        };
      }

      return user;
    });

    setUsers(updatedUsers);

    setEditId(null);
    setEditName("");
    setEditUsername("");
  };




  return (
    <div className="container">

      <button onClick={() => setShowCreate((prev) => !prev)}>
        Create
      </button>



      {showCreate && (
        <div>

          <input
            type="text"
            placeholder="name"
            value={createName}
            onChange={(e) => setCreateName(e.target.value)}
          />

          <input
            type="text"
            placeholder="username"
            value={createUsername}
            onChange={(e) => setCreateUsername(e.target.value)}
          />

          <button onClick={handleCreate}>
            Save
          </button>

        </div>
      )}




      {users.map((user) => (
        <div key={user.id} className="card">

          <h1>{user.name}</h1>
          <h2>{user.username}</h2>



          <button
            onClick={() => {
              setEditId(user.id);
              setEditName(user.name);
              setEditUsername(user.username);
            }}
          >
            Update
          </button>



          <button onClick={() => handleDelete(user.id)}>
            Delete
          </button>



          {editId === user.id && (
            <div>

              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />

              <input
                type="text"
                value={editUsername}
                onChange={(e) => setEditUsername(e.target.value)}
              />

              <button onClick={() => handleUpdate(user.id)}>
                Save
              </button>

            </div>
          )}

        </div>
      ))}

    </div>
  );
}

export default App;
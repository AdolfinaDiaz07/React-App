import React, { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ GET request - fetch users
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
        setLoading(false);
      });
  }, []);

  // ✅ POST request - add new user
  const addUser = async () => {
    try {
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/users",
        {
          name: newUser,
        }
      );
      setUsers([...users, response.data]);
      setNewUser("");
    } catch (error) {
      console.error("Error adding user:", error);
    }
  };

  // ✅ PUT request - update user
  const updateUser = async (id) => {
    try {
      const response = await axios.put(
        `https://jsonplaceholder.typicode.com/users/${id}`,
        {
          name: "Updated User",
        }
      );
      setUsers(users.map((u) => (u.id === id ? response.data : u)));
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  // ✅ DELETE request - remove user
  const deleteUser = async (id) => {
    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`);
      setUsers(users.filter((u) => u.id !== id));
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  if (loading) return <p>Loading users...</p>;

  return (
    <div>
      <h2>User List (Axios API Example)</h2>

      <input
        type="text"
        value={newUser}
        onChange={(e) => setNewUser(e.target.value)}
        placeholder="Enter new user name"
      />
      <button onClick={addUser}>Add User</button>

      <ul>
        {users.slice(0, 5).map((user) => (
          <li key={user.id}>
            {user.name}{" "}
            <button onClick={() => updateUser(user.id)}>Update</button>
            <button onClick={() => deleteUser(user.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
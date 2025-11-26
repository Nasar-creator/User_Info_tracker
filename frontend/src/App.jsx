import React, { useState, useEffect } from "react";
import { apiRequest } from "./api/axiosConfig";
import UserForm from "./component/UserForm";
import UserTable from "./component/UserTable";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const fetchUsers = async () => {
    try {
      const data = await apiRequest("GET", "/getUsers");
      setUsers(data);
    } catch (err) {}
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const addUser = async (userData) => {
    try {
      await apiRequest("POST", "/createUser", userData);
      fetchUsers();
    } catch (err) {
      alert("Failed to add user");
    }
  };

  const updateUser = async (id, updatedData) => {
    try {
      await apiRequest("PUT", `/updateUser/${id}`, updatedData);
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      alert("Failed to update user");
    }
  };

  const deleteUser = async (id) => {
    try {
      await apiRequest("DELETE", `/deleteUser/${id}`);
      fetchUsers();
    } catch (err) {
      alert("Failed to delete user");
    }
  };

  return (
    <div className="App">
      <h1>MERN Stack CRUD Project</h1>

      <button className="btn-refresh" onClick={fetchUsers}>
        Refresh Data
      </button>

      <UserForm
        addUser={addUser}
        updateUser={updateUser}
        editingUser={editingUser}
        setEditingUser={setEditingUser}
      />

      <UserTable
        users={users}
        deleteUser={deleteUser}
        editUser={setEditingUser}
      />
    </div>
  );
}

export default App;

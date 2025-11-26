import React, { useState, useEffect } from "react";

const UserForm = ({ addUser, updateUser, editingUser, setEditingUser }) => {
  const [user, setUser] = useState({ name: "", email: "", dob: "" });
  const [errors, setErrors] = useState({ name: true, email: true });

  const nameRegex = /^[A-Za-z ]{3,}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  useEffect(() => {
    if (editingUser) {
      setUser({
        name: editingUser.name,
        email: editingUser.email,
        dob: editingUser.dob?.split("T")[0] || "",
      });

      setErrors({
        name: !nameRegex.test(editingUser.name),
        email: !emailRegex.test(editingUser.email),
      });
    } else {
      setUser({ name: "", email: "", dob: "" });
      setErrors({ name: true, email: true });
    }
  }, [editingUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser({ ...user, [name]: value });

    if (name === "name") {
      setErrors((prev) => ({ ...prev, name: !nameRegex.test(value) }));
    }

    if (name === "email") {
      setErrors((prev) => ({ ...prev, email: !emailRegex.test(value) }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingUser) {
      updateUser(editingUser._id, user);
    } else {
      addUser(user);
    }

    setUser({ name: "", email: "", dob: "" });
    setErrors({ name: true, email: true });
  };

  const isFormInvalid = errors.name || errors.email;

  return (
    <div className="form-container">
      <h3>{editingUser ? "Edit User" : "Add New User"}</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={user.name}
          onChange={handleChange}
          required
        />
        {errors.name && user.name && (
          <p className="error">Name must be at least 3 letters</p>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={user.email}
          onChange={handleChange}
          required
        />
        {errors.email && user.email && (
          <p className="error">Invalid email format</p>
        )}

        <input
          type="date"
          name="dob"
          value={user.dob}
          onChange={handleChange}
          required
        />

        <button type="submit" className="btn-submit" disabled={isFormInvalid}>
          {editingUser ? "Update" : "Add"}
        </button>

        {editingUser && (
          <button
            type="button"
            className="btn-cancel"
            onClick={() => {
              setEditingUser(null);
              setUser({ name: "", email: "", dob: "" });
              setErrors({ name: true, email: true });
            }}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
};

export default UserForm;

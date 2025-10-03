import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./UserDetails.css";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUsers,
  selectUserById,
  selectUsersStatus,
  updateUser,
  deleteUser,
} from "./store/userSlice";
import "./UserDetails.css";

export default function UserDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const status = useSelector(selectUsersStatus);
  const user = useSelector(selectUserById(id));

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
    companyName: "",
    street: "",
    city: "",
  });

  const handleDeleteUser = () => {
    dispatch(deleteUser(user.id));
  };

  useEffect(() => {
    if (!user && status === "idle") {
      dispatch(fetchUsers());
    }
  }, [user, status, dispatch]);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        website: user.website || "",
        companyName: user.company?.name || "",
        street: user.address?.street || "",
        city: user.address?.city || "",
      });
    }
  }, [user]);

  if (!user && status === "loading") return <p> Loading </p>;
  if (!user)
    return (
      <div>
        <p>User has not been found</p>
        <Link to="/"> Go back to all users</Link>
      </div>
    );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };
  const handleStartEdit = () => setIsEditing(true);

  const handleCancel = () => {
    setForm({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      website: user.website || "",
      companyName: user.company?.name || "",
      street: user.address?.street || "",
      city: user.address?.city || "",
    });
    setIsEditing(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      alert("Name and Email are required.");
      return;
    }

    const updates = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      website: form.website.trim(),
      company: { name: form.companyName.trim() },
      address: { street: form.street.trim(), city: form.city.trim() },
    };

    dispatch(updateUser({ id: user.id, updates }));
    setIsEditing(false);
  };

  return (
    <div className="userdetails-container">
      {!isEditing ? (
        <>
          <h1 className="ud-title">{user.name}</h1>

          <div className="ud-info">
            <p>
              <span>Email</span>
              {user.email}
            </p>
            {user.phone && (
              <p>
                <span>Phone</span>
                {user.phone}
              </p>
            )}
            {user.website && (
              <p>
                <span>Website</span>
                {user.website}
              </p>
            )}
            {user.company?.name && (
              <p>
                <span>Company</span>
                {user.company.name}
              </p>
            )}
            {user.address && (
              <p>
                <span>Address</span>
                {user.address.street}, {user.address.city}
              </p>
            )}
          </div>

          <div className="ud-actions">
            <button className="btn btn-primary" onClick={handleStartEdit}>
              Edit
            </button>
            <button className="btn btn-danger" onClick={handleDeleteUser}>
              Delete
            </button>
            <Link className="btn btn-ghost" to="/">
              ← Back to Users
            </Link>
          </div>
        </>
      ) : (
        <>
          <h1 className="ud-title">Edit User</h1>

          <form onSubmit={handleSave} className="ud-form">
            <label className="field">
              <span className="field-label">
                Name<span className="req">*</span>
              </span>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>

            <label className="field">
              <span className="field-label">
                Email<span className="req">*</span>
              </span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>

            <label className="field">
              <span className="field-label">Phone</span>
              <input name="phone" value={form.phone} onChange={handleChange} />
            </label>

            <label className="field">
              <span className="field-label">Website</span>
              <input
                name="website"
                value={form.website}
                onChange={handleChange}
              />
            </label>

            <label className="field full">
              <span className="field-label">Company</span>
              <input
                name="companyName"
                value={form.companyName}
                onChange={handleChange}
              />
            </label>

            <label className="field">
              <span className="field-label">Street</span>
              <input
                name="street"
                value={form.street}
                onChange={handleChange}
              />
            </label>

            <label className="field">
              <span className="field-label">City</span>
              <input name="city" value={form.city} onChange={handleChange} />
            </label>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Save
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={handleCancel}
              >
                Cancel
              </button>
              <Link className="btn btn-ghost" to="/">
                ← Back
              </Link>
            </div>
          </form>
        </>
      )}
    </div>
  );
}

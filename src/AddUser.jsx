import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "./store/userSlice";
import { useNavigate } from "react-router-dom";
import "./AddUser.css";

export default function AddUser() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState();
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [companyName, setCompanyName] = useState("");

  const handleAddUser = (e) => {
    e.preventDefault();
    if (!name || !email) return;

    dispatch(
      addUser({
        name,
        email,
        phone,
        website,
        street,
        city,
        companyName,
      })
    );
    navigate("/");
  };
  return (
    <div className="adduser-page">
      <div className="adduser-card">
        <h2 className="adduser-title">Add New User</h2>
        <form onSubmit={handleAddUser} className="adduser-form">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            required
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
          />
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone"
          />
          <input
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="Website"
          />
          <input
            value={street}
            onChange={(e) => setStreet(e.target.value)}
            placeholder="Street"
          />
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="City"
          />
          <input
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Company name"
          />
          <button type="submit">Add</button>
        </form>
      </div>
    </div>
  );
}

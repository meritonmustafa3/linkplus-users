// Card.jsx
import React from "react";
import "./Card.css";

const Card = ({ name, email, company }) => {
  return (
    <div className="card">
      <h2 className="card-name">{name}</h2>
      <p className="card-email">{email}</p>
      {company && <p className="card-company">{company.name}</p>}
    </div>
  );
};

export default Card;

import React from "react";
export default function Header({ onAdd }) {
  return (
    <header className="header">
      <div className="title">Dashboard</div>
      <div className="actions">
        <button className="btn small" onClick={onAdd}>
          + New Shipment
        </button>
        <div className="user">Hi, User</div>
      </div>
    </header>
  );
}

import React from 'react'
export default function Sidebar(){
  return (
    <aside className="sidebar">
      <div className="brand">LOGO</div>
      <nav>
        <a className="active">Dashboard</a>
        <a>Shipment Filings</a>
        <a>Customers</a>
        <a>Exporters/Importers</a>
        <a>Help</a>
      </nav>
    </aside>
  )
}

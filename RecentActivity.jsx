import React from 'react'
export default function RecentActivity(){
  const rows = [
    {id:'SHIP-001', customer:'ABC Logistics', status:'Pending', date:'2025-11-28'},
    {id:'SHIP-002', customer:'XYZ Traders', status:'Approved', date:'2025-11-27'},
    {id:'SHIP-003', customer:'Oceanic', status:'Pending', date:'2025-11-26'},
  ]
  return (
    <div className="card">
      <h3>Recent Filing Activity</h3>
      <table className="table">
        <thead><tr><th>Ref</th><th>Customer</th><th>Status</th><th>Date</th></tr></thead>
        <tbody>
          {rows.map(r=>(
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.customer}</td>
              <td>{r.status}</td>
              <td>{r.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

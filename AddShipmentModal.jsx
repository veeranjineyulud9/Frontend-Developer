import React, {useState} from 'react'
export default function AddShipmentModal({onClose}){
  const [ref,setRef]=useState('')
  const [cust,setCust]=useState('')
  function submit(e){
    e.preventDefault()
    // dummy: just close
    onClose()
  }
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Add New Shipment</h3>
        <form onSubmit={submit} className="form">
          <label>Reference</label>
          <input value={ref} onChange={e=>setRef(e.target.value)} />
          <label>Customer</label>
          <input value={cust} onChange={e=>setCust(e.target.value)} />
          <div className="modal-actions">
            <button className="btn" type="submit">Create</button>
            <button className="btn ghost" type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}

import React from 'react'
export default function SummaryCards(){
  const cards = [
    {title:'Filings Pending', value:3},
    {title:'Awaiting Approval', value:4},
    {title:'Today's Filings', value:12},
    {title:'Messages', value:2},
  ]
  return (
    <div className="cards">
      {cards.map((c,i)=>(
        <div key={i} className="card small">
          <div className="card-title">{c.title}</div>
          <div className="card-value">{c.value}</div>
        </div>
      ))}
    </div>
  )
}

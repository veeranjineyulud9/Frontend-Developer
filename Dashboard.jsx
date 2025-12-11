import React, { useState } from "react";
import Sidebar from "../ui/Sidebar";
import Header from "../ui/Header";
import SummaryCards from "../ui/SummaryCards";
import RecentActivity from "../ui/RecentActivity";
import AddShipmentModal from "../ui/AddShipmentModal";

export default function Dashboard() {
  const [showAdd, setShowAdd] = useState(false);
  return (
    <div className="app-grid">
      <Sidebar />
      <div className="main">
        <Header onAdd={() => setShowAdd(true)} />
        <div className="content">
          <SummaryCards />
          <RecentActivity />
        </div>
      </div>
      {showAdd && <AddShipmentModal onClose={() => setShowAdd(false)} />}
    </div>
  );
}

import React from 'react';

function DashboardCards({ summary }) {
  return (
    <section className="dashboard-cards">
      <div className="card summary-card">
        <p>Total Leads</p>
        <strong>{summary.total}</strong>
      </div>
      <div className="card summary-card">
        <p>Interested</p>
        <strong>{summary.interested}</strong>
      </div>
      <div className="card summary-card">
        <p>Converted</p>
        <strong>{summary.converted}</strong>
      </div>
      <div className="card summary-card">
        <p>Not Interested</p>
        <strong>{summary.notInterested}</strong>
      </div>
    </section>
  );
}

export default DashboardCards;

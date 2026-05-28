import React from 'react';

const statusOptions = ['Interested', 'Not Interested', 'Converted'];

function LeadTable({ leads, loading, error, onStatusChange, onDelete }) {
  if (loading) {
    return <p className="status-message">Loading leads...</p>;
  }

  if (error) {
    return <p className="status-message error-text">{error}</p>;
  }

  if (leads.length === 0) {
    return <p className="status-message">No leads available yet. Add a lead to get started.</p>;
  }

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Source</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td>{lead.name}</td>
              <td>{lead.phone}</td>
              <td>{lead.source}</td>
              <td>
                <select
                  value={lead.status}
                  onChange={(e) => onStatusChange(lead.id, e.target.value)}
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </td>
              <td>
                <button className="danger-button" type="button" onClick={() => onDelete(lead.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LeadTable;

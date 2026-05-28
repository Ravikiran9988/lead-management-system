import React, { useEffect, useMemo, useState } from 'react';
import LeadForm from '../components/LeadForm';
import LeadTable from '../components/LeadTable';
import DashboardCards from '../components/DashboardCards';
import SearchBar from '../components/SearchBar';
import Toast from '../components/Toast';
import api from '../services/api';

const statusOptions = ['All', 'Interested', 'Not Interested', 'Converted'];
const sourceOptions = ['All', 'Call', 'WhatsApp', 'Field'];
const pageSize = 6;

function HomePage() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sourceFilter, setSourceFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortDirection, setSortDirection] = useState('desc');
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 3200);
  };

  const fetchLeads = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get('/leads');
      setLeads(response.data);
    } catch (err) {
      setError('Unable to load leads. Check backend connection.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleAddLead = async (payload) => {
    try {
      const response = await api.post('/leads', payload);
      setLeads((current) => [response.data, ...current]);
      showToast('Lead added successfully.');
    } catch (err) {
      showToast('Failed to add lead. Please try again.', 'error');
      console.error(err);
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      const response = await api.put(`/leads/${id}`, { status });
      setLeads((current) => current.map((lead) => (lead.id === id ? response.data : lead)));
      showToast('Lead status updated.');
    } catch (err) {
      showToast('Unable to update status.', 'error');
      console.error(err);
    }
  };

  const handleDeleteLead = async (id) => {
    try {
      await api.delete(`/leads/${id}`);
      setLeads((current) => current.filter((lead) => lead.id !== id));
      showToast('Lead removed successfully.');
    } catch (err) {
      showToast('Unable to delete lead.', 'error');
      console.error(err);
    }
  };

  const filteredLeads = useMemo(() => {
    const normalized = searchTerm.toLowerCase().trim();
    const selectedStatus = statusFilter === 'All' ? null : statusFilter;
    const selectedSource = sourceFilter === 'All' ? null : sourceFilter;

    return leads
      .filter((lead) => {
        const matchesSearch =
          lead.name.toLowerCase().includes(normalized) ||
          lead.phone.toLowerCase().includes(normalized) ||
          lead.source.toLowerCase().includes(normalized);
        const matchesStatus = selectedStatus ? lead.status === selectedStatus : true;
        const matchesSource = selectedSource ? lead.source === selectedSource : true;
        return matchesSearch && matchesStatus && matchesSource;
      })
      .sort((a, b) => {
        const dateA = new Date(a.created_at).getTime();
        const dateB = new Date(b.created_at).getTime();
        return sortDirection === 'asc' ? dateA - dateB : dateB - dateA;
      });
  }, [leads, searchTerm, statusFilter, sourceFilter, sortDirection]);

  const pageCount = Math.max(1, Math.ceil(filteredLeads.length / pageSize));
  const currentPageLeads = filteredLeads.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  useEffect(() => {
    if (currentPage > pageCount) {
      setCurrentPage(pageCount);
    }
  }, [pageCount, currentPage]);

  const summary = {
    total: leads.length,
    interested: leads.filter((lead) => lead.status === 'Interested').length,
    converted: leads.filter((lead) => lead.status === 'Converted').length,
    notInterested: leads.filter((lead) => lead.status === 'Not Interested').length,
  };

  return (
    <main className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">CRM Mini App</p>
          <h1>Lead Management Dashboard</h1>
          <p>Track leads, update statuses, and keep your sales pipeline moving.</p>
        </div>
      </header>

      <DashboardCards summary={summary} />

      <section className="panel-grid">
        <div className="panel card-panel">
          <LeadForm onSubmit={handleAddLead} />
        </div>

        <div className="panel card-panel">
          <div className="section-header">
            <div>
              <h2>Leads</h2>
              <p>Manage and filter your current leads.</p>
            </div>
            <div className="filter-row">
              <SearchBar value={searchTerm} onChange={setSearchTerm} />
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                {statusOptions.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              <select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)}>
                {sourceOptions.map((source) => (
                  <option key={source} value={source}>{source}</option>
                ))}
              </select>
              <button
                type="button"
                className="action-button"
                onClick={() => setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))}
              >
                Sort: {sortDirection === 'asc' ? 'Oldest' : 'Newest'}
              </button>
            </div>
          </div>

          <LeadTable
            leads={currentPageLeads}
            loading={loading}
            error={error}
            onStatusChange={handleStatusUpdate}
            onDelete={handleDeleteLead}
          />

          <div className="pagination-row">
            <span>
              Page {currentPage} of {pageCount}
            </span>
            <div>
              <button type="button" disabled={currentPage <= 1} onClick={() => setCurrentPage((prev) => prev - 1)}>
                Prev
              </button>
              <button type="button" disabled={currentPage >= pageCount} onClick={() => setCurrentPage((prev) => prev + 1)}>
                Next
              </button>
            </div>
          </div>
        </div>
      </section>

      {toast && <Toast message={toast.message} type={toast.type} />}
    </main>
  );
}

export default HomePage;

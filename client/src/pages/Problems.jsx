
import React, { useEffect, useState } from 'react';
import {
  Search,
  MapPin,
  CalendarDays,
  X,
  ClipboardList,
  RefreshCw,
  Users
} from 'lucide-react';
import './Problems.css';

function Problems() {
  const [problems, setProblems] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [selectedProblem, setSelectedProblem] = useState(null);

  const loadProblems = () => {
    const saved = JSON.parse(
      localStorage.getItem('college360-problems') || '[]'
    );
    setProblems([...saved].reverse());
  };

  useEffect(() => {
    loadProblems();

    const handleUpdate = () => loadProblems();

    window.addEventListener('storage', handleUpdate);
    window.addEventListener('college360-updated', handleUpdate);

    return () => {
      window.removeEventListener('storage', handleUpdate);
      window.removeEventListener('college360-updated', handleUpdate);
    };
  }, []);

  const updateProblem = (updates) => {
    if (!selectedProblem) return;

    const saved = JSON.parse(
      localStorage.getItem('college360-problems') || '[]'
    );

    const updated = saved.map((problem) =>
      problem.id === selectedProblem.id
        ? { ...problem, ...updates }
        : problem
    );

    localStorage.setItem(
      'college360-problems',
      JSON.stringify(updated)
    );

    setSelectedProblem({ ...selectedProblem, ...updates });
    setProblems([...updated].reverse());

    window.dispatchEvent(new Event('college360-updated'));
  };

  const filteredProblems = problems.filter((problem) => {
    const matchesSearch =
      problem.title?.toLowerCase().includes(search.toLowerCase()) ||
      problem.location?.toLowerCase().includes(search.toLowerCase()) ||
      problem.category?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === 'All' ||
      (problem.status || 'Open') === statusFilter;

    const matchesPriority =
      priorityFilter === 'All' ||
      problem.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getPriorityClass = (priority) =>
    (priority || 'Medium').toLowerCase();

  const getStatusClass = (status) =>
    (status || 'Open').toLowerCase().replace(/\s+/g, '-');

  return (
    <section className="problems-page">

      <div className="problems-title">
        <div>
          <span>CAMPUS 360</span>
          <h1>Campus Problems</h1>
          <p>Track, manage and monitor reported campus issues.</p>
        </div>

        <div className="problem-count">
          <ClipboardList size={20} />
          <div>
            <strong>{problems.length}</strong>
            <small>Total Reports</small>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="problem-filters">
        <div className="problem-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search problems, locations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Awaiting Verification">Awaiting Verification</option>
          <option value="Resolved">Resolved</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="All">All Priorities</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      {/* Problem List */}
      <div className="problems-list">
        <div className="problems-list-heading">
          <h2>Reported Issues</h2>
          <span>{filteredProblems.length} results</span>
        </div>

        {filteredProblems.length === 0 ? (
          <div className="problems-empty">
            <ClipboardList size={42} />
            <h3>No problems found</h3>
            <p>
              {problems.length === 0
                ? 'No reports have been submitted yet.'
                : 'Try changing your search or filters.'}
            </p>
          </div>
        ) : (
          <div className="problem-cards">
            {filteredProblems.map((problem) => (
              <article className="problem-card" key={problem.id}>
                <div className="problem-card-top">
                  <span className={`priority-badge ${getPriorityClass(problem.priority)}`}>
                    {problem.priority || 'Medium'}
                  </span>

                  <span className={`status-badge ${getStatusClass(problem.status)}`}>
                    {problem.status || 'Open'}
                  </span>
                </div>

                <h3>{problem.title}</h3>
                <p className="problem-category">{problem.category}</p>

                <div className="problem-meta">
                  <span>
                    <MapPin size={14} />
                    {problem.location}
                  </span>

                  <span>
                    <CalendarDays size={14} />
                    {problem.createdAt || 'Date unavailable'}
                  </span>
                </div>

                <p className="assigned-team-label">
                  <Users size={14} />
                  {problem.assignedTeam || 'Not assigned'}
                </p>

                <button
                  className="view-problem-button"
                  onClick={() => setSelectedProblem(problem)}
                >
                  View Details & Manage
                </button>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Problem Details Modal */}
      {selectedProblem && (
        <div
          className="problem-modal-overlay"
          onClick={() => setSelectedProblem(null)}
        >
          <div
            className="problem-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="problem-modal-header">
              <h2>Problem Details</h2>
              <button onClick={() => setSelectedProblem(null)}>
                <X size={20} />
              </button>
            </div>

            <h3>{selectedProblem.title}</h3>

            <div className="modal-badges">
              <span className={`priority-badge ${getPriorityClass(selectedProblem.priority)}`}>
                {selectedProblem.priority || 'Medium'} Priority
              </span>

              <span className={`status-badge ${getStatusClass(selectedProblem.status)}`}>
                {selectedProblem.status || 'Open'}
              </span>
            </div>

            <div className="problem-detail-row">
              <strong>Category</strong>
              <span>{selectedProblem.category}</span>
            </div>

            <div className="problem-detail-row">
              <strong>Location</strong>
              <span>{selectedProblem.location}</span>
            </div>

            <div className="problem-detail-row">
              <strong>Reported on</strong>
              <span>{selectedProblem.createdAt || 'Not available'}</span>
            </div>

            {selectedProblem.updatedAt && (
              <div className="problem-detail-row">
                <strong>Last updated</strong>
                <span>{selectedProblem.updatedAt}</span>
              </div>
            )}

            <div className="problem-description">
              <strong>Description</strong>
              <p>{selectedProblem.description}</p>
            </div>

            {selectedProblem.anonymous && (
              <p className="anonymous-note">
                This report was submitted anonymously.
              </p>
            )}

            {selectedProblem.photo && (
              <div className="problem-photo">
                <strong>Attached Photo</strong>
                <img src={selectedProblem.photo} alt="Reported problem" />
              </div>
            )}

            {/* Team Assignment */}
            <div className="team-assignment">
              <h3>
                <Users size={17} />
                Assign Responsible Team
              </h3>

              <p>Select the team responsible for this issue.</p>

              <select
                value={selectedProblem.assignedTeam || ''}
                onChange={(e) =>
                  updateProblem({ assignedTeam: e.target.value })
                }
              >
                <option value="">Not assigned</option>
                <option value="Infrastructure Team">Infrastructure Team</option>
                <option value="Electrical Team">Electrical Team</option>
                <option value="Water & Sanitation Team">Water & Sanitation Team</option>
                <option value="IT Support Team">IT Support Team</option>
                <option value="Safety Team">Safety Team</option>
              </select>
            </div>

            {/* Status Management */}
            <div className="status-management">
              <h3>
                <RefreshCw size={17} />
                Update Problem Status
              </h3>

              <p>Change the status as work progresses.</p>

              <select
                value={selectedProblem.status || 'Open'}
                onChange={(e) =>
                  updateProblem({
                    status: e.target.value,
                    updatedAt: new Date().toLocaleString()
                  })
                }
              >
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Awaiting Verification">Awaiting Verification</option>
                <option value="Resolved">Resolved</option>
              </select>

              {selectedProblem.status === 'Awaiting Verification' && (
                <p className="verification-note">
                  Work is completed and waiting for verification.
                </p>
              )}

              {selectedProblem.status === 'Resolved' && (
                <p className="resolved-note">
                  This problem has been marked as resolved.
                </p>
              )}
            </div>

            <button
              className="close-details-button"
              onClick={() => setSelectedProblem(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

    </section>
  );
}

export default Problems;

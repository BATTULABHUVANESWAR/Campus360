
import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ClipboardList,
  Clock,
  CheckCircle,
  Users,
  TrendingUp
} from 'lucide-react';
import './AdminDashboard.css';

const teamNames = [
  'Infrastructure Team',
  'Electrical Team',
  'Water & Sanitation Team',
  'IT Support Team',
  'Safety Team'
];

function AdminDashboard() {
  const [problems, setProblems] = useState([]);

  const loadProblems = () => {
    const saved = JSON.parse(
      localStorage.getItem('college360-problems') || '[]'
    );
    setProblems(saved);
  };

  useEffect(() => {
    loadProblems();

    const handleUpdate = () => loadProblems();

    window.addEventListener('college360-updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener('college360-updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const total = problems.length;

  const critical = problems.filter(
    p => p.priority === 'Critical' && p.status !== 'Resolved'
  );

  const open = problems.filter(
    p => !p.status || p.status === 'Open'
  ).length;

  const inProgress = problems.filter(
    p => p.status === 'In Progress' ||
         p.status === 'Awaiting Verification'
  ).length;

  const resolved = problems.filter(
    p => p.status === 'Resolved'
  ).length;

  const assigned = problems.filter(p => p.assignedTeam).length;

  const teamWorkload = teamNames.map(team => ({
    name: team,
    count: problems.filter(p => p.assignedTeam === team).length
  }));

  const recentProblems = [...problems]
    .sort((a, b) => Number(b.id) - Number(a.id))
    .slice(0, 5);

  return (
    <section className="admin-page">

      <div className="admin-heading">
        <div>
          <span>CAMPUS 360 / ADMINISTRATION</span>
          <h1>Admin Dashboard</h1>
          <p>Monitor campus issues and resolution performance.</p>
        </div>

        <div className="admin-date">
          <TrendingUp size={18} />
          Live overview
        </div>
      </div>

      {/* Statistics */}
      <div className="admin-stats">

        <div className="admin-stat-card">
          <div className="admin-stat-icon navy">
            <ClipboardList />
          </div>
          <span>Total Reports</span>
          <h2>{total}</h2>
          <p>All submitted problems</p>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon red">
            <AlertTriangle />
          </div>
          <span>Critical Issues</span>
          <h2>{critical.length}</h2>
          <p>Unresolved critical reports</p>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon blue">
            <Clock />
          </div>
          <span>In Progress</span>
          <h2>{inProgress}</h2>
          <p>Currently being handled</p>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon green">
            <CheckCircle />
          </div>
          <span>Resolved</span>
          <h2>{resolved}</h2>
          <p>Completed reports</p>
        </div>

      </div>

      {/* Alerts and Progress */}
      <div className="admin-content-grid">

        <div className="admin-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Critical Issue Alerts</h2>
              <p>Issues requiring immediate attention</p>
            </div>
            <AlertTriangle size={20} />
          </div>

          {critical.length === 0 ? (
            <div className="admin-empty">
              <CheckCircle size={30} />
              <p>No unresolved critical issues.</p>
            </div>
          ) : (
            critical.map(problem => (
              <div className="critical-item" key={problem.id}>
                <div>
                  <strong>{problem.title}</strong>
                  <p>{problem.location}</p>
                  <small>{problem.assignedTeam || 'Not assigned'}</small>
                </div>
                <span>{problem.status || 'Open'}</span>
              </div>
            ))
          )}
        </div>

        <div className="admin-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Resolution Overview</h2>
              <p>Current problem distribution</p>
            </div>
            <TrendingUp size={20} />
          </div>

          {[
            { label: 'Open', count: open, color: '#64748B' },
            { label: 'In Progress', count: inProgress, color: '#2563EB' },
            { label: 'Resolved', count: resolved, color: '#16A34A' }
          ].map(item => (
            <div className="resolution-item" key={item.label}>
              <div>
                <span>{item.label}</span>
                <strong>{item.count}</strong>
              </div>
              <div className="resolution-track">
                <div
                  style={{
                    width: `${total ? (item.count / total) * 100 : 0}%`,
                    background: item.color
                  }}
                />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Team Workload */}
      <div className="admin-panel team-workload-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Team Workload</h2>
            <p>Reports assigned to each response team</p>
          </div>
          <Users size={20} />
        </div>

        {teamWorkload.map(team => (
          <div className="workload-item" key={team.name}>
            <span>{team.name}</span>
            <strong>{team.count} reports</strong>
          </div>
        ))}

        <div className="workload-footer">
          <span>Assigned reports</span>
          <strong>{assigned} / {total}</strong>
        </div>
      </div>

      {/* Recent Reports */}
      <div className="admin-panel admin-recent">
        <div className="admin-panel-heading">
          <div>
            <h2>Recent Reports</h2>
            <p>Latest campus problem submissions</p>
          </div>
          <ClipboardList size={20} />
        </div>

        {recentProblems.length === 0 ? (
          <div className="admin-empty">
            <p>No reports available yet.</p>
          </div>
        ) : (
          recentProblems.map(problem => (
            <div className="admin-recent-row" key={problem.id}>
              <div>
                <strong>{problem.title}</strong>
                <p>{problem.location}</p>
              </div>
              <span>{problem.priority || 'Medium'}</span>
              <span>{problem.status || 'Open'}</span>
            </div>
          ))
        )}
      </div>

    </section>
  );
}

export default AdminDashboard;


import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  ClipboardList,
  PlusCircle,
  Users,
  Bell,
  Settings,
  LogOut
} from 'lucide-react';

import Login from './pages/Login';
import Register from './pages/Register';
import ReportProblem from './pages/ReportProblem';
import Problems from './pages/Problems';
import PeopleTeams from './pages/PeopleTeams';
import AdminDashboard from './pages/AdminDashboard';

const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/$/, '');


function App() {
  const [activePage, setActivePage] = useState('Dashboard');
  const [authPage, setAuthPage] = useState('login');
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [problems, setProblems] = useState([]);

  // Restore and verify saved login session
  useEffect(() => {
    const verifySession = async () => {
      const token = localStorage.getItem('college360-token');

      if (!token) {
        setAuthLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_URL}/api/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error('Session expired');
        }

        setUser(data.user);
      } catch (error) {
        localStorage.removeItem('college360-token');
        setUser(null);
      } finally {
        setAuthLoading(false);
      }
    };

    verifySession();
  }, []);

  // Load problems
  const loadProblems = () => {
    const saved = JSON.parse(
      localStorage.getItem('college360-problems') || '[]'
    );

    setProblems(saved);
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

  // Successful login
  const handleLogin = (userData) => {
    setUser(userData);
    setAuthPage('login');
    setActivePage('Dashboard');
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('college360-token');
    setUser(null);
    setActivePage('Dashboard');
    setAuthPage('login');
  };

  // Authentication loading screen
  if (authLoading) {
    return (
      <div className="login-page">
        <h2>Loading College 360...</h2>
      </div>
    );
  }

  // Login and registration screens
  if (!user) {
    return authPage === 'register' ? (
      <Register
        onBackToLogin={() => setAuthPage('login')}
      />
    ) : (
      <Login
        onLogin={handleLogin}
        onRegister={() => setAuthPage('register')}
      />
    );
  }

  // Role permissions
  const isAdmin = user.role === 'Admin';

  const canReport = ['Student', 'Faculty', 'Admin'].includes(
    user.role
  );

  // Navigation
  const openReport = () => setActivePage('Report a Problem');
  const openProblems = () => setActivePage('Problems');

  // Dashboard statistics
  const totalProblems = problems.length;

  const openCount = problems.filter(
    (p) => !p.status || p.status === 'Open'
  ).length;

  const progressCount = problems.filter(
    (p) =>
      p.status === 'In Progress' ||
      p.status === 'Awaiting Verification'
  ).length;

  const resolvedCount = problems.filter(
    (p) => p.status === 'Resolved'
  ).length;

  const recentProblems = [...problems]
    .sort((a, b) => Number(b.id) - Number(a.id))
    .slice(0, 5);

  // Role-based navigation
  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard },

    ...(isAdmin
      ? [{ name: 'Admin Dashboard', icon: Settings }]
      : []),

    { name: 'Problems', icon: ClipboardList },

    ...(canReport
      ? [{ name: 'Report a Problem', icon: PlusCircle }]
      : []),

    { name: 'People & Teams', icon: Users }
  ];

  const allowedPages = [
    ...menuItems.map((item) => item.name),
    'Settings'
  ];

  const safePage = allowedPages.includes(activePage)
    ? activePage
    : 'Dashboard';

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="brand">
          <div className="logo">360</div>

          <div>
            <h2>Campus 360</h2>
            <p>Campus Solutions</p>
          </div>
        </div>

        <p className="menu-title">MAIN MENU</p>

        <nav>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.name}
                className={safePage === item.name ? 'active' : ''}
                onClick={() => setActivePage(item.name)}
              >
                <Icon />
                {item.name}
              </a>
            );
          })}
        </nav>

        <div className="sidebar-bottom">

          <a
            className={safePage === 'Settings' ? 'active' : ''}
            onClick={() => setActivePage('Settings')}
          >
            <Settings /> Settings
          </a>

          <p>Identify. Connect. Resolve.</p>

        </div>

      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="topbar">

          <div>
            <h3>{safePage}</h3>
            <p>Welcome to your campus workspace.</p>
          </div>

          <div className="header-actions">

            <button className="notification">
              <Bell />
            </button>

            <div className="profile">

              <div className="avatar">
                {(user.username || 'U').charAt(0).toUpperCase()}
              </div>

              <div>
                <strong>{user.username}</strong>
                <small>{user.role}</small>
              </div>

              <button
                className="logout-button"
                onClick={handleLogout}
                title="Logout"
              >
                <LogOut size={17} />
              </button>

            </div>

          </div>

        </header>

        {/* Page Rendering */}
        {safePage === 'Report a Problem' && canReport ? (

          <ReportProblem />

        ) : safePage === 'Problems' ? (

          <Problems />

        ) : safePage === 'People & Teams' ? (

          <PeopleTeams />

        ) : safePage === 'Admin Dashboard' && isAdmin ? (

          <AdminDashboard />

        ) : safePage === 'Dashboard' ? (

          <section className="dashboard">

            <div className="welcome">

              <div>
                <span>COLLEGE OVERVIEW</span>

                <h1>Campus Dashboard</h1>

                <p>
                  Track problems. Coordinate solutions. Make a difference.
                </p>
              </div>

              {canReport && (
                <button
                  className="report-button"
                  onClick={openReport}
                >
                  + Report a Problem
                </button>
              )}

            </div>

            <div className="stats">

              <div className="stat-card">
                <span>Total Problems</span>
                <h2>{totalProblems}</h2>
                <p>All reported issues</p>
              </div>

              <div className="stat-card">
                <span>Open Problems</span>
                <h2>{openCount}</h2>
                <p>Awaiting resolution</p>
              </div>

              <div className="stat-card">
                <span>In Progress</span>
                <h2>{progressCount}</h2>
                <p>Currently being solved</p>
              </div>

              <div className="stat-card">
                <span>Resolved</span>
                <h2>{resolvedCount}</h2>
                <p>Successfully completed</p>
              </div>

            </div>

            <div className="problems-section">

              <div className="section-heading">

                <div>
                  <h2>Recent Problems</h2>
                  <p>Latest reported campus issues</p>
                </div>

                <button onClick={openProblems}>
                  View All
                </button>

              </div>

              {recentProblems.length === 0 ? (

                <div className="problems-empty">
                  <ClipboardList size={35} />
                  <h3>No reports yet</h3>
                  <p>
                    Newly submitted campus problems will appear here.
                  </p>
                </div>

              ) : (

                <div className="problem-table">

                  <div className="table-header">
                    <span>PROBLEM</span>
                    <span>LOCATION</span>
                    <span>PRIORITY</span>
                    <span>STATUS</span>
                  </div>

                  {recentProblems.map((problem) => (

                    <div className="table-row" key={problem.id}>

                      <strong>{problem.title}</strong>

                      <span>{problem.location}</span>

                      <span className={
                        (problem.priority || 'Medium').toLowerCase()
                      }>
                        {problem.priority || 'Medium'}
                      </span>

                      <span className={
                        (problem.status || 'Open') === 'In Progress'
                          ? 'progress'
                          : (problem.status || 'Open').toLowerCase()
                      }>
                        {problem.status || 'Open'}
                      </span>

                    </div>

                  ))}

                </div>

              )}

            </div>

          </section>

        ) : (

          <section className="dashboard">
            <h1>{safePage}</h1>
            <p>This section will be implemented next.</p>
          </section>

        )}

      </main>

    </div>
  );
}

export default App;

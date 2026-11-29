
import React from 'react';
import {
  Users,
  Wrench,
  Zap,
  Droplets,
  Monitor,
  ShieldCheck
} from 'lucide-react';
import './PeopleTeams.css';

const teams = [
  {
    name: 'Infrastructure Team',
    category: 'Building maintenance',
    description: 'Handles classrooms, furniture, buildings and structural issues.',
    icon: Wrench,
    members: 5,
    color: 'blue'
  },
  {
    name: 'Electrical Team',
    category: 'Electrical maintenance',
    description: 'Handles lighting, wiring, fans and electrical equipment.',
    icon: Zap,
    members: 3,
    color: 'orange'
  },
  {
    name: 'Water & Sanitation Team',
    category: 'Water and cleanliness',
    description: 'Handles water supply, washrooms, drainage and sanitation.',
    icon: Droplets,
    members: 4,
    color: 'cyan'
  },
  {
    name: 'IT Support Team',
    category: 'Technology support',
    description: 'Handles computers, projectors, networks and laboratory systems.',
    icon: Monitor,
    members: 4,
    color: 'purple'
  },
  {
    name: 'Safety Team',
    category: 'Campus safety',
    description: 'Handles safety concerns and urgent campus hazards.',
    icon: ShieldCheck,
    members: 3,
    color: 'green'
  }
];

function PeopleTeams() {
  return (
    <section className="teams-page">

      <div className="teams-heading">
        <span>CAMPUS 360</span>
        <h1>People & Teams</h1>
        <p>Meet the teams responsible for resolving campus issues.</p>
      </div>

      <div className="teams-summary">
        <div className="team-summary-card">
          <Users size={22} />
          <div>
            <h2>{teams.length}</h2>
            <p>Active Teams</p>
          </div>
        </div>

        <div className="team-summary-card">
          <Users size={22} />
          <div>
            <h2>{teams.reduce((total, team) => total + team.members, 0)}</h2>
            <p>Team Members</p>
          </div>
        </div>
      </div>

      <div className="teams-section-heading">
        <h2>Campus Response Teams</h2>
        <p>Specialized teams for different campus problems</p>
      </div>

      <div className="teams-grid">
        {teams.map((team) => {
          const Icon = team.icon;

          return (
            <article className="team-card" key={team.name}>
              <div className={`team-icon ${team.color}`}>
                <Icon size={25} />
              </div>

              <h3>{team.name}</h3>
              <span className="team-category">{team.category}</span>
              <p>{team.description}</p>

              <div className="team-card-footer">
                <span>
                  <Users size={15} />
                  {team.members} members
                </span>
                <span className="team-active">Active</span>
              </div>
            </article>
          );
        })}
      </div>

      <div className="teams-note">
        <ShieldCheck size={20} />
        <p>
          Team assignments help ensure every reported problem has a
          responsible group to take action.
        </p>
      </div>

    </section>
  );
}

export default PeopleTeams;

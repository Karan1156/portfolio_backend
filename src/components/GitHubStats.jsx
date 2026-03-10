import React, { useEffect, useState } from 'react';
import { Github, Star, GitFork, Users, Code } from 'lucide-react';
import './GitHubStats.css';

const GitHubStats = ({ username }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // You can fetch actual stats from GitHub API
    // For now, using mock data based on your repositories
    setStats({
      repos: 17,
      stars: 2, // Based on your starred repos
      forks: 1,
      followers: 0,
      following: 0,
      contributions: 150
    });
    setLoading(false);
  }, []);

  if (loading) {
    return <div className="github-stats loading">Loading stats...</div>;
  }

  return (
    <div className="github-stats">
      <div className="stats-header">
        <Github size={24} />
        <h3>GitHub Activity</h3>
      </div>
      
      <div className="stats-grid">
        <div className="stat-item">
          <Code size={20} />
          <div>
            <span className="stat-value">{stats.repos}</span>
            <span className="stat-label">Repositories</span>
          </div>
        </div>
        
        <div className="stat-item">
          <Star size={20} />
          <div>
            <span className="stat-value">{stats.stars}</span>
            <span className="stat-label">Stars</span>
          </div>
        </div>
        
        <div className="stat-item">
          <GitFork size={20} />
          <div>
            <span className="stat-value">{stats.forks}</span>
            <span className="stat-label">Forks</span>
          </div>
        </div>
        
        <div className="stat-item">
          <Users size={20} />
          <div>
            <span className="stat-value">{stats.followers}</span>
            <span className="stat-label">Followers</span>
          </div>
        </div>
      </div>
      
      <a 
        href={`https://github.com/${username}`}
        target="_blank"
        rel="noopener noreferrer"
        className="github-profile-link"
      >
        View Full Profile →
      </a>
    </div>
  );
};

export default GitHubStats;
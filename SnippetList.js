import React, { useState, useEffect } from 'react';
import { codeSnippetAPI } from '../services/api';
import './SnippetList.css';

function SnippetList({ onSelectSnippet }) {
  const [snippets, setSnippets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadSnippets();
  }, []);

  const loadSnippets = async () => {
    try {
      const response = await codeSnippetAPI.getMySnippets();
      setSnippets(response.data);
    } catch (err) {
      setError('Failed to load snippets');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this snippet?')) {
      try {
        await codeSnippetAPI.deleteSnippet(id);
        loadSnippets();
      } catch (err) {
        setError('Failed to delete snippet');
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading snippets...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="snippet-list">
      <h2>My Code Snippets</h2>
      {snippets.length === 0 ? (
        <p className="empty-state">No code snippets yet. Submit your first one!</p>
      ) : (
        <div className="snippets-grid">
          {snippets.map((snippet) => (
            <div key={snippet.id} className="snippet-card">
              <div className="snippet-header">
                <h3>{snippet.title}</h3>
                <span className={`status-badge status-${snippet.status.toLowerCase()}`}>
                  {snippet.status}
                </span>
              </div>
              <div className="snippet-meta">
                <span className="language-badge">{snippet.language}</span>
                <span className="date">
                  {new Date(snippet.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className="snippet-actions">
                <button
                  onClick={() => onSelectSnippet(snippet)}
                  className="btn-view"
                >
                  View Details
                </button>
                <button
                  onClick={() => handleDelete(snippet.id)}
                  className="btn-delete"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SnippetList;

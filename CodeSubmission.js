import React, { useState } from 'react';
import { codeSnippetAPI } from '../services/api';
import './CodeSubmission.css';

function CodeSubmission({ onSubmitSuccess }) {
  const [formData, setFormData] = useState({
    title: '',
    code: '',
    language: 'java',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await codeSnippetAPI.submitCode(formData);
      setFormData({ title: '', code: '', language: 'java' });
      onSubmitSuccess && onSubmitSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="code-submission">
      <h2>Submit Code for Review</h2>
      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., User Authentication Module"
            required
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="language">Language</label>
          <select
            id="language"
            name="language"
            value={formData.language}
            onChange={handleChange}
            disabled={loading}
          >
            <option value="java">Java</option>
            <option value="python">Python</option>
            <option value="javascript">JavaScript</option>
            <option value="typescript">TypeScript</option>
            <option value="cpp">C++</option>
            <option value="go">Go</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="code">Code</label>
          <textarea
            id="code"
            name="code"
            value={formData.code}
            onChange={handleChange}
            placeholder="Paste your code here..."
            rows="15"
            required
            disabled={loading}
          />
        </div>

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit for Review'}
        </button>
      </form>
    </div>
  );
}

export default CodeSubmission;

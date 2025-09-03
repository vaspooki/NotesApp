import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import axios from 'axios';

const SharedNote = () => {
  const { shareId } = useParams();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSharedNote();
  }, [shareId]);

  const fetchSharedNote = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/notes/shared/${shareId}`);
      setNote(response.data);
      setError(null);
    } catch (err) {
      setError('Note not found or not shared');
      console.error('Error fetching shared note:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <div className="loading">Loading shared note...</div>;
  }

  if (error || !note) {
    return (
      <div className="shared-note-container">
        <div className="shared-note-header">
          <h2 className="shared-note-title">Note Not Found</h2>
          <p className="shared-note-meta">
            This note either doesn't exist or is not shared publicly.
          </p>
        </div>
        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <Link to="/" className="new-note-btn">
            <Home size={18} />
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="shared-note-container">
      <div className="shared-note-header">
        <h1 className="shared-note-title">{note.title}</h1>
        <p className="shared-note-meta">
          Shared on {formatDate(note.updatedAt)}
        </p>
      </div>
      
      <div className="shared-note-content">
        {note.content.split('\n').map((paragraph, index) => (
          <p key={index} style={{ marginBottom: '1rem' }}>
            {paragraph}
          </p>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '40px', paddingTop: '20px', borderTop: '1px solid #e0e0e0' }}>
        <Link to="/" className="new-note-btn">
          <ArrowLeft size={18} />
          Back to Notes
        </Link>
      </div>
    </div>
  );
};

export default SharedNote;

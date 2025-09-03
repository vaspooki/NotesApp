import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Edit, Trash2, Share, Eye } from 'lucide-react';
import axios from 'axios';

const NotesList = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/notes');
      setNotes(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch notes');
      console.error('Error fetching notes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await axios.delete(`/api/notes/${id}`);
        setNotes(notes.filter(note => note.id !== id));
      } catch (err) {
        console.error('Error deleting note:', err);
        alert('Failed to delete note');
      }
    }
  };

  const handleToggleShare = async (id, e) => {
    e.stopPropagation();
    try {
      const response = await axios.patch(`/api/notes/${id}/toggle-share`);
      setNotes(notes.map(note => 
        note.id === id ? response.data : note
      ));
    } catch (err) {
      console.error('Error toggling share status:', err);
      alert('Failed to toggle share status');
    }
  };

  const copyShareLink = (shareId, e) => {
    e.stopPropagation();
    const shareUrl = `${window.location.origin}/shared/${shareId}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      alert('Share link copied to clipboard!');
    }).catch(() => {
      alert('Failed to copy share link');
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <div className="loading">Loading notes...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <h3>No notes yet</h3>
        <p>Create your first note to get started!</p>
        <Link to="/new" className="new-note-btn" style={{ marginTop: '20px' }}>
          Create Note
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ marginBottom: '20px', color: '#333' }}>Your Notes</h2>
      <div className="notes-container">
        {notes.map((note) => (
          <div key={note.id} className="note-card" onClick={() => navigate(`/note/${note.id}`)}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <div className="note-meta">
              <span>Created: {formatDate(note.createdAt)}</span>
              <span>{note.isShared ? '🔗 Shared' : '🔒 Private'}</span>
            </div>
            <div className="note-actions">
              <button
                className="action-btn edit-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/note/${note.id}`);
                }}
              >
                <Edit size={16} />
                Edit
              </button>
              <button
                className={`action-btn share-btn ${note.isShared ? 'shared' : ''}`}
                onClick={(e) => handleToggleShare(note.id, e)}
              >
                <Share size={16} />
                {note.isShared ? 'Unshare' : 'Share'}
              </button>
              {note.isShared && (
                <button
                  className="action-btn share-btn"
                  onClick={(e) => copyShareLink(note.shareId, e)}
                >
                  <Eye size={16} />
                  Copy Link
                </button>
              )}
              <button
                className="action-btn delete-btn"
                onClick={(e) => handleDelete(note.id, e)}
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotesList;

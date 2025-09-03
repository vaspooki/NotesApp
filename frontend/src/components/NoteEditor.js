import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, X } from 'lucide-react';
import axios from 'axios';

const NoteEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState({ title: '', content: '', isShared: false });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const isEditing = id && id !== 'new';

  useEffect(() => {
    if (isEditing) {
      fetchNote();
    }
  }, [id]);

  const fetchNote = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/notes/${id}`);
      setNote(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch note');
      console.error('Error fetching note:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!note.title.trim()) {
      alert('Please enter a title for your note');
      return;
    }

    try {
      setSaving(true);
      if (isEditing) {
        await axios.put(`/api/notes/${id}`, note);
      } else {
        await axios.post('/api/notes', note);
      }
      navigate('/');
    } catch (err) {
      console.error('Error saving note:', err);
      alert('Failed to save note');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  const handleInputChange = (field, value) => {
    setNote(prev => ({ ...prev, [field]: value }));
  };

  if (loading) {
    return <div className="loading">Loading note...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="editor-container">
      <div className="editor-header">
        <h2 className="editor-title">
          {isEditing ? 'Edit Note' : 'Create New Note'}
        </h2>
        <div className="editor-actions">
          <button className="cancel-btn" onClick={handleCancel}>
            <X size={18} />
            Cancel
          </button>
          <button className="save-btn" onClick={handleSave} disabled={saving}>
            <Save size={18} />
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>

      <input
        type="text"
        className="title-input"
        placeholder="Enter note title..."
        value={note.title}
        onChange={(e) => handleInputChange('title', e.target.value)}
      />

      <textarea
        className="content-textarea"
        placeholder="Write your note content here..."
        value={note.content}
        onChange={(e) => handleInputChange('content', e.target.value)}
      />

      <div style={{ marginTop: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <input
          type="checkbox"
          id="shared"
          checked={note.isShared}
          onChange={(e) => handleInputChange('isShared', e.target.checked)}
        />
        <label htmlFor="shared" style={{ cursor: 'pointer' }}>
          Make this note shareable
        </label>
      </div>
    </div>
  );
};

export default NoteEditor;

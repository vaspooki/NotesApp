import React from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          <h1>📝 Notes App</h1>
        </Link>
        <Link to="/new" className="new-note-btn">
          <Plus size={20} />
          New Note
        </Link>
      </div>
    </header>
  );
};

export default Header;

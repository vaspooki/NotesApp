import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import NotesList from './components/NotesList';
import NoteEditor from './components/NoteEditor';
import SharedNote from './components/SharedNote';
import Header from './components/Header';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<NotesList />} />
            <Route path="/note/:id" element={<NoteEditor />} />
            <Route path="/new" element={<NoteEditor />} />
            <Route path="/shared/:shareId" element={<SharedNote />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

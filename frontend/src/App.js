import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import FormBuilder from './components/FormBuilder';
import FormList from './components/FormList';
import FormPreview from './components/FormPreview';
import Analytics from './components/Analytics';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="container">
            <h1 className="logo">AI Form Builder</h1>
            <ul className="nav-links">
              <li><Link to="/">My Forms</Link></li>
              <li><Link to="/create">Create Form</Link></li>
            </ul>
          </div>
        </nav>

        <div className="container">
          <Routes>
            <Route path="/" element={<FormList />} />
            <Route path="/create" element={<FormBuilder />} />
            <Route path="/edit/:id" element={<FormBuilder />} />
            <Route path="/preview/:id" element={<FormPreview />} />
            <Route path="/analytics/:id" element={<Analytics />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import StudentList from './components/StudentList';
import StudentDetail from './components/StudentDetail';

function App() {
  return (
    <Router>
      <div className="App bg-light min-vh-100">
        <nav className="navbar navbar-dark bg-dark mb-3">
          <div className="container">
            <span className="navbar-brand mb-0 h1">Student Catalog SPA</span>
          </div>
        </nav>

        <Routes>
          {/* Route for the Catalog (List View) */}
          <Route path="/" element={<StudentList />} />
          
          {/* Route for the Detail View (Dynamic ID) */}
          <Route path="/students/:id" element={<StudentDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
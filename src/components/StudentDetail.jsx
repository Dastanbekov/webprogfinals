import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { students } from '../data/students';

const StudentDetail = () => {
  const { id } = useParams();
  // Find student by ID (convert id from string to number)
  const student = students.find(s => s.id === parseInt(id));

  if (!student) {
    return <div className="container mt-5"><h2>Student not found</h2></div>;
  }

  return (
    <div className="container mt-5">
      <div className="card mb-3 shadow">
        <div className="row g-0">
          <div className="col-md-4">
            <img 
              src={student.image} 
              className="img-fluid rounded-start w-100" 
              alt={student.fullName} 
              style={{ height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div className="col-md-8">
            <div className="card-body">
              <h2 className="card-title display-5">{student.fullName}</h2>
              <hr />
              <p className="card-text fs-5"><strong>Student ID:</strong> {student.id}</p>
              <p className="card-text fs-5"><strong>Group:</strong> {student.group}</p>
              <p className="card-text fs-5"><strong>Year of Study:</strong> {student.year}</p>
              <p className="card-text fs-5"><strong>GPA:</strong> {student.gpa}</p>
              
              <Link to="/" className="btn btn-secondary mt-3">
                &larr; Back to List
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;
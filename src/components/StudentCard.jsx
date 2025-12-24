
import React from 'react';
import { useNavigate } from 'react-router-dom';

const StudentCard = ({ student }) => {
  const navigate = useNavigate();

  return (
    <div className="col-12 col-md-6 col-lg-3 mb-4">
      <div 
        className="card h-100 shadow-sm" 
        style={{ cursor: 'pointer' }}
        onClick={() => navigate(`/students/${student.id}`)}
      >
        <img 
          src={student.image} 
          className="card-img-top" 
          alt={student.fullName} 
          style={{ height: '200px', objectFit: 'cover' }}
        />
        <div className="card-body">
          <h5 className="card-title">{student.fullName}</h5>
          <p className="card-text mb-1"><strong>Group:</strong> {student.group}</p>
          <p className="card-text mb-1"><strong>Year:</strong> {student.year}</p>
          <p className="card-text">
            <strong>GPA:</strong> <span className={student.gpa >= 3.5 ? 'text-success' : 'text-secondary'}>{student.gpa}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentCard;
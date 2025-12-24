import React, { useState } from 'react';
import { students } from '../data/students';
import StudentCard from './StudentCard';

const StudentList = () => {
  // State to track how many students to show. Starts at 10.
  const [visibleCount, setVisibleCount] = useState(10);

  const handleSeeMore = () => {
    setVisibleCount(prevCount => prevCount + 10);
  };

  // Slice the data based on visibleCount
  const currentStudents = students.slice(0, visibleCount);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Student Catalog</h2>
      
      <div className="row">
        {currentStudents.map(student => (
          <StudentCard key={student.id} student={student} />
        ))}
      </div>

      {/* Show button only if there are more students to show */}
      {visibleCount < students.length && (
        <div className="text-center mb-5">
          <button className="btn btn-primary btn-lg" onClick={handleSeeMore}>
            See More
          </button>
        </div>
      )}
    </div>
  );
};

export default StudentList;
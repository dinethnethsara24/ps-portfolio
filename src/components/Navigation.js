import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { lectures } from '../data/lectures';
import './Navigation.css';

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  // Get current lecture title if on a lecture page
  const currentLectureId = location.pathname.startsWith('/lecture/') 
    ? parseInt(location.pathname.split('/')[2]) 
    : null;
  const currentLecture = currentLectureId 
    ? lectures.find(l => l.id === currentLectureId) 
    : null;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLectureSelect = (lectureId) => {
    navigate(`/lecture/${lectureId}`);
    setIsDropdownOpen(false);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          📚 Lecture Portfolio
        </Link>
        <div className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Home
          </Link>
          <div className="dropdown" ref={dropdownRef}>
            <button 
              className={`dropdown-button ${currentLecture ? 'active' : ''}`}
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              {currentLecture ? currentLecture.title : 'Select Lecture'}
              <span className={`dropdown-arrow ${isDropdownOpen ? 'open' : ''}`}>▼</span>
            </button>
            {isDropdownOpen && (
              <div className="dropdown-menu">
                {lectures.map(lecture => (
                  <button
                    key={lecture.id}
                    className={`dropdown-item ${currentLectureId === lecture.id ? 'active' : ''}`}
                    onClick={() => handleLectureSelect(lecture.id)}
                  >
                    {lecture.title}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="nav-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;


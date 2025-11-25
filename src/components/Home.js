import React from 'react';
import { Link } from 'react-router-dom';
import { lectures } from '../data/lectures';
import './Home.css';

const Home = () => {
  const getReadableTextColor = (hex) => {
    if (!hex) return '#0F172A';
    const normalized = hex.replace('#', '');
    const r = parseInt(normalized.substring(0, 2), 16);
    const g = parseInt(normalized.substring(2, 4), 16);
    const b = parseInt(normalized.substring(4, 6), 16);
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.6 ? '#0F172A' : '#F8FAFC';
  };

  return (
    <div className="home">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to My Professional Skills Portfolio</h1>
          <div className="user-details">
            <div className="profile-image-container">
              <img 
                src="/images/profile.jpg" 
                alt="Profile" 
                className="profile-image"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              {/* <div className="profile-image-placeholder" style={{ display: 'none' }}>
                <span>👤</span>
                <p>Add your image at: public/images/profile.jpeg</p>
              </div> */}
            </div>
            <h2>Student Information</h2>
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">Name:</span>
                <span className="detail-value">M D N Peiris</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Student ID:</span>
                <span className="detail-value">SA24610047</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">University:</span>
                <span className="detail-value">Sliit City Uni</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Semester:</span>
                <span className="detail-value">Year 2 Semester 2</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Course:</span>
                <span className="detail-value">HND in Information Technology</span>
              </div>

              <div className="detail-item">
                <span className="detail-label">LinkedIn:</span>
                 <a href="https://www.linkedin.com/in/dineth-nethsara-310a19348" className="detail-value" target="_blank" rel="noopener noreferrer">Click Here</a>
              </div>
              <div className="detail-item">
                <span className="detail-label">GitHub:</span>
                 <a href="https://github.com/dinethnethsara24" className="detail-value" target="_blank" rel="noopener noreferrer">Click Here</a>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email:</span>
                <span className="detail-value">dinethnethsara24
                    @gmail.com</span>
              </div>

            </div>
          </div>
        </div>
      </div>

      <div className="lectures-section">
        <div className="container">
          <h2 className="section-title">My Lectures</h2>
          <p className="section-subtitle">Click on any lecture to view details, images, and notes</p>
          {/* <div className="palette-section">
            <p className="palette-intro">
              <span className="palette-dot">•</span>
              Main Page Background:&nbsp;
              <span className="palette-highlight">Very Dark Navy (#0F172A)</span>
              &nbsp;or&nbsp;
              <span className="palette-highlight">Deep Forest (#16211D)</span>
            </p>
            <div className="palette-table">
              <div className="palette-row palette-header">
                <span>Lecture</span>
                <span>Color Name</span>
                <span>Hex Code</span>
                <span>Visual Description</span>
              </div>
              {lectures.map(lecture => {
                const paletteHexStyle = {
                  backgroundColor: lecture.colorHex,
                  color: getReadableTextColor(lecture.colorHex)
                };
                return (
                  <div className="palette-row" key={`palette-${lecture.id}`}>
                    <span>#{lecture.id.toString().padStart(2, '0')}</span>
                    <span>{lecture.colorName}</span>
                    <span className="palette-hex" style={paletteHexStyle}>{lecture.colorHex}</span>
                    <span>{lecture.colorDescription}</span>
                  </div>
                );
              })}
            </div>
          </div> */}
          <div className="lectures-grid">
            {lectures.map(lecture => {
              const cardStyle = {
                background: `linear-gradient(145deg, ${lecture.colorHex} 0%, rgba(15, 23, 42, 0.95) 100%)`,
                borderColor: lecture.colorHex
              };
              const readableText = getReadableTextColor(lecture.colorHex);
              return (
                <Link 
                  key={lecture.id} 
                  to={`/lecture/${lecture.id}`}
                  className="lecture-card"
                  style={cardStyle}
                >
                  <div className="lecture-card-top">
                    <div className="lecture-number" style={{ borderColor: lecture.colorHex }}>
                      #{lecture.id.toString().padStart(2, '0')}
                    </div>
                    {/* <div className="lecture-color-info">
                      <span 
                        className="lecture-color-pill" 
                        style={{ backgroundColor: lecture.colorHex, color: readableText }}
                      >
                        {lecture.colorName}
                      </span>
                      <span className="lecture-hex-pill">{lecture.colorHex}</span>
                    </div> */}
                  </div>
                  <h3 className="lecture-card-title">{lecture.title}</h3>
                  {/* <p className="lecture-card-description">{lecture.description}</p> */}
                  {/* {lecture.colorDescription && (
                    <p className="lecture-color-description">{lecture.colorDescription}</p>
                  )} */}
                  <div className="lecture-card-footer">
                    <span className="view-link">View Details</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;


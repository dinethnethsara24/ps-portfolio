import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { lectureData, lectures } from '../data/lectures';
import FormattedText from './FormattedText';
import './LecturePage.css';

const getReadableTextColor = (hex) => {
  if (!hex) return '#0F172A';
  const normalized = hex.replace('#', '');
  const r = parseInt(normalized.substring(0, 2), 16);
  const g = parseInt(normalized.substring(2, 4), 16);
  const b = parseInt(normalized.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? '#0F172A' : '#F8FAFC';
};

const LecturePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const lectureId = parseInt(id);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isContentExpanded, setIsContentExpanded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Find next lecture
  const currentIndex = lectures.findIndex(l => l.id === lectureId);
  const nextLecture = currentIndex >= 0 && currentIndex < lectures.length - 1 
    ? lectures[currentIndex + 1] 
    : null;

  const lecture = lectureData[lectureId] || {
    title: `Lecture ${lectureId}`,
    date: 'TBD',
    description: 'Lecture description - customize this in lectures.js',
    content: 'Add your lecture content here. You can customize this section in the lectures.js file.',
    images: [],
    notes: [
      { title: 'Lecture Notes', content: 'Add your notes here. Edit the lectureData object in lectures.js to customize this content.' },
    ],
    additionalNotes: '',
  };

  const paletteMeta = lectures.find(l => l.id === lectureId);
  const themeColor = paletteMeta?.colorHex || '#BE123C';
  const accentTextColor = getReadableTextColor(themeColor);
  const headerStyle = {
    background: `linear-gradient(135deg, ${themeColor} 0%, #0F172A 100%)`
  };
  const nextButtonStyle = {
    background: `linear-gradient(135deg, ${themeColor} 0%, rgba(15, 23, 42, 0.9) 100%)`,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    boxShadow: `0 15px 35px ${themeColor}40`
  };
  const viewMoreButtonStyle = {
    background: `linear-gradient(135deg, ${themeColor} 0%, rgba(15, 23, 42, 0.9) 100%)`,
    borderColor: themeColor,
    boxShadow: `0 12px 30px ${themeColor}33`
  };
  const isProjectLecture = lecture.specialLayout?.type === 'projectShowcase';
  const projectLayout = lecture.specialLayout;
  const slideshowImages = projectLayout?.galleryImages || [];

  // Close modal on ESC key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
      }
    };
    if (selectedImage) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [selectedImage]);

  useEffect(() => {
    setCurrentSlide(0);
    setIsContentExpanded(false);
  }, [lectureId]);

  useEffect(() => {
    if (!isProjectLecture || slideshowImages.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slideshowImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isProjectLecture, slideshowImages.length]);

  const handlePrevSlide = () => {
    if (slideshowImages.length === 0) return;
    setCurrentSlide(prev => (prev - 1 + slideshowImages.length) % slideshowImages.length);
  };

  const handleNextSlide = () => {
    if (slideshowImages.length === 0) return;
    setCurrentSlide(prev => (prev + 1) % slideshowImages.length);
  };

  const openImageModal = (image) => {
    if (image.src) {
      setSelectedImage(image);
    }
  };

  const closeImageModal = () => {
    setSelectedImage(null);
  };

  return (
    <div className="lecture-page">
      <div className="lecture-header" style={headerStyle}>
        <div className="container">
          <div className="lecture-breadcrumb">
            <a href="/">Home</a> / <span>{lecture.title}</span>
          </div>
          <div className="lecture-header-content">
            <div className="lecture-header-text">
              <h1 className="lecture-title">{lecture.title}</h1>
              {/* <p className="lecture-date">Date: {lecture.date}</p> */}
              <p className="lecture-description">{lecture.description}</p>
              {/* {paletteMeta && (
                <div className="lecture-accent-meta">
                  <span className="accent-label">Palette</span>
                  <span 
                    className="accent-badge"
                    style={{ backgroundColor: themeColor, color: accentTextColor }}
                  >
                    {paletteMeta.colorName}
                  </span>
                  <span className="accent-hex">{paletteMeta.colorHex}</span>
                </div>
              )} */}
            </div>
            {nextLecture && (
              <button 
                className="next-lecture-btn"
                style={nextButtonStyle}
                onClick={() => navigate(`/lecture/${nextLecture.id}`)}
              >
                Next Lecture →
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="lecture-content">
        <div className="container">
          {isProjectLecture ? (
            <>
              {projectLayout?.summary && (
                <div className="project-hero">
                  <p className="project-summary-text">{projectLayout.summary}</p>
                  {projectLayout.highlights && (
                    <div className="project-highlight-grid">
                      {projectLayout.highlights.map((highlight, index) => (
                        <div key={index} className="project-highlight-card">
                          <span className="project-highlight-label">{highlight.label}</span>
                          <span className="project-highlight-value">{highlight.value}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {slideshowImages.length > 0 && (
                <div className="project-slider">
                  <button className="slider-control prev" onClick={handlePrevSlide} aria-label="Previous slide">
                    ‹
                  </button>
                  <div className="project-slide">
                    <img
                      src={slideshowImages[currentSlide].src}
                      alt={slideshowImages[currentSlide].alt || `Project slide ${currentSlide + 1}`}
                    />
                    {slideshowImages[currentSlide].caption && (
                      <p className="project-slide-caption">{slideshowImages[currentSlide].caption}</p>
                    )}
                  </div>
                  <button className="slider-control next" onClick={handleNextSlide} aria-label="Next slide">
                    ›
                  </button>
                  <div className="slider-dots">
                    {slideshowImages.map((_, index) => (
                      <button
                        key={index}
                        className={`slider-dot ${index === currentSlide ? 'active' : ''}`}
                        onClick={() => setCurrentSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {projectLayout?.sections && (
                <div className="project-sections-grid">
                  {projectLayout.sections.map((section, index) => (
                    <div key={index} className="project-section-card">
                      <div className="project-section-header">
                        <span className="section-index">{(index + 1).toString().padStart(2, '0')}</span>
                        <h3>{section.title}</h3>
                      </div>
                      <div className="project-section-body">
                        <FormattedText text={section.content} />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {lecture.additionalNotes && (
                <div className="custom-section">
                  <h2>Personal Reflection</h2>
                  <div className="custom-content">
                    <FormattedText text={lecture.additionalNotes} />
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="content-section">
                <h2>Lecture Content</h2>
                <div className={`content-text ${!isContentExpanded ? 'content-preview' : ''}`}>
                  <FormattedText text={lecture.content} />
                </div>
                {lecture.content && lecture.content.length > 500 && (
                  <button 
                    className="view-more-btn"
                    style={viewMoreButtonStyle}
                    onClick={() => setIsContentExpanded(!isContentExpanded)}
                  >
                    {isContentExpanded ? 'View Less' : 'View More'}
                  </button>
                )}
              </div>

              {lecture.images && lecture.images.length > 0 && (
                <div className="images-section">
                  <h2>Lecture Images</h2>
                  <div className="images-grid">
                    {lecture.images.map((image, index) => (
                      <div key={index} className="image-card">
                        <div 
                          className="image-wrapper"
                          onClick={() => openImageModal(image)}
                          style={{ cursor: image.src ? 'pointer' : 'default' }}
                        >
                          <img 
                            src={image.src} 
                            alt={image.alt || `Lecture image ${index + 1}`}
                            className="lecture-image"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              const placeholder = e.target.nextElementSibling;
                              if (placeholder) {
                                placeholder.style.display = 'flex';
                              }
                            }}
                          />
                          <div className="image-placeholder" style={{ display: 'none' }}>
                            <span>📷</span>
                            <p>Image not found</p>
                            <small>Place your image at: {image.src}</small>
                          </div>
                          {image.src && (
                            <div className="image-overlay">
                              {/* <span className="expand-icon">🔍</span> */}
                              <span className="expand-text">Click to expand</span>
                            </div>
                          )}
                        </div>
                        {image.caption && (
                          <p className="image-caption">{image.caption}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="notes-section">
                <h2>Lecture Notes</h2>
                <div className="notes-grid">
                  {lecture.notes.map((note, index) => (
                    <div key={index} className="note-card">
                      <h3 className="note-title">{note.title}</h3>
                      <div className="note-content">
                        <FormattedText text={note.content} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {lecture.additionalNotes && (
                <div className="custom-section">
                  <h2>Personal Reflection</h2>
                  <div className="custom-content">
                    <FormattedText text={lecture.additionalNotes} />
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div className="image-modal" onClick={closeImageModal}>
          <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="image-modal-close" onClick={closeImageModal}>
              ×
            </button>
            <img 
              src={selectedImage.src} 
              alt={selectedImage.alt || 'Expanded image'}
              className="image-modal-image"
            />
            {selectedImage.caption && (
              <p className="image-modal-caption">{selectedImage.caption}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LecturePage;


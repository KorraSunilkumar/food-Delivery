import React from 'react';
import './SearchNotFound.css';

const SearchNotFound = ({ show, onClose, query }) => {
  if (!show) return null;

  return (
    <div className="search-not-found-overlay" onClick={onClose}>
      <div className="search-not-found-content" onClick={(e) => e.stopPropagation()}>
        <div className="search-not-found-header">
          <h2>Not Found</h2>
          <button className="close-btn" onClick={onClose}>&amp;times;</button>
        </div>
        <div className="search-not-found-body">
          <p className="message">Sorry, "{query}" is not available in our menu.</p>
          <p className="suggestion">Try searching for something else!</p>
        </div>
        <div className="search-not-found-footer">
          <button className="ok-btn" onClick={onClose}>OK</button>
        </div>
      </div>
    </div>
  );
};

export default SearchNotFound;

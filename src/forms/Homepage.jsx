import React from 'react';
import './Homepage.scss';
const Homepage = () => {
  return (
    <div className="homepage-container">
      <div className="directory-menu">
        <div className="menu-item">
          <div className="content">
            <h1 className="title">HATS</h1>
            <span className="subtitle">SHOP NOW</span>
          </div>
        </div>
         <div className="menu-item">
          <div className="content">
            <h1 className="title">jackets</h1>
            <span className="subtitle">SHOP NOW</span>
          </div>
          </div>
         <div className="menu-item">
          <div className="content">
            <h1 className="title">SWEATERS</h1>
            <span className="subtitle">SHOP NOW</span>
          </div>
        </div>
         <div className="menu-item">
          <div className="content">
            <h1 className="title">wOMEN</h1>
            <span className="subtitle">SHOP NOW</span>
          </div>
        </div>
         <div className="menu-item">
          <div className="content">
            <h1 className="title">meN</h1>
            <span className="subtitle">SHOP NOW</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;

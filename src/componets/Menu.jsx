import React from 'react'

export default function Menu() {
  return (
    <>
      <div className="w3-top">
        <div className="w3-bar w3-theme-d2 w3-left-align w3-large">
          <a href="#" className="w3-bar-item w3-button w3-theme-d4">
            <i className="fa fa-home w3-margin-right"></i>Logo
          </a>
        </div>
      </div>

      <div id="navDemo" className="w3-bar-block w3-theme-d2 w3-hide">
        <a href="#" className="w3-bar-item w3-button">Link 1</a>
        <a href="#" className="w3-bar-item w3-button">Link 2</a>
      </div>
    </>
  );
}
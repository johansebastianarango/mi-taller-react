import React from 'react'

export default function Rooms() {
  return (
    <div className="w3-col m7">

      <div className="w3-card w3-round w3-white w3-padding">
        <h6 className="w3-opacity">Publicar</h6>
        <p contentEditable className="w3-border w3-padding">
          ¿Qué estás pensando?
        </p>
        <button className="w3-button w3-theme">
          <i className="fa fa-pencil"></i> Post
        </button>
      </div>

      <div className="w3-container w3-card w3-white w3-round w3-margin">
        <h4>John Doe</h4>
        <p>Este es un post de ejemplo</p>
      </div>

    </div>
  );
}
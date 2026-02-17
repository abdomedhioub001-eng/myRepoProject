import { useState } from "react";
import './index.css'
function Details({ informations }) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="mt-3">
      <button
        className="btn btn-outline-secondary w-100"
        onClick={() => setShowDetails(!showDetails)}
      >
        {showDetails ? "Masquer les détails" : "Voir les détails"}
      </button>

      {showDetails && (
        <ul className="list-group mt-3">
          <li className="list-group-item">
            🎦 <strong>Cinéma :</strong> {informations.cinema}
          </li>
          <li className="list-group-item">
            📍 <strong>Ville :</strong> {informations.city}
          </li>
          <li className="list-group-item">
            💰 <strong>Prix :</strong> {informations.price}
          </li>
          <li className="list-group-item">
            🕒 <strong>Horaires disponibles :</strong>{" "}
            {informations.horaires.join(", ")}
          </li>
        </ul>
      )}
    </div>
  );
}

export default Details;

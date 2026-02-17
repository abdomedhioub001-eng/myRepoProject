import { useState } from "react";
import Swal from 'sweetalert2';
import Details from "./details";

function Card({ movie, isLoggedIn, onLoginRequired }) {
  const [showReservation, setShowReservation] = useState(false);
  const [selectedTime, setSelectedTime] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [userData, setUserData] = useState({
    nom: "",
    email: ""
  });

  const handleReserveClick = () => {
  
    if (!isLoggedIn) {
      Swal.fire({
        title: 'Connexion requise',
        text: 'Vous devez vous connecter pour réserver ce film',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#667eea',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Se connecter',
        cancelButtonText: 'Annuler'
      }).then((result) => {
        if (result.isConfirmed) {
          onLoginRequired();
        }
      });
      return;
    }
    if (!selectedTime) {
      Swal.fire({
        icon: "warning",
        title: "Horaire manquant",
        text: "Veuillez choisir un horaire avant de réserver !",
        confirmButtonColor: "#ffc107"
      });
      return;
    }
    setShowForm(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    if (!userData.nom || !userData.email) {
      Swal.fire({
        icon: "warning",
        title: "Champs manquants",
        text: "Veuillez remplir tous les champs !",
        confirmButtonColor: "#ffc107"
      });
      return;
    }

    Swal.fire({
      icon: "success",
      title: "Réservation confirmée ! 🎟️",
      html: `
        <div style="text-align: left;">
          <p><strong>Film:</strong> ${movie.title}</p>
          <p><strong>Horaire:</strong> ${selectedTime}</p>
          <p><strong>Cinéma:</strong> ${movie.cinema} (${movie.city})</p>
          <p><strong>Nom:</strong> ${userData.nom}</p>
          <p><strong>Email:</strong> ${userData.email}</p>
          <p><strong>Prix:</strong> ${movie.price}</p>
        </div>
      `,
      confirmButtonColor: "#28a745",
      confirmButtonText: "Parfait !"
    });

    // Réinitialiser
    setShowReservation(false);
    setShowForm(false);
    setSelectedTime("");
    setUserData({ nom: "", email: "" });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCancel = () => {
    setShowReservation(false);
    setShowForm(false);
    setSelectedTime("");
    setUserData({ nom: "", email: "" });
  };

  return (
    <div className="col">
      <div className="card h-100 shadow-sm">
        <img
          src={movie.image}
          className="card-img-top"
          alt={movie.title}
          style={{ height: "400px", objectFit: "cover" }}
        />
        <div className="card-body">
          <h5 className="card-title">{movie.title}</h5>
          <p className="card-text">{movie.desc}</p>
          <p>
            <strong>Cinéma :</strong> {movie.cinema} ({movie.city}) <br />
            <strong>Prix :</strong> {movie.price}
          </p>

          <Details informations={movie} />

          <button
            className="btn btn-primary mt-3"
            onClick={() => setShowReservation(!showReservation)}
          >
            {showReservation ? "Annuler" : "🎟️ Réserver"}
          </button>

          {showReservation && (
            <div className="mt-3">
              <label className="form-label">Choisir un horaire :</label>
              <select
                className="form-select"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
              >
                <option value="">-- Sélectionnez --</option>
                {movie.horaires.map((h, i) => (
                  <option key={i} value={h}>
                    {h}
                  </option>
                ))}
              </select>

              {!showForm ? (
                <button
                  className="btn btn-success mt-3 w-100"
                  onClick={handleReserveClick}
                  disabled={!selectedTime}
                >
                  {isLoggedIn ? "Confirmer la réservation" : "Se connecter pour réserver"}
                </button>
              ) : (
                <form onSubmit={handleFormSubmit} className="mt-3">
                  <div className="mb-3">
                    <label className="form-label">Nom complet *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="nom"
                      value={userData.nom}
                      onChange={handleInputChange}
                      placeholder="Votre nom"
                      required
                    />
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label">Email *</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={userData.email}
                      onChange={handleInputChange}
                      placeholder="votre@email.com"
                      required
                    />
                  </div>

                  <div className="d-grid gap-2">
                    <button type="submit" className="btn btn-success">
                      🎟️ Finaliser la réservation
                    </button>
                    <button 
                      type="button" 
                      className="btn btn-outline-secondary"
                      onClick={handleCancel}
                    >
                      Annuler
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Card;
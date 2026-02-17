
import { useState, useEffect } from "react";
import Swal from 'sweetalert2';
import Card from "./carde";
import { MoviesArr } from "./data";
import Login from "./Login";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [recherche, setRecherche] = useState("");
  const [filmsFiltres, setFilmsFiltres] = useState(MoviesArr);
  useEffect(() => {
    const resultat = MoviesArr.filter((movie) =>
      movie.title.toLowerCase().includes(recherche.toLowerCase()) ||
      movie.genre.toLowerCase().includes(recherche.toLowerCase()) ||
      movie.cinema.toLowerCase().includes(recherche.toLowerCase()) ||
      movie.city.toLowerCase().includes(recherche.toLowerCase())
    );
    setFilmsFiltres(resultat);
  }, [recherche]);

  const handleLogin = (status) => {
    setIsLoggedIn(status);
    setShowLogin(false);
  };

  const handleLogout = () => {
    Swal.fire({
      title: 'Déconnexion',
      text: 'Voulez-vous vous déconnecter ?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#667eea',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Oui, déconnecter',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        setIsLoggedIn(false);
        Swal.fire({
          icon: "success",
          title: "Déconnecté !",
          text: "Vous avez été déconnecté avec succès",
          timer: 1500,
          showConfirmButton: false
        });
      }
    });
  };

  if (showLogin) {
    return <Login onLogin={handleLogin} onCancel={() => setShowLogin(false)} />;
  }

  return (
    <div className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-column flex-md-row gap-3">
        <h1 className="mb-0 text-center text-md-start">CinéTunisie - Réservations</h1>

        <div className="d-flex align-items-center gap-3 flex-column flex-md-row w-100" style={{maxWidth: "600px"}}>
          <div className="input-group">
            <span className="input-group-text bg-white border-end-0">
              Search
            </span>
            <input
              type="text"
              className="form-control py-3 border-start-0"
              placeholder="Rechercher film, genre, cinéma, ville..."
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
            />
          </div>
          {isLoggedIn ? (
            <div className="d-flex align-items-center gap-2">
              <span className="text-success">Connecté</span>
              <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
                Déconnexion
              </button>
            </div>
          ) : (
            <span className="text-muted">Non connecté</span>
          )}
        </div>
      </div>

      <p className="text-center text-muted mb-5">
        Découvrez les films à l’affiche et réservez vos places
      </p>

     
      {filmsFiltres.length === 0 ? (
        <div className="text-center py-5">
          <h4 className="text-muted">
            Aucun film trouvé pour "<strong>{recherche}</strong>"
          </h4>
          <p>Essayez "Dune", "horreur", "Tunis", "action"...</p>
        </div>
      ) : (
        <div className="row justify-content-center g-4">
          {filmsFiltres.map((movie) => (
            <div
              key={movie.id}
              className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center"
            >
              <Card
                movie={movie}
                isLoggedIn={isLoggedIn}
                onLoginRequired={() => setShowLogin(true)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
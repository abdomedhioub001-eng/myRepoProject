import { useState } from "react";
import Swal from 'sweetalert2';
import './Login.css';

function Login({ onLogin, onCancel }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const ADMIN_USERNAME = "admin";
  const ADMIN_PASSWORD = "admin123";

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      Swal.fire({
        icon: "success",
        title: "Connexion réussie !",
        text: `Bienvenue ${username}`,
        confirmButtonColor: "#667eea",
        timer: 1500,
        showConfirmButton: false
      }).then(() => {
        onLogin(true);
      });
    } else {
      Swal.fire({
        icon: "error",
        title: "Accès refusé",
        text: "Identifiants incorrects !",
        confirmButtonColor: "#dc3545"
      });
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">🔐 Connexion Requise</h2>
        <p className="login-subtitle">Connectez-vous pour réserver ce film</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <label className="form-label">Nom d'utilisateur</label>
            <input
              className="form-control"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Votre nom d'utilisateur"
              required
            />
          </div>
          
          <div className="form-group mb-4">
            <label className="form-label">Mot de passe</label>
            <input
              className="form-control"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Votre mot de passe"
              required
            />
          </div>
          
          <div className="d-grid gap-2">
            <button type="submit" className="btn btn-primary login-btn">
              Se connecter
            </button>
            <button 
              type="button" 
              className="btn btn-outline-secondary"
              onClick={onCancel}
            >
              Annuler
            </button>
          </div>
        </form>

        <div className="login-info mt-3">
          <small className="text-muted">
            💡 Identifiants : <strong>{ADMIN_USERNAME}</strong> / <strong>{ADMIN_PASSWORD}</strong>
          </small>
        </div>
      </div>
    </div>
  );
}

export default Login;
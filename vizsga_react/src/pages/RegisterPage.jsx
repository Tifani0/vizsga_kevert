import {Link, useNavigate } from "react-router";
import {  useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";

function RegisterPage() {
    const [name, setName] = useState("");
    const [felhasznalonev, setFelhasznalonev] = useState("");
    const [telefonszam, setTelefonszam] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  

  
  
useEffect(() => {
  if (isAuthenticated) {
    navigate("/dashboard");
  }
}, [isAuthenticated, navigate]);
  // ... (JSX return)
  const validateForm = () => {
    const newErrors = {};
    
    if (!name) {
      newErrors.name = "A név kötelező";
    } else if (name.length < 3) {
      newErrors.name = "A névnek legalább 3 karakter hosszúnak kell lennie";
    }
    
    if (!email) {
      newErrors.email = "Az email cím kötelező";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Érvénytelen email formátum";
    }
    
    if (!password) {
      newErrors.password = "A jelszó kötelező";
    } else if (password.length < 8) {
      newErrors.password =
      "A jelszónak legalább 8 karakter hosszúnak kell lennie";
    }
    
    if (!confirmPassword) {
      newErrors.confirmPassword = "A jelszó megerősítése kötelező";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "A két jelszó nem egyezik";
    }
    
    return newErrors;
  };
  // Validáció
const handleSubmit = async (e) => {
  e.preventDefault();

  const validationErrors = validateForm();
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  setLoading(true);
  setServerError("");

  try {
    const result = await register(name, email, password);
    setSuccessMessage(result.message);

    setTimeout(() => {
      navigate("/login");
    }, 2000);
  } catch (error) {
    setServerError(error.message);
  } finally {
    setLoading(false);
  }
};


    
  return  (
    <div className="page register-page">
      <div className="register-container">
        <h1>Regisztráció</h1>
        <p>Ingyenes regisztráció</p>
        {serverError && <div className="alert alert-error">{serverError}</div>}

        {successMessage && (
          <div className="alert alert-success">{successMessage}</div>
        )}
        <form className="register-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Teljes név</label>
            <input type="text" id="name" name="name" value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) {
                  setErrors((prev) => ({ ...prev, name: "" }));
                }
              }}
              className={errors.name ? "input-error" : ""}
              placeholder="Kovács János"
              disabled={loading}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="felhasználónév">Felhasználónév</label>
            <input type="text" id="felhasználónév" name="felhasznalonev"
            value={felhasznalonev}
              onChange={(e) => {
                setFelhasznalonev(e.target.value);
                if (errors.felhasznalonev) {
                  setErrors((prev) => ({ ...prev, felhasznalonev: "" }));
                }
              }}
              className={errors.felhasznalonev ? "input-error" : ""}
              placeholder="janosk123"
              disabled={loading}
            />
            {errors.felhasznalonev && <span className="error-text">{errors.felhasznalonev}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="telefonszam">Telefonszám</label>
            <input type="text" id="telefonszam"  name="telefonszam" value={telefonszam}
              onChange={(e) => {
                setTelefonszam(e.target.value);
                if (errors.telefonszam) {
                  setErrors((prev) => ({ ...prev, telefonszam: "" }));
                }
              }}
              className={errors.telefonszam ? "input-error" : ""}
              placeholder="06 12 345 6789"
              disabled={loading}
            />
            {errors.telefonszam && <span className="error-text">{errors.telefonszam}</span>} 
          </div>
          <div className="form-group">
            <label htmlFor="email">Email cím</label>
            <input type="email" id="email" name="email" value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: "" }));
                }
              }}
              className={errors.email ? "input-error" : ""}
              placeholder="email@példa.hu"
              disabled={loading}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="password">Jelszó</label>
            <input type="password" id="password" name="password" value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) {
                  setErrors((prev) => ({ ...prev, password: "" }));
                }
              }}
              className={errors.password ? "input-error" : ""}
              placeholder="Legalább 8 karakter"
              disabled={loading}
            />
            {errors.password && (
              <span className="error-text">{errors.password}</span> )}
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">Jelszó megerősítése</label>
            <input
              type="password"
              id="confirmPassword"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (errors.confirmPassword) {
                  setErrors((prev) => ({ ...prev, confirmPassword: "" }));
                }
              }}
              className={errors.confirmPassword ? "input-error" : ""}
              placeholder="Jelszó újra"
              disabled={loading}
            />
            {errors.confirmPassword && (
              <span className="error-text">{errors.confirmPassword}</span>
            )}
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
           {loading ? "Regisztráció..." : "Regisztráció"}
          </button>
        </form>
        <p className="login-link">
          Már van fiókod? <Link to="/login">Jelentkezz be!</Link>
        </p>
      </div>
    </div>
  );
}
export default RegisterPage;
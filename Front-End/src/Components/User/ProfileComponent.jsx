import { useAuth } from "../Authentication/AuthContext";
import { useNavigate } from "react-router-dom";
import { FavoriteListComponent } from "../User/FavoriteListComponent";
import { UpcomingReservationsComponent } from "../User/UpcomingReservationsComponent";
import { useState } from "react";
import "../User/FavoriteListComponent";
import "../User/UpcomingReservationsComponent";
import "../../styles/User/profile.css";

const getInitials = (name, lastName) => {
  const first = name?.charAt(0) ?? "";
  const last = lastName?.charAt(0) ?? "";
  return (first + last).toUpperCase();
};

export const ProfileComponent = () => {
  const [activeTab, setActiveTab] = useState("proximas");

  const { user, logout } = useAuth();
  const navigate = useNavigate();
  

  const handleLogout = () => {
    logout(); //borra el token
    navigate("/"); //redirige al login
  };

  console.log(activeTab);

  return (
    <div className="profile-container">
      <div className="profile-banner">
        <h2 className="banner-title">Bienvenido a Lavelle One</h2>
      </div>

      <div className="pfr-content-container">
        <div className="profile-header">
          <div className="avatar">
            {getInitials(user?.name, user?.lastName)}
          </div>

          <div className="user-info">
            <h2 className="user-name">
              {user?.name} {user?.lastName}
            </h2>
          </div>
        </div>
        <button className="pfr-logout" onClick={handleLogout}>
          Cerrar sesión
        </button>

        <div className="pfr-welcome-container">
          <h2 className="pfr-welcome-title">
            Bienvenida de nuevo, {user?.name}
          </h2>
          <p>
            Tu próxima estancia empieza aquí. Todos los detalles, en un solo
            lugar.
          </p>
        </div>

        <div className="pfr-nav-container">
          <ul className="pfr-nav-list">
            <li
              onClick={() => setActiveTab("historial")}
              className={activeTab === "historial" ? "active" : ""}
            >
              Historial de reservas
            </li>
            <li
              onClick={() => setActiveTab("proximas")}
              className={activeTab === "proximas" ? "active" : ""}
            >
              Próximas reservas
            </li>
            <li
              onClick={() => setActiveTab("favoritos")}
              className={activeTab === "favoritos" ? "active" : ""}
            >
              Mis favoritos
            </li>
          </ul>
        </div>

        {activeTab === "historial" && <p>Historial de reservas</p>}
        {activeTab === "proximas" && <UpcomingReservationsComponent />}
        {activeTab === "favoritos" && <FavoriteListComponent />}

        {activeTab !== "favoritos" && (
          <div className="pfr-btm-cards-container">
            <div className="pfr-subcard">
              <h2 className="pfr-subcard-title">Mis favoritos</h2>
              <p className="pfr-subcard-text">
                Tus lugares por descubrir. Reúne aquí las estancias que te
                inspiran.
              </p>
              <button
                className="pfr-subcard-btn"
                onClick={() => setActiveTab("favoritos")}
              >
                Ver favoritos
              </button>
            </div>

            <div className="pfr-subcard">
              <h2 className="pfr-subcard-title">Datos personales</h2>
              <p className="pfr-subcard-text">
                {user?.name} {user?.lastName}. Tu información personal, siempre
                a mano.
              </p>
              <button className="pfr-subcard-btn">Ver mi perfil</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

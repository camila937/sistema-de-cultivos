import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/c.png";
import hero from "../assets/h.png";

export default function Main() {
  return (
    <main>
      <section
        className="hero hero-custom"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(0,0,0,.65),
              rgba(0,0,0,.65)
            ),
            url(${hero})
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "60vh",
          display: "flex",
          alignItems: "center",
          color: "white"
        }}
      >
        <div className="hero-body" style={{ width: "100%", padding: "3rem 0" }}>
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-3 text-center mb-4 mb-md-0">
                <img src={logo} alt="Logo" style={{ maxWidth: "150px" }} />
              </div>
              <div className="col-md-9 text-center text-md-start">
                <h1 className="display-4 fw-bold text-white mb-2">
                  VertiControl
                </h1>
                <h2 className="h4 text-success-light mb-3" style={{ color: "#eefaf3" }}>
                  Gestión de Cultivos Verticales
                </h2>
                <p className="lead text-light mb-4">
                  Plataforma inteligente para la gestión de riego,
                  monitoreo y seguimiento de cultivos verticales.
                </p>
                <div className="d-flex gap-3 justify-content-center justify-content-md-start">
                  <Link to="/login" className="btn btn-success btn-lg">
                    🔐 Iniciar Sesión
                  </Link>
                  <Link to="/registro" className="btn btn-light btn-lg">
                    📝 Registrarse
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-white">
        <div className="container text-center">
          <h2 className="display-5 fw-bold text-dark">
            CECyTEM Plantel Jocotitlán
          </h2>
        </div>
      </section>
    </main>
  );
}

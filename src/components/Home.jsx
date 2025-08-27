import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <h1 className="title">ZEI STORE</h1>
      <p className="slogan">“Ropa para todos, estilo para ti”</p>

      <div className="card">
        <h2>Descripción</h2>
        <p>
          Este proyecto consiste en una aplicación web interactiva desarrollada
          con <strong>React</strong>, enfocada en facilitar la venta en línea de
          ropa a través de una interfaz moderna, intuitiva y adaptable. La
          arquitectura está basada en componentes reutilizables, lo que permite
          un desarrollo escalable y mantenible.
        </p>
      </div>

      <div className="card">
        <h2>Funcionalidades principales</h2>
        <ul>
          <li>✅ Registro de usuarios para gestionar compras y ventas.</li>
          <li>
            👕 Gestión de productos (camisas, zapatos, otros artículos) con:
            <ul className="sub-list">
              <li>Tipo de producto</li>
              <li>Género (hombre, mujer, niño o niña)</li>
              <li>Descripción detallada</li>
            </ul>
          </li>
          <li>📦 Control de ventas vinculadas a cada usuario.</li>
          <li>🔍 Interfaz amigable y navegación sencilla.</li>
        </ul>
      </div>

      <div className="card">
        <h2>Tecnologías utilizadas</h2>
        <ul>
          <li><strong>Frontend:</strong> React (componentes funcionales y hooks)</li>
          <li><strong>Estilos:</strong> CSS Modules</li>
          <li><strong>Gestión de estado:</strong> useState, useContext</li>
          <li><strong>Backend (opcional):</strong> React</li>
          <li><strong>Despliegue:</strong> Render + GitHub</li>
        </ul>
      </div>

      <div className="card">
        <h2>Modelo Entidad-Relación (MER)</h2>
        <p>A continuación se muestra el diagrama MER del proyecto.</p>
        {/* Aquí puedes insertar una imagen */}
        {/* <img src="/mer.png" alt="Modelo Entidad-Relación" className="mer-img" /> */}
      </div>
    </div>
  );
}

import React, { useState } from "react";
import "./Inserts.css";

const Inserts = () => {
  const images = [
    { src: "/img/1.jpg", text: "insert usuarios" },
    { src: "/img/2.jpg", text: "insert categorias" },
    { src: "/img/3.jpg", text: "insert productos" },
    { src: "/img/4.jpg", text: "insert carritos" },
    { src: "/img/5.jpg", text: "insert carrito_producto" },
    { src: "/img/6.jpg", text: "insert pedidos" },
    { src: "/img/7.jpg", text: "insert pedidos_productos" },
    { src: "/img/8.jpg", text: "insert metodos_pago" },
    { src: "/img/9.jpg", text: "insert envios" },
    { src: "/img/10.jpg", text: "insert pagos" },
    { src: "/img/11.jpg", text: "consulta pedidos y envios realizados de cada usuario" },
    { src: "/img/12.jpg", text: "se crea un pedido producto con un pedido inexistente" },
    { src: "/img/13.jpg", text: "nos otorga un error ya que el producto no existe" },
  ];

  const [currentPage, setCurrentPage] = useState(0);
  const [selectedImage, setSelectedImage] = useState(null);

  const imagesPerPage = 3;
  const totalPages = Math.ceil(images.length / imagesPerPage);
  const startIndex = currentPage * imagesPerPage;
  const currentImages = images.slice(startIndex, startIndex + imagesPerPage);

  const nextPage = () => {
    if (currentPage < totalPages - 1) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  return (
    <div className="container">
      <div className="content">
        <h2>Galería de Inserts</h2>

        <div className="gallery">
          {currentImages.map((img, index) => (
            <div
              key={index}
              className="image-card"
              onClick={() => setSelectedImage(img.src)}
            >
              <img src={img.src} alt={`Insert ${index}`} />
              <p>{img.text}</p> {/* ✅ Texto debajo de cada imagen */}
            </div>
          ))}
        </div>

        {/* 🔽 Botones centrados debajo de la galería 🔽 */}
        <div className="pagination">
          <button onClick={prevPage} disabled={currentPage === 0}>
            Atrás
          </button>
          <button onClick={nextPage} disabled={currentPage === totalPages - 1}>
            Siguiente
          </button>
        </div>
      </div>

      {/* Imagen en grande */}
      {selectedImage && (
        <div className="modal" onClick={() => setSelectedImage(null)}>
          <span className="close">&times;</span>
          <img className="modal-content" src={selectedImage} alt="Selected" />
        </div>
      )}
    </div>
  );
};

export default Inserts;

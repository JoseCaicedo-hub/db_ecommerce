import React, { useState } from "react";
import "./Inserts.css";

const Inserts = () => {
  const images = [
    { src: "/img/14.jpg", text: "MODELO ENTIDAD RELACION" },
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

        <div className="pagination">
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

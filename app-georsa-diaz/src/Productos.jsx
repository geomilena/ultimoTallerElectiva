import React, { useEffect, useState } from "react";

function Productos() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    console.log("USE EFFECT INICIADO"); // 🔥 prueba 1

    fetch("https://api.escuelajs.co/api/v1/products")
      .then((res) => res.json())
      .then((data) => {
        console.log("DATA RECIBIDA:", data); // 🔥 prueba 2
        setProductos(data);
      })
      .catch((error) => console.error("Error cargando productos:", error));
  }, []);

  return (
    <div>
      <h2>Lista de Productos</h2>

      {productos.map((item) => (
        <div key={item.id} style={{ marginBottom: "20px" }}>
          <h3>{item.title}</h3>

          {item.images?.[0] && (
            <img
              src={item.images[0]}
              width={150}
              alt={item.title}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default Productos;

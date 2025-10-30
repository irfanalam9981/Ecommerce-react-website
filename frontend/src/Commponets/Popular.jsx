import React, { useEffect, useState } from "react";
import Item from './Item';

function Popular() {
  const [popularWomen, setPopularWomen] = useState([]);

  useEffect(() => {
    fetch('http://localhost:4000/popularinwomen')
      .then((response) => response.json())
      .then((data) => setPopularWomen(data))
      .catch((err) => console.error("Failed to fetch popular women's products:", err));
  }, []);

  return (
    <div className="container">
      <div className="popular">
        <h2>POPULAR IN WOMEN'S</h2>
        <hr />
        <div className="row popular_items">
          {popularWomen.map((product, i) => (
            <Item 
              key={i}
              id={product.id}
              name={product.name}
              image={product.image}
              new_price={product.new_price}
              old_price={product.old_price}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Popular;

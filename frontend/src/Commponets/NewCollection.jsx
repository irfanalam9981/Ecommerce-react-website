import React, { useState, useEffect } from "react";
import Item from './Item';

const NewCollection = () => {
  const [new_collection, setNew_collection] = useState([]);

  useEffect(() => {
    fetch('http://localhost:4000/newcollection')
      .then((response) => response.json())
      .then((data) => setNew_collection(data));
  }, []);

  return (
    <div className="container">
      <div className="popular">
        <h2>NEW COLLECTIONS</h2>
        <hr />
        <div className="row popular_items">
          {new_collection.map((product, i) => (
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
};

export default NewCollection;

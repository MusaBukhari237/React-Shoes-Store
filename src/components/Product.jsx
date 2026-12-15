// Import React ,Json File For Products Data and React Router Dom
import React from "react";
import Products from "./../Products.json";
import { Link } from "react-router-dom";

function Product() {
  return (
    <div>

      <h1 className="titlebar">Products</h1>

      {/* Products Loop */}
      <div className="Product-Container">
        {Object.keys(Products).map((keyName , ind) => {
          let Product = Products[keyName];
          return (
            <div  className="Product">
            <Link key={keyName} id={ind} to={`/product/${keyName}`}>
              <div className="box-title">
              <h2 className="product-title">{Product.name}</h2>
              </div>
              <div className="box-img">
              <img className="product-img" src={Product.img} alt="lamp"  />
              </div>
              <div className="box-price">
              <h4 className="product-price"><b className="product-b-price" >Price : </b>{Product.price}</h4>
              </div>
            </Link>
            </div>
          );
        })
        }
      </div>
    </div>
  );
};

export default Product;

// Import React ,Json File For Products Data and React Router Dom
import React from "react";
import Products from "./../Products.json";
import { Link , useParams} from "react-router-dom";

function Product() {
  let {Productid} = useParams();
  let Product = Products[Productid];


  if (!Product)
  return (
  <div>
      <Link to="/product" aria-label="Back to products">
    <h1 className="Back_to_Product"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" /></svg></h1>
    </Link>
    <h1 className="titlebar">Product Not Found</h1>
  </div>

  );

  return (
    <div>
    <Link to="/product" aria-label="Back to products">
    <h1 className="Back_to_Product"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" /></svg></h1>
    </Link>

      <h1 className="titlebar">Product Details</h1>
      <div className="Product_box">
      <div>
              <div key={Productid} className="Product Product_ITEM">
              <div className="box-title">
              <h2 className="product-title">{Product.name}</h2>
              </div>
              <div className="box-img">
              <img className="product-img" src={Product.img} alt="lamp"  />
              </div>
              <div className="box-price">
              <h4 className="product-price"><b className="product-b-price" >Price : </b>{Product.price}</h4>
              </div>

              <div className="box-desc">
              <h5>Description</h5>
              <h2 className="product-desc">{Product.desc}</h2>
              </div>

            </div>
</div>
      </div>
    </div>
  );
};

export default Product;

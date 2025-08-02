import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';


function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null)

  const navigate = useNavigate();
  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((response) => response.json())
      .then((data) => setProduct(data))
  }, [id])
  return product ? (
    <>
      <section className="details ">
        <div className="card card-details mt-5  w-25 m-auto">
          <div className="img-details">
            <img src={product.thumbnail} className="card-img-top" alt="..." />
          </div>
          <div className="card-body">
            <h5 className="card-text">{product.title}</h5>
            <p>{product.description}</p>
            <button className="btn mt-3" onClick={() => navigate('/')}>Shop</button>
          </div>
        </div>
      </section>
    </>
  ) : (<p>Loading</p>);
}

export default ProductDetails

import React, { useEffect, useMemo, useState } from 'react'
import Card from '../common/Card';


function Home() {

  const [searchQuery, setsearchquery] = useState("");
  const [loader, setloader] = useState(true);
  const [products, setproducts] = useState([]);

  const filteredProducts = useMemo(() => {
    return products.filter((Element) => Element.title.includes(searchQuery));
  }, [searchQuery, products]);

  useEffect(() => {
    const Data = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products')
        if (!response.ok) throw new Error("Failed to fetch data")
        // console.log(response)
        const data = await response.json()
        // console.log(data);

        setproducts(data.products)
      } catch (err) {
        console.log(err);
      } finally {
        setloader(false)
      }
    };
    Data()
  }, [])
  return (
    <>
      <div className="mb-4">
        <input
          onChange={(e) => setsearchquery(e.target.value)}
          type="text"
          className="form-control form-control-lg search"
          placeholder="Search products"
        />
      </div>
      <div className="row mt-3 px-4 ">
        {loader ? (<h2>loading....</h2>) : (filteredProducts.map((product) => (
          <div key={product.id} className="col-10 col-md-6 col-lg-3 mt-3 m-auto">
            <Card title={product.title} img={product.thumbnail} description={product.description} id={product.id} />
          </div>
        ))
        )}
      </div>

    </>
  )
}

export default Home

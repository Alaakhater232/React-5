import React, { useEffect, useState } from 'react'

function useApiHook(APIURL) {

    const [products, setproducts] = useState([]);
    const [loader, setloader] = useState(true);
    const [error, setError] = useState(true);


    useEffect(() => {
        const Data = async () => {
            try {
                const response = await fetch(APIURL)
                if (!response.ok) throw new Error("Failed to fetch data")
                // console.log(response)
                const data = await response.json()
                // console.log(data);

                setproducts(data.products)
            } catch (error) {
                setError(error);
            } finally {
                setloader(false)
            }
        };
        Data()
    }, [APIURL])
    return (
        products,
        loader,
        error
    )
}

export default useApiHook

import React from 'react'
import { useNavigate } from 'react-router-dom'
// import { useNavigate } from 'react-router-dom'

function Card({img, title, description, id}) {
    let navigate = useNavigate()
    return (
        <>
            <div className="card shadow ">
                <div className="img-card">
                <img src={img} className="card-img-top" alt="..." />
                </div>
                <div className="card-body">
                    <h5 className="card-title">{title}</h5>
                    <p className="card-text">
                        {description}
                    </p>
                    <button onClick={()=> navigate(`/details/${id}`)} className="btn ">Show Product</button>
                </div>
            </div>
        </>
    )
}

export default Card

import React, { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {

    const [success, setSuccess] = useState()
    const [error, setError] = useState('')

    const navigate = useNavigate()
    const firstNameRef = useRef()
    const emailRef = useRef()
    const handelSubmit = (e) => {
        e.preventDefault();
        const firstName = firstNameRef.current.value.trim()
        const email = emailRef.current.value.trim()
        // console.log(firstName);
        // console.log(email);
        // console.log(firstName.current);
        // console.log(email.current);
        // console.log(firstName.current.value);
        // console.log(email.current.value);

        if (!firstName || !email) {
            setError('required')
            // console.log(error);

            return;
        }
        console.log(firstName, email);
        setError('')

        let savedData = JSON.parse(localStorage.getItem("userData")) || []
        if(!Array.isArray(savedData)){
            savedData = []
        }
        const newUserData = {
            firstName,
            email
        }
        savedData.push(newUserData)
        localStorage.setItem('userData', JSON.stringify(savedData))
        firstNameRef.current.value = '';
        emailRef.current.value = '';
        setSuccess('Login successful!');
        navigate('/')

    }






    return (
        <>
            <div className="login-container">
                <h1>Log In</h1>
                <form className="container mt-4 w-50" onSubmit={handelSubmit}>

                    <div className="mb-3">
                        <label className="form-label">First Name :</label>
                        <input
                            type='text'
                            ref={firstNameRef}

                            className={`form-control ${error ? 'is-invalid' : ""} `}

                        />

                        {error && <span style={{ color: "red" }}>{error}</span>}

                    </div>


                    <div className="mb-3">
                        <label className="form-label">Email:</label>
                        <input
                            type='email'
                            ref={emailRef}
                            className={`form-control ${error ? 'is-invalid' : ""} `}
                            aria-invalid={error ? "true" : "false"}
                        />
                        {error && <span style={{ color: "red" }}>{error}</span>}


                    </div>

                    <button type="submit" className="btn btn-primary">Log in</button>
                    {success && <p style={{ color: 'green' }}>{success}</p>}
                </form>
            </div>
        </>
    )
}

export default Login

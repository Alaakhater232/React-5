import React, { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function LoginAdvanced() {

    const [success, setSuccess] = useState('');
    const [errors, setErrors] = useState({
        firstNameErr: '',
        emailErr: ''
    })
    const navigate = useNavigate();
    const firstNameRef = useRef()
    const emailRef = useRef()

    const handelSubmit = (e) => {
        e.preventDefault();
        const firstName = firstNameRef.current.value.trim()
        const email = emailRef.current.value.trim()


        const newErrors = {
            firstNameErr: "",
            emailErr: ""
        }
        if (!firstName) newErrors.firstNameErr = 'please enter valid Name'
        if (!email) newErrors.emailErr = 'please enter valid Email'

        if (newErrors.firstNameErr || newErrors.emailErr) {

            setErrors(newErrors)
            console.log(newErrors);

            return
        }

        // console.log(newErrors);
        setErrors({
            firstNameErr: '',
            emailErr: ''
        })
        console.log('alaaaaaaaaa');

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
                <h1>Log In Advanced</h1>
                <form className="container mt-4 w-50" onSubmit={handelSubmit}>

                    <div className="mb-3">
                        <label className="form-label">First Name :</label>
                        <input
                            type='text'
                            ref={firstNameRef}

                            className={`form-control ${errors.firstNameErr ? 'is-invalid' : ""} `}

                        />

                        {errors.firstNameErr && <span style={{ color: "red" }}>{errors.firstNameErr}</span>}

                    </div>


                    <div className="mb-3">
                        <label className="form-label">Email:</label>
                        <input
                            type='email'
                            ref={emailRef}
                            className={`form-control ${errors.emailErr ? 'is-invalid' : ""} `}
                            aria-invalid={errors.emailErr ? "true" : "false"}
                        />
                        {errors.emailErr && <span style={{ color: "red" }}>{errors.emailErr}</span>}


                    </div>

                    <button type="submit" className="btn btn-primary">Log in</button>
                    {success && <p style={{ color: 'green' }}>{success}</p>}

                </form>
            </div>
        </>
    )
}

export default LoginAdvanced

import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'

function Nav() {

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('userData')
        navigate('/login')
    }
    return (
        <>
            <nav className="navbar bg-body-tertiary">
                <div className="container">
                    <NavLink className={"navbar-brand mb-0 h1"} style={({isAcive}) => ({color: isAcive ? 'red' : 'black'})} to={'/'} >Home</NavLink>
                    <NavLink className={"navbar-brand mb-0 h1"} style={({isAcive}) => ({color: isAcive ? 'red' : 'black'})} to={'/login'} >Log In</NavLink>
                    <NavLink className={"navbar-brand mb-0 h1"} style={({isAcive}) => ({color: isAcive ? 'red' : 'black'})} to={'/loginadvanced'} >Log In advanced</NavLink>
                    <button onClick={handleLogout} className="btn ">Logout</button>

                    
                </div>
            </nav>
        </>
    )
}

export default Nav

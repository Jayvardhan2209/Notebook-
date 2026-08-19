import React, { useEffect } from 'react'
import { Link } from "react-router-dom";
import { useLocation } from 'react-router-dom'
import "./navbar.css";

const Navbar = () => {
    let location = useLocation();
    useEffect(() => {
    }, [location]);
    const handlelogout=()=>
    {
        localStorage.removeItem('token')
    }
    return (
        <nav className="navbar navbar-expand-lg bg-dark">
            <div className="container-fluid">

                <Link className="navbar-brand text-white fs-2" to="/Home">
                    Notebook
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="navbar-collapse collapse" id="navbarNav">

                    <ul className="d-flex navbar-nav text-white fs-5 justify-content-center w-100">

                        <li className="nav-item">
                            <Link
                                className={`nav-link ${location.pathname === "/Home" ? "active" : ""}`}
                                to="/Home"
                            >
                                Home
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link
                                className={`nav-link ${location.pathname === "/" ? "active" : ""} `}
                                to="/"
                            >
                                About
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link
                                className={`nav-link ${location.pathname === "/Contact" ? "active" : ""}`}
                                to="/Contact"
                            >
                                Contact
                            </Link>
                        </li>

                    </ul>
                    {!localStorage.getItem('token') ? <form className="d-flex ms-auto " role="search">
                        <Link className={`btn btn-outline-light mx-2 ${location.pathname === "/login" ? "active" : ""}`} to="/login" type="submit">
                            Login
                        </Link>

                        <Link className={`btn btn-outline-light mx-2 ${location.pathname === "/signup" ? "active" : ""}`} to="/signup " type="submit">
                            Signup
                        </Link>
                    </form> : <div className="d-flex ms-auto">
                        <button className={`btnl btn-outline-light me-3 ${location.pathname === "/logout" ? "active" : ""}`} to="/logout" onClick={handlelogout}>
                            Logout
                        </button>
                    </div>}




                </div>
            </div>
        </nav>
    )
}

export default Navbar;

import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-white ">
      <div className="container py-3">

        <div className="d-flex flex-column align-items-center">

          <Link
            to="/"
            className="text-white text-decoration-none fs-3 fw-semibold"
          >
            Notebook
          </Link>

          <ul className="list-unstyled d-flex flex-wrap justify-content-center mb-2 mt-2">
            <li>
              <Link
                to="/"
                className="text-white text-decoration-none me-4 hover-bold"
              >
                About
              </Link>
            </li>

            <li>
              <Link
                to="/privacy"
                className="text-white text-decoration-none me-4 hover-bold"
              >
                Privacy Policy
              </Link>
            </li>

            <li>
              <Link
                to="/licensing"
                className="text-white text-decoration-none me-4 hover-bold"
              >
                Licensing
              </Link>
            </li>

            <li>
              <Link
                to="/Contact"
                className="text-white text-decoration-none"
              >
                Contact
              </Link>
            </li>
          </ul>

          <hr className="w-100 my-2 border-secondary" />

          <span className="text-white text-center small">
            © 2023{" "}
            <Link to="/" className="text-white text-decoration-none">
              Notebook™
            </Link>
            . All Rights Reserved.
          </span>

        </div>
      </div>
    </footer>
  );
};

export default Footer;

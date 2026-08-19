import React, { useContext, useState } from "react";
import userContext from "../context/auth/userContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const Signup = () => {
  const context = useContext(userContext)
  const navigate = useNavigate();
  const [credential, setcredential] = useState({
    name: "",
    email: "",
    password: ""
  }
  )
  const handlesignup = async (e) => {
    e.preventDefault();
    const result = await context.signup(
      credential.name,
      credential.email,
      credential.password
    );
    toast.success("Account creted successful!");
    navigate('/login')
    console.log(result)
  }
  return (
    <div>
      <section className="vh-100" style={{ backgroundColor: "#eee" }}>
        <div className="container h-100">
          <div className="row d-flex justify-content-center align-items-center h-100">
            <div className="col-lg-12 col-xl-11">

              <div
                className="card text-black"
                style={{ borderRadius: "25px" }}
              >
                <div className="card-body p-md-5">
                  <div className="row justify-content-center">

                    <div className="col-md-10 col-lg-6 col-xl-5 order-2 order-lg-1">

                      <p className="text-center h1 fw-bold mb-5 mx-1 mx-md-4 mt-4">
                        Sign up
                      </p>

                      <form className="mx-1 mx-md-4">

                        {/* Name */}
                        <div className="d-flex flex-row align-items-center mb-4">
                          <i className="fas fa-user fa-lg me-3 fa-fw"></i>

                          <div className="form-outline flex-fill mb-0">
                            <input
                              type="text"
                              id="name"
                              className="form-control"
                              placeholder="Enter your name"
                              onChange={(e) => {
                                setcredential(
                                  {
                                    ...credential,
                                    name: e.target.value
                                  }
                                )
                              }
                              }
                            />
                            <label
                              className="form-label"
                              htmlFor="name"
                            >
                              Your Name
                            </label>
                          </div>
                        </div>

                        {/* Email */}
                        <div className="d-flex flex-row align-items-center mb-4">
                          <i className="fas fa-envelope fa-lg me-3 fa-fw"></i>

                          <div className="form-outline flex-fill mb-0">
                            <input
                              type="email"
                              id="email"
                              className="form-control"
                              placeholder="Enter your email"
                              onChange={(e) => {
                                setcredential(
                                  {
                                    ...credential,
                                    email: e.target.value
                                  }
                                )
                              }
                              }
                            />
                            <label
                              className="form-label"
                              htmlFor="email"
                            >
                              Your Email
                            </label>
                          </div>
                        </div>

                        {/* Password */}
                        <div className="d-flex flex-row align-items-center mb-4">
                          <i className="fas fa-lock fa-lg me-3 fa-fw"></i>

                          <div className="form-outline flex-fill mb-0">
                            <input
                              type="password"
                              id="password"
                              className="form-control"
                              onChange={(e) => {
                                setcredential(
                                  {
                                    ...credential,
                                    password: e.target.value
                                  }
                                )
                              }
                              }
                            />
                            <label
                              className="form-label"
                              htmlFor="password"
                            >
                              Password
                            </label>
                          </div>
                        </div>

                        {/* Repeat Password */}
                        {/* <div className="d-flex flex-row align-items-center mb-4">
                          <i className="fas fa-key fa-lg me-3 fa-fw"></i>

                          <div className="form-outline flex-fill mb-0">
                            <input
                              type="password"
                              id="form3Example4cd"
                              className="form-control"
                            />
                            <label
                              className="form-label"
                              htmlFor="form3Example4cd"
                            >
                              Repeat your password
                            </label>
                          </div>
                        </div> */}

                        {/* Terms */}
                        <div className="form-check d-flex justify-content-center mb-5">
                          <input
                            className="form-check-input me-2"
                            type="checkbox"
                            value=""
                            id="form2Example3c"
                          />

                          <label
                            className="form-check-label"
                            htmlFor="form2Example3c"
                          >
                            I agree all statements in{" "}
                            <a href="https://www.termsandcondiitionssample.com/" target="_parent">Terms of service</a>
                          </label>
                        </div>
                        <div className="register-text fs-6">
                          Already have an account😁 <a href="/login">Login</a>
                        </div>

                        {/* Register */}
                        <div className="d-flex justify-content-center mx-4 mb-3 mb-lg-4">
                          <button
                            type="button"
                            className="btn btn-primary btn-lg"
                            onClick={handlesignup}
                          >
                            Register
                          </button>
                        </div>

                      </form>
                    </div>

                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Signup;
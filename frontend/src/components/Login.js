import React, { useContext, useState } from "react";
import "./Login.css";
import userContext from "../context/auth/userContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Login = () => {
  let navigate = useNavigate();
  const context = useContext(userContext);
  const [credential, setcredential] = useState({
    email: "",
    password: ""
  })
  const handlelogin = async (e) => {
    e.preventDefault()
    const result = await context.login(
      credential.email,
      credential.password
    );
    console.log(result);
    // console.log(typeof result);
    if(result.success)
    {
      toast.success("Login successful!");
      localStorage.setItem("token",result.jwtdata);
      navigate("/Home")
      //redirect
    }
    else{
      toast.error("Invalid email or password");
    }

  };


  return (
    <div className="login-page">
      <div className="login-card">
        <h2 >🙏 Welcome Back 🙏</h2>
        <p className="login-subtitle">Login to your account</p>

        <form onSubmit={handlelogin}>
          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input
              type="email"
              id="email"
              className="form-control"
              value={credential.email}
              placeholder="Enter your email"
              onChange={(e) => {
                setcredential({
                  ...credential,
                  email: e.target.value
                })
              }}
            />
          </div>

          {/* Password */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              className="form-control"
              placeholder="Enter your password"
              value={credential.password}
              onChange={(e) => {
                setcredential({
                  ...credential,
                  password: e.target.value
                })
              }}
            />
          </div>

          {/* Remember + Forgot */}
          <div className="login-options">
            <div>
              <input type="checkbox" id="remember" />
              <label htmlFor="remember"> Remember me</label>
            </div>

            <a href="#!">Forgot password?</a>
          </div>

          {/* Login button */}
          <button type="submit" className="login-btn">
            Sign In
          </button>

          {/* Register */}
          <div className="register-text">
            Don't have an account? <a href="/Signup">Register</a>
          </div>

          <div className="divider">
            <span>OR</span>
          </div>

          {/* Social buttons */}
          <div className="social-buttons">
            <button type="button">Google</button>
            <button type="button">GitHub</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
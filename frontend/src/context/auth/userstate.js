import React, { useState } from "react";
import userContext from "./userContext";

const UserState = (props) => {
  const host = "http://localhost:5000";

  // Login
  const login = async (email, password) => {
    const response = await fetch(`${host}/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const json = await response.json();

    if (json["auth-token"]) {
      localStorage.setItem("token", json["auth-token"]);
    }

    return json;
  };

  // Signup
  const signup = async (name, email, password) => {
    const response = await fetch(`${host}/api/auth/createuser`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });

    const json = await response.json();

    if (json["auth-token"]) {
      localStorage.setItem("token", json["auth-token"]);
    }

    return json;
  };

  return (
    <userContext.Provider
      value={{
        login,
        signup,
      }}
    >
      {props.children}
    </userContext.Provider>
  );
};

export default UserState;
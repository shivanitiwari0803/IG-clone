import React, { useState } from "react";
import "../styles/form.scss";
import { Link } from "react-router-dom";
import axios from "axios";

const LoginForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function SubmitHandler(e) {
    e.preventDefault();

    axios
      .post(
        "http://localhost:3000/api/auth/login",
        {
          username,
          password,
        },
        {
          withCredentials: true,
        },
      )
      .then((res) => {
        console.log(res.data);
      });
  }
  return (
    <main>
      <div className="form-container">
        <form
          onSubmit={(e) => {
            SubmitHandler(e);
          }}
        >
          <h3>Login</h3>
          <input
            onInput={(e) => {
              setUsername(e.target.value);
            }}
            value={username}
            type="text"
            name="name"
            placeholder="Enter username"
          />
          <input
            onInput={(e) => {
              setUsername(e.target.value);
            }}
            value={password}
            type="password"
            name="password"
            placeholder="Enter password"
          />
          <button>Login</button>
        </form>
        <p>
          Don't have an account?{" "}
          <Link className="toggleAuthForm" to="/register">
            Register
          </Link>
        </p>
      </div>
    </main>
  );
};

export default LoginForm;

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function LoginSignup({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setFormData({ username: "", email: "", password: "" });
    setMessage("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const endpoint = isLogin
      ? "http://localhost:4000/login"
      : "http://localhost:4000/signup";

    const payload = isLogin
      ? { email: formData.email, password: formData.password }
      : { username: formData.username, email: formData.email, password: formData.password };

    try {
      const response = await axios.post(endpoint, payload, {
        headers: { "Content-Type": "application/json" },
      });

      if (response.data.success && response.data.token) {
        localStorage.setItem("token", response.data.token);
        if (onLogin) onLogin({ email: formData.email });

        if (isLogin) {
          alert("Login successful!");
          navigate("/");
        } else {
          alert("Signup successful! Please login.");
          setIsLogin(true);
          setFormData({ username: "", email: "", password: "" });
        }
        setMessage(""); // Clear error if success
      } else {
        const err = response.data.errors || "Unexpected server response.";
        alert("Error: " + err);
        setMessage(err);
      }
    } catch (error) {
      const errMsg =
        error.response?.data?.errors ||
        error.response?.data?.message ||
        error.message ||
        "Something went wrong. Please try again.";
      alert("Error: " + errMsg);
      setMessage(errMsg);
    }
  };

  return (
    <div className="login_signup">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="login_signup_form">
              <form onSubmit={handleSubmit}>
                <h2>{isLogin ? "Login" : "Sign Up"}</h2>

                {!isLogin && (
                  <input
                    type="text"
                    placeholder="Your Name"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                  />
                )}

                <input
                  type="email"
                  placeholder="Email Address"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <input
                  type="password"
                  placeholder="Password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button type="submit">{isLogin ? "Login" : "Continue"}</button>

                {message && <p style={{ color: "red" }}>{message}</p>}

                <p>
                  {isLogin ? (
                    <>
                      Don’t have an account?{" "}
                      <span
                        onClick={toggleForm}
                        style={{ color: "blue", cursor: "pointer" }}
                      >
                        Sign Up here
                      </span>
                    </>
                  ) : (
                    <>
                      Already have an account?{" "}
                      <span
                        onClick={toggleForm}
                        style={{ color: "blue", cursor: "pointer" }}
                      >
                        Login here
                      </span>
                    </>
                  )}
                </p>

                {!isLogin && (
                  <div className="check_box_div">
                    <input type="checkbox" name="checkbox" id="checkbox" required />
                    <p>
                      By Continuing, I agree to the terms of use & privacy policy
                    </p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginSignup;

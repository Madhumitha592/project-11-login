import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  

  // Frontend validation
  const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password =
        "Password must contain at least 6 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Form submission
  const handleLogin = async (e) => {
    e.preventDefault();

    if (loading) return;

    setMessage("");
    setMessageType("");

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    const API_URL = process.env.REACT_APP_API_URL;

    console.log("API URL:", API_URL);

    try {
  const response = await axios.post(
  `${API_URL}/api/login`,
  {
    email: email.trim(),
    password
  }
);
   if (response.data.success) {
        setMessage(response.data.message);
        setMessageType("success");

        sessionStorage.setItem(
          "novaUser",
          JSON.stringify(response.data.user)
        );

        setTimeout(() => {
          navigate("/dashboard", { replace: true });
        }, 1000);
      } else {
        setMessage(response.data.message);
        setMessageType("error");
        setLoading(false);
      }
    } catch (error) {
  console.error("Login Error:", error);
  console.error("Error Message:", error.message);
  console.error("Error Response:", error.response);

  setMessage(
    error.response?.data?.message ||
    error.message ||
    "Unable to connect to server."
  );

  setMessageType("error");
  setLoading(false);
}
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <section className="form-panel">
          <div className="mobile-brand">
            Smartify
          </div>
           <h2>Welcome back</h2>
          <p className="subtitle">
            Login to your Smartify account.
          </p>

          <form onSubmit={handleLogin} noValidate>

            <div className="form-group">
              <label htmlFor="email">Email address</label>

              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                autoComplete="email"
                disabled={loading}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((prev) => ({
                    ...prev,
                    email: ""
                  }));
                  setMessage("");
                }}
                className={errors.email ? "invalid" : ""}
              />

              {errors.email && (
                <small className="field-error">
                  {errors.email}
                </small>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>

              <div className="password-wrapper">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  autoComplete="current-password"
                  disabled={loading}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors((prev) => ({
                      ...prev,
                      password: ""
                    }));
                    setMessage("");
                  }}
                  className={errors.password ? "invalid" : ""}
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {errors.password && (
                <small className="field-error">
                  {errors.password}
                </small>
              )}
            </div>

            {message && (
              <div
                className={`alert ${messageType}`}
                role="status"
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              className="login-btn"
              disabled={loading}
            >
              {loading ? "logging in..." : "Log in →"}
            </button>
            <p className="choice">or</p>
            <div className="choice1">
              <button className="btn1" >Continue with phone</button><br/>
                <button className="btn1">Continue with Google</button><br/>
                  <button className="btn1">Continue with facebook</button><br/>
                    <button className="btn1">Continue with Instagram</button>
            </div>
            <div className="choice2">
              <p className="btn2">Don't have an account?</p>
              <p className="btn3">Create a  new account? <button className="btn4">  Sign in → </button> </p>
            </div>

          </form>

          
        </section>

      </div>
    </div>
  );
}

export default Login;
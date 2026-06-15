import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRegistration } from "../context/RegistrationContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useRegistration();

  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      if (!credentials.email || !credentials.password) {
        setError("Please fill in all fields");
        return;
      }

      // Temporary Login Credentials
      if (
        credentials.email === "sk316@gmail.com" &&
        credentials.password === "kavya06"
      ) {
        login({
          firstName: "Kavya",
          lastName: "Shree",
          email: "sk316@gmail.com",
          role: "Admin",
          token: "test-token",
        });

        navigate("/dashboard");
      } else {
        setError("Invalid Credentials");
      }
    } catch (err) {
      setError("Login Failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>RegFlow</h1>
          <p>Multi-Step Registration System</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              placeholder="sk316@gmail.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="btn-primary"
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="login-footer">
          <p>Demo Credentials:</p>
          <p className="demo-creds">
            Email: sk316@gmail.com
            <br />
            Password: kavya06
          </p>
        </div>
      </div>
    </div>
  );
}
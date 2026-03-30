import { useState } from "react";
import API from "./api";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: ""
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const validate = () => {
    let err = {};

    if (!form.username.trim()) err.username = "Username is required";
    if (!form.password) err.password = "Password is required";
    if (form.password.length < 4)
      err.password = "Min 4 characters required";
    if (form.password !== form.confirmPassword)
      err.confirmPassword = "Passwords do not match";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSignup = async () => {
    if (!validate()) return;

    try {
      await API.post("/auth/signup", {
        username: form.username,
        password: form.password
      });
      navigate("/login");
    } catch (err) {
      setErrors({ api: "Signup failed" });
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Create Account</h2>

        {/* Username */}
        <div className="input-group">
          <input
            type="text"
            required
            value={form.username}
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
          />
          <label>Username</label>
        </div>
        {errors.username && <p className="error">{errors.username}</p>}

        {/* Password */}
        <div className="input-group password-box">
          <input
            type={showPassword ? "text" : "password"}
            required
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
          <label>Password</label>

          <span
            className="eye-icon"
            onClick={() => setShowPassword(!showPassword)}
          >
            
          </span>
        </div>
        {errors.password && <p className="error">{errors.password}</p>}

        {/* Confirm */}
        <div className="input-group password-box">
          <input
            type={showConfirmPassword ? "text" : "password"}
            required
            value={form.confirmPassword}
            onChange={(e) =>
              setForm({ ...form, confirmPassword: e.target.value })
            }
          />
          <label>Confirm Password</label>

          <span
            className="eye-icon"
            onClick={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
          >
            
          </span>
        </div>
        {errors.confirmPassword && (
          <p className="error">{errors.confirmPassword}</p>
        )}

        {errors.api && <p className="error">{errors.api}</p>}

        <button className="login-btn" onClick={handleSignup}>
          Signup
        </button>

        <p>Already have an account?</p>

        <Link to="/login">
          <button className="signup-btn">Login</button>
        </Link>
      </div>
    </div>
  );
}

export default Signup;
import { useState } from "react";
import { useAuth } from "./useAuth";
import API from "./api";
import { Link } from "react-router-dom";
import "./Auth.css";

function Login() {
  const { login } = useAuth();

  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // ✅ Validation
  const validate = () => {
    let err = {};

    if (!form.username.trim()) {
      err.username = "Username is required";
    }

    if (!form.password.trim()) {
      err.password = "Password is required";
    } else if (form.password.length < 4) {
      err.password = "Minimum 4 characters required";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };
const handleLogin = async () => {
  if (!validate()) return;

  try {
    const res = await API.post("/auth/login", form);

    // ✅ Pass username to context
    login({
      username: res?.data?.username || form.username
    });

  } catch {
    setErrors({ api: "Invalid credentials" });
  }
};

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>

        {/* Username */}
        <div className="input-group">
          <input
            type="text"
            required
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
          />
          <label>Username</label>
        </div>
        {errors.username && <p className="error">{errors.username}</p>}

        {/* Password */}
        <div className="input-group password-box" style={{ position: "relative" }}>
          <input
            type={showPassword ? "text" : "password"}
            required
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
          <label>Password</label>

          {/* 👁 Toggle */}
          <span
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: "10px",
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer"
            }}
          >
            {showPassword ? "🙈" : "👁"}
          </span>
        </div>
        {errors.password && <p className="error">{errors.password}</p>}

        {/* API Error */}
        {errors.api && <p className="error">{errors.api}</p>}

        <button className="login-btn" onClick={handleLogin}>
          Login
        </button>

        <p>New user?</p>

        <Link to="/signup">
          <button className="signup-btn">Create Account</button>
        </Link>
      </div>
    </div>
  );
}

export default Login;
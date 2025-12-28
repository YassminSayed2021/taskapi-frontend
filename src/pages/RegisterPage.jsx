import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!formData.email.includes("@")) newErrors.email = "Invalid email";
    if (!formData.password) newErrors.password = "Password is required";
    if (formData.password !== formData.password_confirmation)
      newErrors.password_confirmation = "Passwords do not match";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setLoading(true);
    try {
      await register(
        formData.name,
        formData.email,
        formData.password,
        formData.password_confirmation
      );
      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
  setErrors({ api: err.response?.data?.message || "Invalid credentials" });
  toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 10 }}>
          <label>Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) =>
              setFormData((f) => ({ ...f, name: e.target.value }))
            }
            style={{ width: "100%", padding: 8 }}
          />
          {errors.name && (
            <p style={{ color: "red", margin: 0 }}>{errors.name}</p>
          )}
        </div>
        <div style={{ marginBottom: 10 }}>
          <label>Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData((f) => ({ ...f, email: e.target.value }))
            }
            style={{ width: "100%", padding: 8 }}
          />
          {errors.email && (
            <p style={{ color: "red", margin: 0 }}>{errors.email}</p>
          )}
        </div>
        <div style={{ marginBottom: 10 }}>
          <label>Password</label>
          <input
            type="password"
            value={formData.password}
            onChange={(e) =>
              setFormData((f) => ({ ...f, password: e.target.value }))
            }
            style={{ width: "100%", padding: 8 }}
          />
          {errors.password && (
            <p style={{ color: "red", margin: 0 }}>{errors.password}</p>
          )}
        </div>
        <div style={{ marginBottom: 10 }}>
          <label>Confirm Password</label>
          <input
            type="password"
            value={formData.password_confirmation}
            onChange={(e) =>
              setFormData((f) => ({ ...f, password_confirmation: e.target.value }))
            }
            style={{ width: "100%", padding: 8 }}
          />
          {errors.password_confirmation && (
            <p style={{ color: "red", margin: 0 }}>{errors.password_confirmation}</p>
          )}
        </div>
        <button type="submit" disabled={loading} style={{ padding: "10px 20px" }}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
      <p>
        Already have an account? <Link to="/login">Login here</Link>
      </p>
    </div>
  );
};

export default RegisterPage;

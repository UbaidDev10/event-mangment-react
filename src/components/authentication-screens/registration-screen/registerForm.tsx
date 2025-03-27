import React, { useState, ChangeEvent, FormEvent } from "react";
import { postRequest } from "../../../services/apiService";
import "./registerForm.css";
import { handleApiError } from "../../../error-handling/errorHandler";

interface RegisterProps {
  onLoginClick: () => void;
}

interface FormData {
  username: string;
  email: string;
  password: string;
  role: string;
}

const RegisterForm: React.FC<RegisterProps> = ({ onLoginClick }) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isRegistered, setIsRegistered] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormData>({
    username: "",
    email: "",
    password: "",
    role: "user",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await postRequest("register", formData);
      if (response.status === true) {
        setLoading(false);
        alert(response.message);
        setIsRegistered(true);
        setTimeout(() => {
          onLoginClick();
        }, 1000);
      } else if (response.status === false) {
        setLoading(false);
        alert(response.message);
      }
    } catch (error: any) {
      setLoading(false);
      setError(error);
      handleApiError("register", error);
    }
  };

  if (loading)
    return (
      <div className="slider-loading-container">
        <div className="loading-spinner"></div>
      </div>
    );

  if (error) return <div className="error-message">Error: {error}</div>;

  return (
    <div className={`register-container ${isRegistered ? "flip" : ""}`}>
      <h3 className="form-title">Register</h3>
      <form onSubmit={handleSubmit}>
        <h3 className="register-input-heading">Username</h3>
        <input
          className="register-field"
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
        />
        <h3 className="register-input-heading">Email</h3>
        <input
          className="register-field"
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <h3 className="register-input-heading">Password</h3>
        <input
          className="register-field"
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <h3 className="register-input-heading">Role</h3>
        <div className="role-container">
          <div className="role-label">
            <input
              type="radio"
              name="role"
              value="user"
              checked={formData.role === "user"}
              onChange={handleChange}
            />
            <label className="role-heading">User</label>
          </div>
          <div className="role-label">
            <input
              type="radio"
              name="role"
              value="vendor"
              checked={formData.role === "vendor"}
              onChange={handleChange}
            />
            <label className="role-heading">Vendor</label>
          </div>
        </div>
        <div className="register-footer-container">
          <div className="button-container">
            <button
              className="login-button"
              type="button"
              onClick={onLoginClick}
            >
              Login
            </button>
            <button className="register-button" type="submit">
              Sign Up
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default RegisterForm;

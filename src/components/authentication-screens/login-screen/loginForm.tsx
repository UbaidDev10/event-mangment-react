import React, { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { postRequest } from "../../../services/apiService";
import { useNavigate } from "react-router-dom";
import "./loginForm.css";
import { handleApiError } from "../../../error-handling/errorHandler";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Alert from "../../shared-components/alerts/alert";

interface LoginProps {
  onRegisterClick: () => void;
}

interface FormData {
  email: string;
  password: string;
  role: string;
}

const LoginForm: React.FC<LoginProps> = ({ onRegisterClick }) => {
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
    role: "user",
  });

  const closeLoginModal = () => setShowLoginModal(false);

  const confirmLogin = () => {
    setShowLoginModal(false);
    navigate("/");
  };

  const navigate = useNavigate();

  useEffect(() => {
    const savedCredentials = localStorage.getItem("userCredentials");
    if (savedCredentials) {
      const credentials: FormData = JSON.parse(savedCredentials);
      setFormData(credentials);
      setRememberMe(true);
    }
  }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleRememberMe = () => {
    setRememberMe(!rememberMe);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await postRequest("login", formData);

      if (response.status === true) {
        setShowLoginModal(true);
        localStorage.setItem("authToken", response.token);
        localStorage.setItem("userData", JSON.stringify(response.data));
        if (rememberMe) {
          localStorage.setItem("userCredentials", JSON.stringify(formData));
        } else {
          localStorage.removeItem("userCredentials");
        }

        window.dispatchEvent(new Event("storage"));
      } else if (response.status === false) {
        alert(response.message);
      }
    } catch (error: any) {
      handleApiError("login", error);
    }
  };

  return (
    <div className="login-container">
      <h3 className="form-title">Login</h3>

      <form onSubmit={handleSubmit}>
        <h3 className="login-input-heading">Email</h3>
        <input
          className="input-field"
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <h3 className="login-input-heading">Password</h3>
        <div>
          <input
            className="input-field"
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button
            type="button"
            className="password-toggle"
            onClick={togglePasswordVisibility}
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        <h3 className="login-input-heading">Role</h3>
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
        <div className="footer-container">
          <div className="button-container">
            <button
              className="register-button"
              type="button"
              onClick={onRegisterClick}
            >
              Register
            </button>
            <button className="login-button" type="submit">
              Login
            </button>
          </div>
          <div className="bottom-container">
            <div className="reset-password-div">
              <input
                checked={rememberMe}
                className="form-check-input"
                type="checkbox"
                value="false"
                onChange={handleRememberMe}
              />
              <p>Remember Me</p>
            </div>
            <div
              onClick={() => navigate("/forgotPassword")}
              className="forget-password-div"
            >
              <p>Forgot Password?</p>
            </div>
          </div>
        </div>
      </form>
      <Alert
        title="Login Successful"
        message="Welcome to the Application"
        isOpen={showLoginModal}
        onCancelButtonClick={closeLoginModal}
        onSubmitButtonClick={confirmLogin}
        submitText="Logout"
        cancelText="Cancel"
      />
    </div>
  );
};

export default LoginForm;

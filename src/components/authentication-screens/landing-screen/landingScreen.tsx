import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LoginForm from "../login-screen/loginForm";
import RegisterForm from "../registration-screen/registerForm";
import Slider from "../slider-screens/mainSlider/slider";
import "./landingScreen.css";

const LandingScreen: React.FC = () => {
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      setIsFlipped(false);
      navigate("/");
    }
  }, [navigate]);

  return (
    <>
      <Slider />
      <div className="main-container">
        <div className={`flip-container ${isFlipped ? "flipped" : ""}`}>
          <div className="flipper">
            <div className="front">
              <LoginForm onRegisterClick={() => setIsFlipped(true)} />
            </div>
            <div className="back">
              <RegisterForm onLoginClick={() => setIsFlipped(false)} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LandingScreen;

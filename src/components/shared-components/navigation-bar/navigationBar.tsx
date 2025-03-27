import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import React, { useState } from "react";
import userProfile from "../../../assets/homepageImages/avatar.png";
import Alert from "../alerts/alert";
import "./navigationBar.css";

interface NavigationBarProps {
  handleLogout: () => void;
}

const NavigationBar: React.FC<NavigationBarProps> = ({ handleLogout }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [showLogoutModal, setShowLogoutModal] = useState<boolean>(false);
  const navigate = useNavigate();

  const openLogoutModal = () => setShowLogoutModal(true);
  const closeLogoutModal = () => setShowLogoutModal(false);

  const confirmLogout = () => {
    handleLogout();
    closeLogoutModal();
    navigate("/");
  };

  return (
    <motion.nav
      className="navbar"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div>
        <Link className="navbar-logo" to="/">
          Events
        </Link>
      </div>
      <div className="navbar-btn-div">
        <div className="navbar-tabs">
          <motion.div whileHover={{ scale: 1.1 }}>
            <Link to="/">Home</Link>
          </motion.div>
        </div>
        <div className="navbar-tabs">
          <motion.div whileHover={{ scale: 1.1 }}>
            <Link to="/addServices">Add Service</Link>
          </motion.div>
        </div>
        <div className="navbar-tabs">
          <motion.div whileHover={{ scale: 1.1 }}>
            <Link to="/editProfile">Edit</Link>
          </motion.div>
        </div>
        <div className="navbar-tabs">
          <motion.div whileHover={{ scale: 1.1 }}>
            <Link to="/vendorProfile">Profile</Link>
          </motion.div>
        </div>
        <div className="avatar-container">
          <img
            src={userProfile}
            alt="Avatar"
            className="avatar"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          />
          {isDropdownOpen && (
            <div className="dropdown-menu">
              <Link to="/vendorProfile">Profile</Link>
              <Link to="/getServices">Services</Link>
              <label onClick={openLogoutModal}>Logout</label>
            </div>
          )}
        </div>
      </div>
      <Alert
        title="Confirm Logout"
        message="Are you sure you want to logout?"
        isOpen={showLogoutModal}
        onCancelButtonClick={closeLogoutModal}
        onSubmitButtonClick={confirmLogout}
        submitText="Logout"
        cancelText="Cancel"
      />
    </motion.nav>
  );
};

export default NavigationBar;

import React, { useEffect, useState } from "react";
import "./vendorProfile.css";
import userImage from "../../../assets/homepageImages/avatar.png";
import { CircularProgress } from "@mui/material";

interface UserData {
  username: string;
  email: string;
  first_name?: string;
  last_name?: string;
  gender?: string;
  phone_no?: string;
  date_of_birth?: string;
  role?: string;
}

const VendorProfile: React.FC = () => {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const res = localStorage.getItem("userData");
    if (res) {
      setLoading(false);
      const parsedUserData: UserData = JSON.parse(res);
      setUserData(parsedUserData);
    } else {
      setLoading(false);
      setError(error);
    }
  }, []);

  if (loading)
    return (
      <div className="slider-loading-container">
        <CircularProgress style={{ color: "#024749" }} />
      </div>
    );

  if (error) return <div className="error-message">Error: {error}</div>;

  return (
    <div className="user-profile-container">
      <div className="user-profile-header">
        <img
          src={userImage}
          alt="User Avatar"
          className="user-profile-avatar"
        />
        <h2 className="user-profile-title">{userData?.username}</h2>
      </div>

      <div className="user-profile-details-grid">
        <div className="user-profile-column">
          <div className="detail-group">
            <strong className="heading">Email</strong>
            <div className="detail-item">{userData?.email}</div>
          </div>
          <div className="detail-group">
            <strong className="heading">First Name</strong>
            <div className="detail-item">{userData?.first_name || "N/A"}</div>
          </div>
          <div className="detail-group">
            <strong className="heading">Last Name</strong>
            <div className="detail-item">{userData?.last_name || "N/A"}</div>
          </div>
        </div>

        <div className="user-profile-column">
          <div className="detail-group">
            <strong className="heading">Gender</strong>
            <div className="detail-item">{userData?.gender || "N/A"}</div>
          </div>
          <div className="detail-group">
            <strong className="heading">Phone Number</strong>
            <div className="detail-item">{userData?.phone_no || "N/A"}</div>
          </div>
          <div className="detail-group">
            <strong className="heading">Date of Birth</strong>
            <div className="detail-item">
              {userData?.date_of_birth || "N/A"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorProfile;

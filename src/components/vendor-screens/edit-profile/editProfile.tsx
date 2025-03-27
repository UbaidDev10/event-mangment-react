import React, { useEffect, useState } from "react";
import { putRequest } from "../../../services/apiService";
import "./editProfile.css";
import { handleApiError } from "../../../error-handling/errorHandler";

interface UserData {
  id: number;
  first_name: string;
  last_name: string;
  date_of_birth: string;
  gender: string;
  phone_no: string;
}

interface FormData {
  first_name: string;
  last_name: string;
  date_of_birth: string;
  gender: string;
  phone_no: string;
}

const EditProfile: React.FC = () => {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [formData, setFormData] = useState<FormData>({
    first_name: "",
    last_name: "",
    date_of_birth: "",
    gender: "",
    phone_no: "",
  });

  useEffect(() => {
    const res = localStorage.getItem("userData");
    if (res) {
      const parsedData: UserData = JSON.parse(res);
      setUserData(parsedData);
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("formData", userData);

    if (!userData) return;
    console.log("formData1", formData);

    try {
      const response = await putRequest(
        `edit-profile/${userData.id}`,
        formData
      );
      if (response.status === true) {
        localStorage.setItem("userData", JSON.stringify(response.user));
        alert("Profile updated successfully!");
      } else {
        alert(response.message);
      }
    } catch (error) {
      handleApiError("editProfile", error);
    }
  };

  if (!userData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="profile-container">
      <h2 className="profile-title">Edit Profile</h2>
      <form className="profile-form" onSubmit={handleSubmit}>
        <strong className="profile-heading">First Name</strong>
        <input
          className="profile-input"
          type="text"
          name="first_name"
          placeholder={userData.first_name || "First Name"}
          value={formData.first_name}
          onChange={handleChange}
          required
        />
        <strong className="profile-heading">Last Name</strong>

        <input
          className="profile-input"
          type="text"
          name="last_name"
          placeholder={userData.last_name || "Last Name"}
          value={formData.last_name}
          onChange={handleChange}
          required
        />
        <strong className="profile-heading">Date of Birth</strong>

        <input
          className="profile-input"
          type="date"
          name="date_of_birth"
          placeholder={userData.date_of_birth}
          value={formData.date_of_birth}
          onChange={handleChange}
          required
        />
        <strong className="profile-heading">Gender</strong>

        <select
          className="profile-input"
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          required
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        <strong className="profile-heading">Phone Number</strong>

        <input
          className="profile-input"
          type="text"
          name="phone_no"
          placeholder={userData.phone_no || "Phone Number"}
          value={formData.phone_no}
          onChange={handleChange}
          required
        />
        <div className="profile-button-div">
          <button className="profile-button" type="submit">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProfile;

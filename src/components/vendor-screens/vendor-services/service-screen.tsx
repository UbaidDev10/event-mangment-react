import React, { useEffect, useState } from "react";
import "./service-screen.css";
import { CircularProgress } from "@mui/material";
import { getRequest } from "../../../services/apiService";
import { handleApiError } from "../../../error-handling/errorHandler";

interface Service {
  id: number;
  title: string;
  price: number;
  description: string;
  category: any;
  image: string;
  user_id: number;
}

const VendorServices: React.FC = () => {
  const [user_id, setUserId] = useState<number | null>(null);
  const [serviceData, setServiceData] = useState<Service[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const backendURL = "http://localhost:3000";

  useEffect(() => {
    const res = localStorage.getItem("userData");
    if (res) {
      const parsedData = JSON.parse(res);
      setUserId(parsedData.id);
    }
  }, []);

  useEffect(() => {
    if (user_id) {
      fetchData();
    }
  }, [user_id]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await getRequest(`user-services/${user_id}`);
      console.log(response);
      setServiceData(response.services || []);
    } catch (error: any) {
      setError(error.message || "Failed to fetch services.");
      handleApiError("user-services", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className="slider-loading-container">
        <CircularProgress style={{ color: "#024749" }} />
      </div>
    );

  if (error) return <div className="error-message">Error: {error}</div>;

  if (serviceData.length === 0) {
    return <div className="no-services-message">No services found.</div>;
  }

  return (
    <div className="services-container">
      {serviceData.map((service) => (
        <div key={service.id} className="service-card">
          <img
            src={`${backendURL}${service.image}`}
            alt={service.title}
            className="service-image"
          />
          <div className="service-title">{service.title}</div>
          <div className="service-description">{service.description}</div>

          <div className="service-price-div">
            <strong>Price</strong>
            <label>${service.price}</label>
          </div>
          <div className="service-category-div">
            <strong>Category</strong>{" "}
            <div>
              {JSON.parse(service.category).map((category: any) => (
                <p key={category.id} className="category-items">
                  {category.category_name}
                </p>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VendorServices;

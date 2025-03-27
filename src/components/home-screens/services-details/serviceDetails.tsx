import React from "react";
import "./serviceDetails.css";
import { FaArrowAltCircleLeft } from "react-icons/fa";

interface ServicesDetailProps {
  service: any;
  onBack: () => void;
}

const ServicesDetail: React.FC<ServicesDetailProps> = ({ service, onBack }) => {
  const backendURL = "http://localhost:3000";

  return (
    <div className="service-detail-container">
      <div className="service-detail-content">
        <div className="left-column">
          <FaArrowAltCircleLeft onClick={onBack} className="back-button-icon" />
        </div>
        <div className="middle-column">
          <div className="service-details-image">
            <img src={`${backendURL}${service.image}`} alt={service.title} />
          </div>
          <div className="service-details-title">
            <label>{service.title}</label>
          </div>
          <div className="service-details-bottom-container">
            <div className="service-details-price">
              <strong>Price:</strong>
              <label>${service.price}</label>
            </div>

            <div className="service-details-description">
              <label>{service.description}</label>
            </div>
          </div>
        </div>

        <div className="right-column">
          <div className="service-details-appointment">
            <label>Book an Appointment</label>
            <input type="date" />
          </div>

          <div className="service-details-slots">
            <label>Available Slots</label>
            <ul>
              {service.slots?.map((slot: string, index: number) => (
                <li key={index}>{slot}</li>
              ))}
            </ul>
          </div>

          <div className="service-details-categories">
            <label>Category</label>
            {JSON.parse(service.category).map((category: any) => (
              <p key={category.id} className="category-items">
                {category.category_name}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicesDetail;

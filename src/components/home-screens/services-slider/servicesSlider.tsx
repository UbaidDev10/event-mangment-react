import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { getRequest } from "../../../services/apiService";
import { CircularProgress } from "@mui/material";
import "./servicesSlider.css";
import { handleApiError } from "../../../error-handling/errorHandler";

interface ServicesCarouselProps {
  selectedCategory: string | null;
  onSelectService: (service: any) => void;
}

const ServicesCarousel: React.FC<ServicesCarouselProps> = ({
  selectedCategory,
  onSelectService,
}) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const scale = useTransform(x, [-300, 0, 300], [0.8, 1, 0.8]);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const backendURL = "http://localhost:3000";
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await getRequest("services");
      const result = response.services;
      setData(result);
      setLoading(false);
    } catch (error: any) {
      setLoading(false);
      setError(error);
      handleApiError("services", error);
    }
  };

  const filteredData = selectedCategory
    ? data.filter((service: any) => {
        try {
          const categoryString = service.category;
          const parsedOnce = JSON.parse(categoryString);
          const categories = JSON.parse(parsedOnce);

          return (
            Array.isArray(categories) &&
            categories.some(
              (cat: any) => cat.category_name === selectedCategory
            )
          );
        } catch (err) {
          console.error("Error parsing categories:", err);
          return false;
        }
      })
    : data;

  if (filteredData.length === 0) {
    return (
      <div className="no-data-message">
        <label> No services found for the selected category</label>
      </div>
    );
  }

  if (loading)
    return (
      <div className="slider-loading-container">
        <CircularProgress style={{ color: "#024749" }} />
      </div>
    );

  if (error) return <div className="error-message">Error: {error}</div>;

  return (
    <div className="carousel-container">
      <motion.div
        ref={carouselRef}
        className="carousel-inner"
        drag="x"
        dragConstraints={{
          left: -((data.length - 1) * 220),
          right: (data.length - 1) * 220,
        }}
      >
        {filteredData.map((card: any, i) => (
          <motion.div
            key={card.id}
            className="carousel-card"
            style={{ scale }}
            animate={{
              x: (i - Math.floor(data.length / 2)) * 40,
            }}
            transition={{ type: "spring", stiffness: 200, damping: 50 }}
            onClick={() => onSelectService(card)}
          >
            <img
              src={`${backendURL}${card.image}`}
              alt={card.title}
              onError={(e) =>
                (e.currentTarget.src = "/default-placeholder  .png")
              }
            />
            <div className="card-title-div">
              <label className="card-title">{card.title}</label>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default ServicesCarousel;

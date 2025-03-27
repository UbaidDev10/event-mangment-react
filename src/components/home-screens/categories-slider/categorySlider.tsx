import React, { useState, useEffect, useRef } from "react";
import { getRequest } from "../../../services/apiService";
import { CircularProgress } from "@mui/material";
import "./categorySlider.css";
import { handleApiError } from "../../../error-handling/errorHandler";

interface CategoryCarouselProps {
  setSelectedCategory: (category: string | null) => void;
}

interface Category {
  id: number;
  category_name: string;
}

const CategoryCarousel: React.FC<CategoryCarouselProps> = ({
  setSelectedCategory,
}) => {
  const [data, setData] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelected] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const response = await getRequest("categories");
      setData(response.categories as Category[]); // Explicitly typecast
      setLoading(false);
    } catch (error: any) {
      setLoading(false);
      setError(error);
      handleApiError("categories", error);
    }
  };

  const handleCategoryClick = (index: number) => {
    setSelected(index);
    setSelectedCategory(data[index].category_name);

    console.log("Selected Category:", data[index]);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    isDragging.current = true;
    startX.current = e.pageX - containerRef.current.offsetLeft;
    scrollLeft.current = containerRef.current.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    containerRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  if (loading)
    return (
      <div className="slider-loading-container">
        <CircularProgress style={{ color: "#024749" }} />
      </div>
    );

  if (error) return <div className="error-message">Error: {error}</div>;

  return (
    <div
      className="category-scroll-container"
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseUp}
      onMouseUp={handleMouseUp}
    >
      <div className="category-scroll-inner">
        {data.map((card: any, index) => (
          <div
            key={card.id}
            className={`category-card ${
              selectedCategory === index ? "selected" : ""
            }`}
            onClick={() => handleCategoryClick(index)}
          >
            <div className="category-title-div">
              <label className="category-title">{card.category_name}</label>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryCarousel;

import React, { useState } from "react";
import "./homePage.css";
import ServicesCarousel from "../services-slider/servicesSlider";
import CategoryCarousel from "../categories-slider/categorySlider";
import ServicesDetail from "../services-details/serviceDetails";

const HomeScreen: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<any>(null);

  return (
    <>
      {selectedService ? (
        <ServicesDetail
          service={selectedService}
          onBack={() => setSelectedService(null)}
        />
      ) : (
        <>
          <CategoryCarousel setSelectedCategory={setSelectedCategory} />
          <ServicesCarousel
            selectedCategory={selectedCategory}
            onSelectService={setSelectedService}
          />
        </>
      )}
    </>
  );
};

export default HomeScreen;

import { useEffect, useState } from "react";
import sliderImage from "../sliderData/sliderData";
import Dots from "../dots/dots";
import SliderContent from "../sliderContent/sliderContent";
import "../slider.css";

const Slider = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const length = sliderImage.length - 1;

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(activeIndex === length ? 0 : activeIndex + 1);
    }, 3000);
    return () => clearInterval(interval);
  }, [activeIndex, length]);

  return (
    <div className="slider-container">
      <SliderContent activeIndex={activeIndex} sliderImage={sliderImage} />
      {/* <Arrows
        prevSlide={() =>
          setActiveIndex(activeIndex < 1 ? length : activeIndex - 1)
        }
        nextSlide={() =>
          setActiveIndex(activeIndex === length ? 0 : activeIndex + 1)
        }
      /> */}
      <Dots
        activeIndex={activeIndex}
        sliderImage={sliderImage}
        onClick={(index) => setActiveIndex(index)}
      />
    </div>
  );
};

export default Slider;

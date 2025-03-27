import { FC } from "react";
import "../slider.css";

interface ArrowsProps {
  prevSlide: () => void;
  nextSlide: () => void;
}

const Arrows: FC<ArrowsProps> = ({ prevSlide, nextSlide }) => {
  return (
    <div className="arrows">
      <span className="prev" onClick={prevSlide}>
        &#10094;
      </span>
      <span className="next" onClick={nextSlide}>
        &#10095;
      </span>
    </div>
  );
};

export default Arrows;

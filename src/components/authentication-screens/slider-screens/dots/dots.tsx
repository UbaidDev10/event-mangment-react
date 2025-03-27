import { FC } from "react";
import "../slider.css";

interface DotsProps {
  activeIndex: number;
  onClick: (index: number) => void;
  sliderImage: unknown[];
}

const Dots: FC<DotsProps> = ({ activeIndex, onClick, sliderImage }) => {
  return (
    <div className="all-dots">
      {sliderImage.map((_, index) => (
        <span
          key={index}
          className={`${activeIndex === index ? "dot active-dot" : "dot"}`}
          onClick={() => onClick(index)}
        ></span>
      ))}
    </div>
  );
};

export default Dots;

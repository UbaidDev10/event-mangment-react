import { FC, Key } from "react";
import "../slider.css";

interface Slide {
  urls: string;
  title: string;
  description: string | string[];
}

interface SliderContentProps {
  activeIndex: number;
  sliderImage: Slide[];
}

const SliderContent: FC<SliderContentProps> = ({
  activeIndex,
  sliderImage,
}) => {
  return (
    <section>
      {sliderImage.map((slide: Slide, index: Key | null | undefined) => (
        <div
          key={index}
          className={index === activeIndex ? "slides active" : "inactive"}
        >
          <img className="slide-img" src={slide.urls} alt={slide.title} />
          <div className="slide-content-div">
            <div className="slide-title-div">
              <h2 className="slide-title">{slide.title}</h2>
            </div>
            <div className="slide-text-div">
              {Array.isArray(slide.description) ? (
                slide.description.map((description, descriptionIndex) => (
                  <h3 key={descriptionIndex} className="slide-text">
                    {description}
                  </h3>
                ))
              ) : (
                <h3 className="slide-text">{slide.description}</h3>
              )}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default SliderContent;

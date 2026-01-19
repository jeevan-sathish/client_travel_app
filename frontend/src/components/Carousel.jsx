import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Carousel = () => {
  const settings = {
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,

    arrows: false,
    dots: false,
    pauseOnHover: false,
    pauseOnFocus: false,
    swipe: false,
    draggable: false,
    touchMove: false,
  };

  const Slide = ({ img, title, desc }) => (
    <div className="h-[40vh] flex flex-col md:flex-row">
      
      {/* Image Section */}
      <div className="w-full md:w-[60%] h-full flex items-center justify-center bg-gray-900">
        <img
          src={img}
          alt={title}
          className="max-w-[90%] max-h-[90%] object-contain"
        />
      </div>

      {/* Text Section */}
      <div className="w-full md:w-[40%] h-full flex flex-col justify-center px-6 bg-gray-800 text-white">
        <h1 className="text-2xl md:text-3xl font-bold mb-2">
          {title}
        </h1>
        <p className="text-sm md:text-base text-gray-300">
          {desc}
        </p>
      </div>
    </div>
  );

  return (
    <div className="w-[90vw] h-[40vh] mx-auto overflow-hidden rounded-xl">
      <Slider {...settings}>
        <Slide
          img="/car1.jpg"
          title="Rental Service"
          desc="Affordable and reliable car rentals for city and highway travel."
        />
        <Slide
          img="/car2.jpg"
          title="Luxury Cars"
          desc="Experience comfort and premium rides at the best price."
        />
        <Slide
          img="/car4.jpg"
          title="24/7 Availability"
          desc="Book anytime, anywhere with instant confirmation."
        />
      </Slider>
    </div>
  );
};

export default Carousel;

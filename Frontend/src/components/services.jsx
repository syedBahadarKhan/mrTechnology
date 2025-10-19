import React from 'react';
import list from '../data/list.json';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Cards from './cards.jsx';

 const Services = () => {
  const filterData = list.filter((data) => data.category === "tech");

  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 3, // ✅ show 3 cards on large screens
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024, // medium screens (tablets)
        settings: {
          slidesToShow: 2, // show 2 cards
        },
      },
      {
        breakpoint: 768, // small screens (mobiles)
        settings: {
          slidesToShow: 1, // ✅ show 1 card on mobile
        },
      },
    ],
  };

  return (
    <section className="max-w-screen-2xl container mx-auto md:px-20 px-4 py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-transparent bg-clip-text">
          Explore Our Services
        </h1>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-relaxed">
          At <span className="text-blue-600 font-semibold">MR Technologies</span>, we craft modern websites,
          mobile apps, and digital marketing solutions to help your brand grow online.
        </p>
      </div>

      {/* Slider */}
      <div className="relative">
        <Slider {...settings}>
          {filterData.map((item) => (
            <div key={item.id} className="flex justify-center">
              <div className="w-full sm:w-[90%] md:w-[95%] lg:w-[90%]">
                <Cards item={item} />
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};


export default Services

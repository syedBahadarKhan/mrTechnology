import React from 'react';

function Cards({ item }) {
  return (
    <div className="p-3 sm:p-4">
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group 
                      flex flex-col h-[420px] sm:h-[440px] md:h-[420px] w-full max-w-[350px] mx-auto">
        {/* Image */}
        <figure className="relative w-full h-44 sm:h-48 md:h-52 overflow-hidden flex-shrink-0">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-blue-500 text-white text-[10px] sm:text-xs font-semibold px-2 sm:px-3 py-1 rounded-full shadow-md">
            NEW
          </span>
        </figure>

        {/* Content */}
        <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
              {item.name}
            </h2>
            <p className="text-gray-600 mt-2 text-xs sm:text-sm leading-relaxed line-clamp-2">
              {item.title}
            </p>
          </div>

          <div className="flex justify-between items-center mt-4 sm:mt-5">
            <span className="cursor-pointer text-xs sm:text-sm font-medium text-blue-600 border border-blue-300 px-2 sm:px-3 py-1 rounded-full">
              {item.price}
            </span>

            <button className="bg-blue-500 text-white text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-medium hover:bg-blue-600 transition-all duration-300 cursor-pointer">
              Buy Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cards;

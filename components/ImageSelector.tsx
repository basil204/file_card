
import React, { useState, useEffect } from 'react';

interface ImageSelectorProps {
  images: string[];
  selectedImage: string;
  onImageSelect: (image: string) => void;
}

const ImageSelector: React.FC<ImageSelectorProps> = ({ images, selectedImage, onImageSelect }) => {
  const [visibleCount, setVisibleCount] = useState<number>(Math.min(images.length, 12));

  useEffect(() => {
    // if images list changes (loaded async), reset visible count to show first page
    setVisibleCount(Math.min(images.length, visibleCount || 12));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images]);

  const loadMore = () => {
    setVisibleCount(prev => Math.min(images.length, prev + 5));
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg">
      <div className="flex flex-wrap justify-start gap-2">
        {images.slice(0, visibleCount).map((img, index) => (
          <button
            key={index}
            onClick={() => onImageSelect(img)}
            className={`rounded-lg overflow-hidden transition-all duration-200 transform hover:scale-110 focus:outline-none ${selectedImage === img ? 'ring-4 ring-red-500 shadow-xl' : 'ring-2 ring-transparent'
              }`}
          >
            <img
              crossOrigin="anonymous"
              src={img}
              alt={`Sample ${index + 1}`}
              className="w-16 h-16 object-cover"
            />
          </button>
        ))}
      </div>
      <div className="mt-3 text-center">
        {visibleCount < images.length && (
          <button onClick={loadMore} className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700">
            Thêm 5 mặt
          </button>
        )}
      </div>
    </div>
  );
};

export default ImageSelector;

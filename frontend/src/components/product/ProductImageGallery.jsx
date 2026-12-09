import React, { useState } from 'react';
import { ZoomIn } from 'lucide-react';

export const ProductImageGallery = ({ images = [], title = "" }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const imageList = images.length > 0
    ? images
    : ['https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&auto=format&fit=crop&q=80'];

  const currentImage = imageList[selectedIndex] || imageList[0];

  return (
    <div className="space-y-4">
      {/* Main Large Image */}
      <div
        className="relative aspect-square sm:aspect-[4/3] rounded-3xl overflow-hidden bg-slate-100 border border-slate-100 shadow-soft cursor-zoom-in group"
        onClick={() => setIsZoomed(!isZoomed)}
      >
        <img
          src={currentImage}
          alt={title}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isZoomed ? 'scale-150' : 'group-hover:scale-105'
          }`}
        />

        {/* Zoom icon badge */}
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-slate-700 shadow-md flex items-center gap-1.5 pointer-events-none">
          <ZoomIn className="w-3.5 h-3.5 text-brand-500" />
          <span>{isZoomed ? 'Zoom Out' : 'Zoom In'}</span>
        </div>
      </div>

      {/* Thumbnails Row */}
      {imageList.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {imageList.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setSelectedIndex(idx);
                setIsZoomed(false);
              }}
              className={`relative w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 border-2 transition-all min-h-[44px] min-w-[44px] ${
                selectedIndex === idx
                  ? 'border-brand-500 ring-2 ring-brand-500/20 shadow-md scale-95'
                  : 'border-slate-200 opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={img}
                alt={`${title} thumbnail ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

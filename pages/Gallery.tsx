import React from 'react';
import SectionHeader from '../components/SectionHeader';

const Gallery: React.FC = () => {
  // Placeholder images for the gallery
  const images = Array.from({ length: 9 }).map((_, i) => ({
    id: i,
    src: `https://picsum.photos/600/600?random=${100 + i}`,
    alt: `Gallery Image ${i + 1}`,
  }));

  return (
    <div className="py-16 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader 
          title="Photo Gallery" 
          subtitle="Moments captured from our community events and gatherings."
          centered
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img) => (
            <div key={img.id} className="group relative aspect-square overflow-hidden rounded-lg bg-slate-200 cursor-pointer">
              <img 
                src={img.src} 
                alt={img.alt} 
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                 <span className="text-white font-medium border border-white px-4 py-2 rounded-full">View</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { galleryImages } from '../constants/projects';

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Handle ESC key to close lightbox
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedImage) {
        setSelectedImage(null);
      }
    };

    if (selectedImage) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [selectedImage]);

  const images = galleryImages;

  const filteredImages = filter === 'all' ? images : images.filter((img) => img.category === filter);

  return (
    <div className="bg-white pt-24">
      <section className="relative h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="grid grid-cols-4 h-full w-full">
          {galleryImages.filter(img => img.category === 'exteriors').slice(0, 4).map((img, index) => (
            <div key={index} className="relative h-full overflow-hidden">
              <img src={img.url} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40"></div>
            </div>
          ))}
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-6">
            <h1 className="text-5xl md:text-6xl font-light text-white mb-4">
              Our <span className="font-normal">Gallery</span>
            </h1>
            <p className="text-xl text-white/90 font-light">
              A visual journey through our craftsmanship and design excellence
            </p>
            <div className="w-24 h-px bg-[#f7d65e] mx-auto mt-6"></div>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-16 bg-white border-b border-gray-200 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => setFilter('all')}
              className={`px-8 py-3 font-light transition-all duration-300 ${
                filter === 'all'
                  ? 'bg-[#f7d65e] text-black'
                  : 'bg-white text-black border border-gray-300 hover:border-[#f7d65e]'
              }`}
            >
              All Photos
            </button>
            <button
              onClick={() => setFilter('interiors')}
              className={`px-8 py-3 font-light transition-all duration-300 ${
                filter === 'interiors'
                  ? 'bg-[#f7d65e] text-black'
                  : 'bg-white text-black border border-gray-300 hover:border-[#f7d65e]'
              }`}
            >
              Interiors
            </button>
            <button
              onClick={() => setFilter('exteriors')}
              className={`px-8 py-3 font-light transition-all duration-300 ${
                filter === 'exteriors'
                  ? 'bg-[#f7d65e] text-black'
                  : 'bg-white text-black border border-gray-300 hover:border-[#f7d65e]'
              }`}
            >
              Exteriors
            </button>
            <button
              onClick={() => setFilter('drone')}
              className={`px-8 py-3 font-light transition-all duration-300 ${
                filter === 'drone'
                  ? 'bg-[#f7d65e] text-black'
                  : 'bg-white text-black border border-gray-300 hover:border-[#f7d65e]'
              }`}
            >
              Drone Views
            </button>
            <button
              onClick={() => setFilter('construction')}
              className={`px-8 py-3 font-light transition-all duration-300 ${
                filter === 'construction'
                  ? 'bg-[#f7d65e] text-black'
                  : 'bg-white text-black border border-gray-300 hover:border-[#f7d65e]'
              }`}
            >
              Construction
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredImages.map((image, index) => (
              <div
                key={index}
                className="break-inside-avoid group cursor-pointer"
                onClick={() => setSelectedImage(image.url)}
              >
                <div className="relative overflow-hidden bg-white shadow-sm hover:shadow-xl transition-shadow duration-300">
                  <img
                    src={image.url}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              Video <span className="font-normal">Walkthroughs</span>
            </h2>
            <div className="w-24 h-px bg-[#f7d65e] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Olive Residency Triplex',
                url: 'https://www.youtube.com/embed/3yLUIh8Fsmg',
              },
              {
                title: 'Olive Residency Simplex',
                url: 'https://www.youtube.com/embed/z87YQhjt8G8',
              },
            ].map((video, index) => (
              <div key={index} className="group relative aspect-video overflow-hidden bg-gray-200 rounded-2xl shadow-lg">
                <iframe
                  className="w-full h-full"
                  src={video.url}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              Architecture <span className="font-normal">Close-Ups</span>
            </h2>
            <div className="w-24 h-px bg-[#f7d65e] mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.slice(0, 8).map((img, index) => (
              <div key={index} className="aspect-square overflow-hidden group">
                <img
                  src={img.url}
                  alt={`Detail ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-gradient-to-r from-[#f7d65e] to-[#faae35]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-light text-black mb-6">
            Explore Our <span className="font-normal">Projects</span>
          </h2>
          <p className="text-xl text-black/80 font-light mb-8">
            See how we transform spaces into exceptional living experiences
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center space-x-2 px-6 py-3 md:px-10 md:py-4 bg-black text-white font-light hover:bg-white hover:text-black border-2 border-black transition-all duration-300 text-sm md:text-base"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
          </Link>
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedImage(null);
            }
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <button
            className="absolute top-8 right-8 text-white hover:text-[#f7d65e] transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage(null);
            }}
            aria-label="Close lightbox"
          >
            <X className="w-8 h-8" strokeWidth={1.5} />
          </button>
          <img
            src={selectedImage}
            alt="Full size gallery image"
            className="max-w-full max-h-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

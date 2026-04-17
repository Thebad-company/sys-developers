import { Link } from 'react-router-dom';
import { useState } from 'react';
import { ArrowRight, MapPin, Ruler, Calendar } from 'lucide-react';
import { projects } from '../constants/projects';

export default function Projects() {
  const [filter, setFilter] = useState('all');

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((project) => project.status === filter);

  return (
    <div className="bg-white pt-24">
      <section className="relative h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-light text-white mb-4">
            Our <span className="font-normal">Residences</span>
          </h1>
          <p className="text-xl text-white/90 font-light">Explore our curated collection of luxury homes</p>
          <div className="w-24 h-px bg-[#f7d65e] mx-auto mt-6"></div>
        </div>
      </section>

      <section className="py-8 md:py-16 bg-white border-b border-gray-200">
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
              All Projects
            </button>
            <button
              onClick={() => setFilter('under-construction')}
              className={`px-8 py-3 font-light transition-all duration-300 ${
                filter === 'under-construction'
                  ? 'bg-[#f7d65e] text-black'
                  : 'bg-white text-black border border-gray-300 hover:border-[#f7d65e]'
              }`}
            >
              Under Construction
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-8 py-3 font-light transition-all duration-300 ${
                filter === 'completed'
                  ? 'bg-[#f7d65e] text-black'
                  : 'bg-white text-black border border-gray-300 hover:border-[#f7d65e]'
              }`}
            >
              Completed
            </button>
            <button
              onClick={() => setFilter('upcoming')}
              className={`px-8 py-3 font-light transition-all duration-300 ${
                filter === 'upcoming'
                  ? 'bg-[#f7d65e] text-black'
                  : 'bg-white text-black border border-gray-300 hover:border-[#f7d65e]'
              }`}
            >
              Upcoming
            </button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="group bg-white overflow-hidden hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4">
                    <span
                      className={`px-4 py-1 text-xs font-light uppercase ${
                        project.status === 'completed'
                          ? 'bg-green-500 text-white'
                          : project.status === 'under-construction'
                          ? 'bg-[#faae35] text-black'
                          : 'bg-gray-800 text-white'
                      }`}
                    >
                      {project.status.replace('-', ' ')}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="text-sm text-[#f7d65e] font-light mb-2">{project.type}</div>
                  <h3 className="text-2xl font-normal mb-3 group-hover:text-[#faae35] transition-colors">
                    {project.title}
                  </h3>

                  <div className="space-y-2 mb-6">
                    <div className="flex items-center text-gray-600 font-light text-sm">
                      <MapPin className="w-4 h-4 mr-2 text-[#f7d65e]" strokeWidth={1.5} />
                      {project.location}
                    </div>
                    <div className="flex items-center text-gray-600 font-light text-sm">
                      <Ruler className="w-4 h-4 mr-2 text-[#f7d65e]" strokeWidth={1.5} />
                      {project.area}
                    </div>
                    <div className="flex items-center text-gray-600 font-light text-sm">
                      <Calendar className="w-4 h-4 mr-2 text-[#f7d65e]" strokeWidth={1.5} />
                      {project.year}
                    </div>
                  </div>

                  <div className="flex items-center text-[#f7d65e] font-light text-sm">
                    <span>View Residence</span>
                    <ArrowRight
                      className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative h-[300px] md:h-[600px]">
              <img
                src="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Highlighted Project"
                className="w-full h-full object-cover shadow-2xl"
              />
            </div>

            <div>
              <div className="text-sm text-[#f7d65e] font-light mb-4">SPOTLIGHT PROJECT</div>
              <h2 className="text-4xl font-light mb-6">
                The Meridian <span className="font-normal">Residences</span>
              </h2>
              <div className="w-16 h-px bg-[#f7d65e] mb-6"></div>
              <p className="text-gray-700 font-light leading-relaxed mb-6 text-lg">
                A masterpiece of contemporary architecture nestled in the heart of Gurugram. The Meridian Residences
                redefine luxury living with spacious layouts, premium finishes, and world-class amenities.
              </p>
              <p className="text-gray-700 font-light leading-relaxed mb-8 text-lg">
                Each residence is crafted with meticulous attention to detail, featuring Italian marble flooring,
                designer fixtures, and panoramic views of the city skyline.
              </p>
              <Link
                to="/projects/1"
                className="inline-flex items-center space-x-2 px-8 py-3 bg-[#f7d65e] text-black font-light hover:bg-[#faae35] transition-all duration-300"
              >
                <span>Explore This Project</span>
                <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-16 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="aspect-video bg-gray-800 flex items-center justify-center">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/z87YQhjt8G8?si=r3hMh8hPixpGdeB2"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              World-Class <span className="font-normal">Amenities</span>
            </h2>
            <div className="w-24 h-px bg-[#f7d65e] mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                icon: 'https://images.pexels.com/photos/1125137/pexels-photo-1125137.jpeg?auto=compress&cs=tinysrgb&w=400',
                title: 'Swimming Pool',
              },
              {
                icon: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=400',
                title: 'Fitness Center',
              },
              {
                icon: 'https://images.pexels.com/photos/276267/pexels-photo-276267.jpeg?auto=compress&cs=tinysrgb&w=400',
                title: 'Landscaped Gardens',
              },
              {
                icon: 'https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=400',
                title: 'Club House',
              },
              {
                icon: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?auto=compress&cs=tinysrgb&w=400',
                title: '24/7 Security',
              },
              {
                icon: 'https://images.pexels.com/photos/544965/pexels-photo-544965.jpeg?auto=compress&cs=tinysrgb&w=400',
                title: 'Parking',
              },
              {
                icon: 'https://images.pexels.com/photos/2079246/pexels-photo-2079246.jpeg?auto=compress&cs=tinysrgb&w=400',
                title: 'Kids Play Area',
              },
              {
                icon: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=400',
                title: 'Power Backup',
              },
            ].map((amenity, index) => (
              <div key={index} className="text-center group">
                <div className="w-full aspect-square mb-4 overflow-hidden">
                  <img
                    src={amenity.icon}
                    alt={amenity.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-light text-lg">{amenity.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-gradient-to-r from-[#f7d65e] to-[#faae35]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-light text-black mb-6">
            Schedule a Private <span className="font-normal">Walkthrough</span>
          </h2>
          <p className="text-xl text-black/80 font-light mb-8">
            Experience our residences in person and discover the SYS difference
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center space-x-2 px-6 py-3 md:px-10 md:py-4 bg-black text-white font-light hover:bg-white hover:text-black border-2 border-black transition-all duration-300 text-sm md:text-base"
          >
            <span>Book Your Visit</span>
            <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
          </Link>
        </div>
      </section>
    </div>
  );
}

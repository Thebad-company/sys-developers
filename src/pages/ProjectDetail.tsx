import { useParams, Link } from 'react-router-dom';
import { Ruler, Bed, Bath, Car, Calendar, ArrowRight, CheckCircle } from 'lucide-react';
import { projects } from '../constants/projects';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === Number(id)) || projects[0];

  return (
    <div className="bg-white pt-24">
      <section className="relative h-screen">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${project.heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
        </div>

        <div className="relative z-10 h-full flex items-end">
          <div className="max-w-7xl mx-auto px-6 pb-20 w-full">
            <div className="max-w-3xl">
              <div className="inline-block bg-[#f7d65e] text-black px-6 py-2 font-light">
                {project.status}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 bg-black text-white sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            <div className="text-center">
              <Ruler className="w-6 h-6 mx-auto mb-2 text-[#f7d65e]" strokeWidth={1.5} />
              <div className="text-2xl font-light mb-1">{project.area}</div>
              <div className="text-gray-400 text-sm font-light">Built Area</div>
            </div>
            <div className="text-center">
              <Bed className="w-6 h-6 mx-auto mb-2 text-[#f7d65e]" strokeWidth={1.5} />
              <div className="text-2xl font-light mb-1">{project.bedrooms}</div>
              <div className="text-gray-400 text-sm font-light">Bedrooms</div>
            </div>
            <div className="text-center">
              <Bath className="w-6 h-6 mx-auto mb-2 text-[#f7d65e]" strokeWidth={1.5} />
              <div className="text-2xl font-light mb-1">{project.bathrooms}</div>
              <div className="text-gray-400 text-sm font-light">Bathrooms</div>
            </div>
            <div className="text-center">
              <Car className="w-6 h-6 mx-auto mb-2 text-[#f7d65e]" strokeWidth={1.5} />
              <div className="text-2xl font-light mb-1">{project.parking}</div>
              <div className="text-gray-400 text-sm font-light">Parking</div>
            </div>
            <div className="text-center">
              <Calendar className="w-6 h-6 mx-auto mb-2 text-[#f7d65e]" strokeWidth={1.5} />
              <div className="text-2xl font-light mb-1">{project.year}</div>
              <div className="text-gray-400 text-sm font-light">Completion</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-light mb-6">
                Project <span className="font-normal">Overview</span>
              </h2>
              <div className="w-16 h-px bg-[#f7d65e] mb-6"></div>
              <p className="text-gray-700 font-light leading-relaxed mb-6 text-lg">{project.description}</p>
              <p className="text-gray-700 font-light leading-relaxed mb-8 text-lg">
                Each residence features premium finishes, thoughtful layouts, and access to world-class amenities.
                The design philosophy emphasizes natural light, open spaces, and a seamless indoor-outdoor flow.
              </p>
              <div className="bg-[#fafafa] p-8 border border-gray-200 mb-8">
                <div className="text-3xl font-light mb-2">{project.price}</div>
                <div className="text-gray-600 font-light">Starting Price</div>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center space-x-2 px-8 py-3 bg-[#f7d65e] text-black font-light hover:bg-[#faae35] transition-all duration-300"
              >
                <span>Request Private Viewing</span>
                <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
              </Link>
            </div>

            <div>
              <h3 className="text-2xl font-normal mb-6">Key Features</h3>
              <div className="grid grid-cols-1 gap-4">
                {project.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-[#f7d65e] flex-shrink-0" strokeWidth={1.5} />
                    <span className="text-gray-700 font-light">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


      {project.videoUrls && project.videoUrls.length > 0 && (
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-light mb-4">
                Video <span className="font-normal">Walkthroughs</span>
              </h2>
              <div className="w-24 h-px bg-[#f7d65e] mx-auto"></div>
            </div>
            <div className={`grid grid-cols-1 ${project.videoUrls.length > 1 ? 'lg:grid-cols-2' : 'max-w-5xl mx-auto'} gap-12`}>
              {project.videoUrls.map((url, index) => (
                <div key={index} className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={url}
                    title={`${project.title} Walkthrough ${index + 1}`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-24 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              Project <span className="font-normal">Gallery</span>
            </h2>
            <div className="w-24 h-px bg-[#f7d65e] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {project.gallery.map((image, index) => (
              <div key={index} className="aspect-square overflow-hidden group">
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              Floor <span className="font-normal">Plans</span>
            </h2>
            <div className="w-24 h-px bg-[#f7d65e] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#fafafa] p-8">
              <img
                src="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Floor Plan"
                className="w-full h-96 object-cover mb-6"
              />
              <h3 className="text-2xl font-normal mb-2">Ground Floor</h3>
              <p className="text-gray-600 font-light">Living, Dining, Kitchen, Guest Bedroom</p>
            </div>
            <div className="bg-[#fafafa] p-8">
              <img
                src="https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Floor Plan"
                className="w-full h-96 object-cover mb-6"
              />
              <h3 className="text-2xl font-normal mb-2">First Floor</h3>
              <p className="text-gray-600 font-light">Master Suite, 2 Bedrooms, Family Lounge</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              Material <span className="font-normal">Highlights</span>
            </h2>
            <div className="w-24 h-px bg-[#f7d65e] mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { image: 'https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=600', title: 'Italian Marble' },
              { image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=600', title: 'Premium Fixtures' },
              { image: 'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=600', title: 'Designer Lighting' },
              { image: 'https://images.pexels.com/photos/276625/pexels-photo-276625.jpeg?auto=compress&cs=tinysrgb&w=600', title: 'Wood Finishes' },
            ].map((material, index) => (
              <div key={index} className="group">
                <div className="aspect-square overflow-hidden mb-4">
                  <img
                    src={material.image}
                    alt={material.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-center font-light text-lg">{material.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              Construction <span className="font-normal">Timeline</span>
            </h2>
            <div className="w-24 h-px bg-[#f7d65e] mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            {project.timeline.map((item, index) => (
              <div key={index} className="flex items-center mb-8">
                <div className="w-32 text-right mr-8">
                  <div className="text-gray-600 font-light">{item.date}</div>
                </div>
                <div className="relative">
                  <div className="w-4 h-4 bg-[#f7d65e] rounded-full"></div>
                  {index < project.timeline.length - 1 && (
                    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-px h-16 bg-[#f7d65e]/30"></div>
                  )}
                </div>
                <div className="ml-8 flex-1">
                  <h3 className="text-xl font-normal mb-1">{item.phase}</h3>
                  <div className="text-green-600 font-light text-sm">{item.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              Location <span className="font-normal">Advantages</span>
            </h2>
            <div className="w-24 h-px bg-[#f7d65e] mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-normal mb-6 text-center">Nearby Landmarks</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { name: 'Golf Course Road', distance: '2 km' },
                { name: 'Cyber City', distance: '5 km' },
                { name: 'IGI Airport', distance: '15 km' },
                { name: 'Ambience Mall', distance: '3 km' },
                { name: 'Metro Station', distance: '1.5 km' },
                { name: 'Top Schools', distance: '2-4 km' },
              ].map((landmark, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-white shadow-sm border border-gray-100">
                  <span className="text-gray-700 font-light">{landmark.name}</span>
                  <span className="text-[#f7d65e] font-light">{landmark.distance}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-[#f7d65e] to-[#faae35]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-light text-black mb-6">
            Request Private <span className="font-normal">Viewing</span>
          </h2>
          <p className="text-xl text-black/80 font-light mb-8">
            Experience this exceptional residence in person with our team
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center space-x-2 px-10 py-4 bg-black text-white font-light hover:bg-white hover:text-black border-2 border-black transition-all duration-300"
          >
            <span>Schedule Your Visit</span>
            <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
          </Link>
        </div>
      </section>
    </div>
  );
}

import { Target, Eye, Heart, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import meharSinghImg from '../public/mehar-singh.webp';
import sagarJanghuImg from '../public/sagar-janghu.webp';
import pratibhaImg from '../public/pratibha.webp';

export default function About() {
  return (
    <div className="bg-white pt-24">
      <section className="relative h-[50vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-light text-white mb-4">
            A Legacy of Luxury <span className="font-normal">Craftsmanship</span>
          </h1>
          <div className="w-24 h-px bg-[#f7d65e] mx-auto mt-6"></div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-light mb-6">
                Our <span className="font-normal">Story</span>
              </h2>
              <div className="w-16 h-px bg-[#f7d65e] mb-6"></div>
              <p className="text-gray-700 font-light leading-relaxed mb-4 text-lg">
                SYS Developers has redefined modern living through precision-engineered homes, premium architecture, and
                refined living spaces across Gurugram.
              </p>
              <p className="text-gray-700 font-light leading-relaxed mb-4 text-lg">
                Our philosophy blends timeless aesthetics with disciplined execution. Every project reflects our
                commitment to architectural purity, premium materials, and transparent delivery.
              </p>
              <p className="text-gray-700 font-light leading-relaxed text-lg">
                For over 17 years, we've been crafting residences that don't just house families—they elevate lifestyles
                and create lasting legacies.
              </p>
            </div>
            <div className="relative h-[300px] md:h-[600px]">
              <img
                src="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our Story"
                className="w-full h-full object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-6 md:p-10 border border-gray-200 hover:border-[#f7d65e] transition-colors">
              <Target className="w-12 h-12 text-[#f7d65e] mb-6" strokeWidth={1.5} />
              <h3 className="text-2xl font-normal mb-4">Mission</h3>
              <p className="text-gray-700 font-light leading-relaxed">
                To create exceptional living spaces that combine luxury, functionality, and sustainability while
                maintaining the highest standards of construction quality and customer satisfaction.
              </p>
            </div>

            <div className="bg-white p-10 border border-gray-200 hover:border-[#f7d65e] transition-colors">
              <Eye className="w-12 h-12 text-[#f7d65e] mb-6" strokeWidth={1.5} />
              <h3 className="text-2xl font-normal mb-4">Vision</h3>
              <p className="text-gray-700 font-light leading-relaxed">
                To be recognized as North India's most trusted boutique developer, known for architectural excellence,
                construction integrity, and creating homes that inspire pride and joy.
              </p>
            </div>

            <div className="bg-white p-10 border border-gray-200 hover:border-[#f7d65e] transition-colors">
              <Heart className="w-12 h-12 text-[#f7d65e] mb-6" strokeWidth={1.5} />
              <h3 className="text-2xl font-normal mb-4">Values</h3>
              <p className="text-gray-700 font-light leading-relaxed">
                Integrity, excellence, transparency, and customer-centricity form the foundation of everything we do.
                We build relationships, not just residences.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              Leadership <span className="font-normal">Team</span>
            </h2>
            <div className="w-24 h-px bg-[#f7d65e] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                name: 'Mehar Singh',
                role: 'Founder & Visionary',
                image: meharSinghImg,
                bio: 'Over 25 years of experience in the real estate and construction sector. Graduated with a B.A. from MD University Rohtak in 1987. Started professional career as a draftsman and went on to start a business with the construction of 13 Maharish Vidyamandir Schools all over India in 1992 & started real estate business in 2001.',
              },
              {
                name: 'Sagar Janghu',
                role: 'Strategic Leader',
                image: sagarJanghuImg,
                bio: 'Graduated with an MBA from ESADE Business School (Spain) in 2018. Previously worked as an investment banking analyst with JP Morgan (Mumbai) and as a business analyst with ZS Associates (Gurugram). Well experienced in real estate investments and analysis.',
              },
              {
                name: 'Pratibha Malik',
                role: 'Principal Designer',
                image: pratibhaImg,
                bio: 'Principal Designer with extensive experience in creating visionary architectural representations. Dedicated to blending modern design principles with timeless elegance.',
              },
            ].map((member, index) => (
              <div key={index} className="group">
                <div className="relative h-96 mb-6 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
                <h3 className="text-2xl font-normal mb-2">{member.name}</h3>
                <div className="text-[#f7d65e] font-light mb-3">{member.role}</div>
                <p className="text-gray-600 font-light leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-[#f5f5f5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              Construction <span className="font-normal">Process</span>
            </h2>
            <div className="w-24 h-px bg-[#f7d65e] mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 font-light">
              Our systematic approach ensures quality at every stage
            </p>
          </div>

          <div className="relative">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-px h-full bg-[#f7d65e]/30 hidden md:block"></div>

            <div className="space-y-16">
              {[
                {
                  step: '01',
                  title: 'Planning & Design',
                  desc: 'Detailed site analysis, architectural planning, and regulatory approvals',
                  image:
                    'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600',
                },
                {
                  step: '02',
                  title: 'Architecture Development',
                  desc: 'Creating detailed blueprints, 3D renders, and material specifications',
                  image:
                    'https://images.pexels.com/photos/1125137/pexels-photo-1125137.jpeg?auto=compress&cs=tinysrgb&w=600',
                },
                {
                  step: '03',
                  title: 'Structure Construction',
                  desc: 'Foundation to superstructure with premium materials and precision',
                  image:
                    'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=600',
                },
                {
                  step: '04',
                  title: 'Interior Finishing',
                  desc: 'Luxury fittings, fixtures, and finishes that define elegance',
                  image:
                    'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
                },
                {
                  step: '05',
                  title: 'Quality Control',
                  desc: 'Rigorous inspections and testing to ensure perfection',
                  image:
                    'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600',
                },
                {
                  step: '06',
                  title: 'Handover',
                  desc: 'Final walkthrough and key handover with complete documentation',
                  image:
                    'https://images.pexels.com/photos/416320/pexels-photo-416320.jpeg?auto=compress&cs=tinysrgb&w=600',
                },
              ].map((process, index) => (
                <div key={index} className="relative">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {index % 2 === 0 ? (
                      <>
                        <div className="md:text-right">
                          <div className="text-6xl font-light text-[#f7d65e]/20 mb-2">{process.step}</div>
                          <h3 className="text-3xl font-normal mb-4">{process.title}</h3>
                          <p className="text-gray-600 font-light leading-relaxed text-lg">{process.desc}</p>
                        </div>
                        <div className="h-64">
                          <img src={process.image} alt={process.title} className="w-full h-full object-cover shadow-lg" />
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="h-64 md:order-first">
                          <img src={process.image} alt={process.title} className="w-full h-full object-cover shadow-lg" />
                        </div>
                        <div>
                          <div className="text-6xl font-light text-[#f7d65e]/20 mb-2">{process.step}</div>
                          <h3 className="text-3xl font-normal mb-4">{process.title}</h3>
                          <p className="text-gray-600 font-light leading-relaxed text-lg">{process.desc}</p>
                        </div>
                      </>
                    )}
                  </div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#f7d65e] rounded-full hidden md:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      <section className="py-12 md:py-24 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              Design & <span className="font-normal">Craftsmanship</span>
            </h2>
            <div className="w-24 h-px bg-[#f7d65e] mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=600',
              'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=600',
              'https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg?auto=compress&cs=tinysrgb&w=600',
              'https://images.pexels.com/photos/276625/pexels-photo-276625.jpeg?auto=compress&cs=tinysrgb&w=600',
              'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=600',
              'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
              'https://images.pexels.com/photos/2119714/pexels-photo-2119714.jpeg?auto=compress&cs=tinysrgb&w=600',
              'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=600',
            ].map((img, index) => (
              <div key={index} className="aspect-square overflow-hidden group">
                <img
                  src={img}
                  alt="Detail"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              Awards & <span className="font-normal text-[#f7d65e]">Recognition</span>
            </h2>
            <div className="w-24 h-px bg-[#f7d65e] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              'Best Boutique Developer 2023',
              'Excellence in Architecture 2022',
              'Quality Construction Award 2021',
              'Customer Satisfaction Leader',
              'Sustainable Building Practices',
              'Innovation in Design',
            ].map((award, index) => (
              <div key={index} className="text-center p-8 border border-gray-800 hover:border-[#f7d65e] transition-colors">
                <Users className="w-12 h-12 text-[#f7d65e] mx-auto mb-4" strokeWidth={1.5} />
                <h3 className="text-xl font-light">{award}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-r from-[#f7d65e] to-[#faae35]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-light text-black mb-6">
            Work With a <span className="font-normal">Trusted Developer</span>
          </h2>
          <p className="text-xl text-black/80 font-light mb-8">
            Experience the SYS difference in your next luxury residence
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center space-x-2 px-6 py-3 md:px-10 md:py-4 bg-black text-white font-light hover:bg-white hover:text-black border-2 border-black transition-all duration-300 text-sm md:text-base"
          >
            <span>Get Started</span>
            <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
          </Link>
        </div>
      </section>
    </div>
  );
}

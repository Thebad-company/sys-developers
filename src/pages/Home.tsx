import { Link } from 'react-router-dom';
import { ArrowRight, Award, Clock, TrendingUp, CheckCircle, Star, DraftingCompass, Hammer, ShieldCheck, Sparkles, Layers, Ruler, GraduationCap, Building2 } from 'lucide-react';
import { projects } from '../constants/projects';
import { useEffect, useState } from 'react';
import heroVideo from '../video/Olive Residency_simplex - Trim.mp4';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useCountUp } from '../hooks/useCountUp';
import meharSinghImg from '../public/mehar-singh.webp';
import sagarJanghuImg from '../public/sagar-janghu.webp';
import pratibhaImg from '../public/pratibha.webp';

// Why Choose section images
import houseDesignImg from '../assets/images/project/portfolio_96/Elevation_s1.webp';
import houseMaterialImg from '../assets/images/project/Olive Residency Triplex/1E8A3527.webp';
import modernElevationImg from '../assets/images/project/portfolio_96/Elevation_s2.webp';
import constructionWaitImg from '../assets/images/project/portfolio_e59/PHOTO-2022-02-09-14-00-00.webp';

// Craftsmanship section image
import craftsmanshipHero from '../assets/images/project/portfolio_96/Elevation_s1.webp';

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const featuresRef = useScrollAnimation({ threshold: 0.2 });
  const projectsRef = useScrollAnimation({ threshold: 0.1 });
  const principlesRef = useScrollAnimation({ threshold: 0.1 });
  const craftsmanshipRef = useScrollAnimation({ threshold: 0.2 });
  const whyChooseRef = useScrollAnimation({ threshold: 0.1 });
  const valuesVideoRef = useScrollAnimation({ threshold: 0.1 });
  const teamRef = useScrollAnimation({ threshold: 0.2 });
  const achievementsRef = useScrollAnimation({ threshold: 0.2 });
  const testimonialsRef = useScrollAnimation({ threshold: 0.1 });
  const ctaRef = useScrollAnimation({ threshold: 0.3 });

  const yearsCount = useCountUp({ end: 17, suffix: '+' });
  const projectsCount = useCountUp({ end: 50, suffix: '+' });
  const familiesCount = useCountUp({ end: 300, suffix: '+' });
  const sqftCount = useCountUp({ end: 1, suffix: 'M+' });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (achievementsRef.isVisible) {
      yearsCount.setIsAnimating(true);
      setTimeout(() => projectsCount.setIsAnimating(true), 200);
      setTimeout(() => familiesCount.setIsAnimating(true), 400);
      setTimeout(() => sqftCount.setIsAnimating(true), 600);
    }
  }, [achievementsRef.isVisible]);

  return (
    <div className="bg-white">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={heroVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Buttons */}
       {/* Buttons pinned to bottom (safe-area aware) */}
<div
  className={`absolute left-0 right-0 z-10 flex items-center justify-center px-6 transition-all duration-1000 transform ${
    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
  }`}
  style={{ bottom: 'calc(3.5rem + env(safe-area-inset-bottom))' }} // adjust 3.5rem if you want higher/lower
  aria-hidden={!isVisible}
>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/projects"
      className="px-6 py-3 md:px-8 md:py-4 bg-[#f7d65e] text-black font-light hover:bg-[#faae35] transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl rounded-md text-sm md:text-base"
      role="button"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
            </Link>
            <Link
              to="/contact"
      className="px-6 py-3 md:px-8 md:py-4 border-2 border-white text-white font-light hover:bg-white hover:text-black transition-all duration-300 shadow-lg hover:shadow-xl rounded-md text-sm md:text-base"
      role="button"
            >
              Book a Private Visit
            </Link>
          </div>
        </div>

      </section>

      <section className="py-16 md:py-32 bg-gradient-to-b from-white via-[#fafafa] to-white relative overflow-hidden" ref={featuresRef.ref}>
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-[#f7d65e]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#faae35]/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div
            className={`text-center mb-20 transition-all duration-1000 ${
              featuresRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="inline-block mb-4">
              <span className="text-sm font-light text-[#faae35] uppercase tracking-wider">Our Foundation</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-light mb-6">
              Core <span className="font-normal">Values</span>
            </h2>
            <div
              className={`w-32 h-0.5 bg-gradient-to-r from-transparent via-[#f7d65e] to-transparent mx-auto transition-all duration-1000 ${
                featuresRef.isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
              }`}
              style={{ transitionDelay: '0.3s' }}
            ></div>
            <p
              className={`text-lg md:text-xl text-gray-600 font-light mt-8 max-w-3xl mx-auto leading-relaxed transition-all duration-1000 ${
                featuresRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
              style={{ transitionDelay: '0.5s' }}
            >
              The foundation of every project we undertake, ensuring excellence in every detail
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {/* Thoughtful Architecture */}
            <div
              className={`group relative bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-700 border border-gray-100 hover:border-[#f7d65e]/50 overflow-hidden ${
                featuresRef.isVisible
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-20 scale-95'
              }`}
              style={{ transitionDelay: '0.2s' }}
            >
              {/* Animated Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#f7d65e]/0 via-[#f7d65e]/0 to-[#faae35]/0 group-hover:from-[#f7d65e]/5 group-hover:via-[#f7d65e]/10 group-hover:to-[#faae35]/5 transition-all duration-700"></div>
              
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#f7d65e] via-[#faae35] to-[#f7d65e] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              
              {/* Icon Container */}
              <div className="mb-8 flex justify-center relative z-10">
                <div className="relative">
                  <div className="absolute inset-0 bg-[#f7d65e]/20 rounded-2xl blur-xl group-hover:blur-2xl group-hover:bg-[#faae35]/30 transition-all duration-500"></div>
                  <div
                    className={`relative w-28 h-28 rounded-2xl overflow-hidden transition-all duration-700 group-hover:scale-110 group-hover:rotate-3 shadow-lg ${
                      featuresRef.isVisible ? 'rotate-0 scale-100' : 'rotate-180 scale-0'
                    }`}
                    style={{ transitionDelay: '0.4s' }}
                  >
                    <img
                      src="https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM4523-5524805.jpg?format=webp"
                  alt="Thoughtful Architecture"
                      className="w-full h-full object-cover"
                />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#f7d65e]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
                  {/* Icon Badge */}
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-[#f7d65e] rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    <DraftingCompass className="w-6 h-6 text-black" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-normal mb-4 text-center group-hover:text-[#faae35] transition-colors duration-300">
                  Thoughtful Architecture
                </h3>
                <p className="text-gray-600 font-light leading-relaxed text-center text-base">
                Every space is designed with purpose, blending aesthetics with functionality for timeless elegance.
              </p>
                
                {/* Decorative Element */}
                <div className="mt-8 flex justify-center">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-0.5 bg-[#f7d65e] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                    <div className="w-2 h-2 bg-[#f7d65e] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="w-8 h-0.5 bg-[#f7d65e] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" style={{ transitionDelay: '0.1s' }}></div>
            </div>
                </div>
              </div>
            </div>

            {/* Premium Construction Quality - Featured Card */}
            <div
              className={`group relative bg-gradient-to-br from-white to-[#fafafa] p-6 md:p-10 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-700 border-2 border-[#f7d65e]/40 md:scale-105 overflow-hidden ${
                featuresRef.isVisible
                  ? 'opacity-100 translate-y-0 scale-105'
                  : 'opacity-0 translate-y-20 scale-100'
              }`}
              style={{ transitionDelay: '0.4s' }}
            >
              {/* Premium Badge */}
              <div className="absolute top-4 right-4 bg-[#f7d65e] text-black px-3 py-1 rounded-full text-xs font-light uppercase tracking-wider transform rotate-12 group-hover:rotate-0 transition-transform duration-500">
                Premium
              </div>
              
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#f7d65e]/10 via-[#faae35]/5 to-[#f7d65e]/10 group-hover:from-[#f7d65e]/20 group-hover:via-[#faae35]/15 group-hover:to-[#f7d65e]/20 transition-all duration-700"></div>
              
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#f7d65e] via-[#faae35] to-[#f7d65e]"></div>
              
              {/* Icon Container */}
              <div className="mb-8 flex justify-center relative z-10">
                <div className="relative">
                  <div className="absolute inset-0 bg-[#faae35]/30 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                  <div
                    className={`relative w-32 h-32 rounded-2xl overflow-hidden transition-all duration-700 group-hover:scale-110 group-hover:rotate-3 shadow-xl ring-4 ring-[#f7d65e]/20 ${
                      featuresRef.isVisible ? 'rotate-0 scale-100' : 'rotate-180 scale-0'
                    }`}
                    style={{ transitionDelay: '0.6s' }}
                  >
                    <img
                      src="https://static.vecteezy.com/system/resources/thumbnails/048/742/136/small_2x/modern-house-isolated-against-a-transparent-background-png.png"
                  alt="Premium Construction"
                      className="w-full h-full object-cover"
                />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#faae35]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
                  {/* Icon Badge */}
                  <div className="absolute -bottom-2 -right-2 w-14 h-14 bg-gradient-to-br from-[#f7d65e] to-[#faae35] rounded-full flex items-center justify-center shadow-xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    <Hammer className="w-7 h-7 text-black" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-normal mb-4 text-center group-hover:text-[#faae35] transition-colors duration-300">
                  Premium Construction Quality
                </h3>
                <p className="text-gray-600 font-light leading-relaxed text-center text-base">
                We build with precision and integrity, using only the finest materials and proven construction methods.
              </p>
                
                {/* Decorative Element */}
                <div className="mt-8 flex justify-center">
                  <div className="flex items-center space-x-2">
                    <div className="w-10 h-0.5 bg-[#f7d65e]"></div>
                    <div className="w-2 h-2 bg-[#faae35] rounded-full"></div>
                    <div className="w-10 h-0.5 bg-[#f7d65e]"></div>
            </div>
                </div>
              </div>
            </div>

            {/* Transparent Delivery */}
            <div
              className={`group relative bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-700 border border-gray-100 hover:border-[#f7d65e]/50 overflow-hidden ${
                featuresRef.isVisible
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-20 scale-95'
              }`}
              style={{ transitionDelay: '0.6s' }}
            >
              {/* Animated Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#f7d65e]/0 via-[#f7d65e]/0 to-[#faae35]/0 group-hover:from-[#f7d65e]/5 group-hover:via-[#f7d65e]/10 group-hover:to-[#faae35]/5 transition-all duration-700"></div>
              
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#f7d65e] via-[#faae35] to-[#f7d65e] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              
              {/* Icon Container */}
              <div className="mb-8 flex justify-center relative z-10">
                <div className="relative">
                  <div className="absolute inset-0 bg-[#f7d65e]/20 rounded-2xl blur-xl group-hover:blur-2xl group-hover:bg-[#faae35]/30 transition-all duration-500"></div>
                  <div
                    className={`relative w-28 h-28 rounded-2xl overflow-hidden transition-all duration-700 group-hover:scale-110 group-hover:rotate-3 shadow-lg ${
                      featuresRef.isVisible ? 'rotate-0 scale-100' : 'rotate-180 scale-0'
                    }`}
                    style={{ transitionDelay: '0.8s' }}
                  >
                    <img
                      src="https://tse4.mm.bing.net/th/id/OIP.holdhfJll0rl0bphTp1riwHaEO?cb=ucfimg2&ucfimg=1&w=1344&h=768&rs=1&pid=ImgDetMain&o=7&rm=3"
                  alt="Transparent Delivery"
                      className="w-full h-full object-cover"
                />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#f7d65e]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
                  {/* Icon Badge */}
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-[#f7d65e] rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    <ShieldCheck className="w-6 h-6 text-black" strokeWidth={1.5} />
                  </div>
                </div>
              </div>
              
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-normal mb-4 text-center group-hover:text-[#faae35] transition-colors duration-300">
                  Transparent Delivery
                </h3>
                <p className="text-gray-600 font-light leading-relaxed text-center text-base">
                From concept to handover, we maintain complete transparency and deliver on our promises.
              </p>
                
                {/* Decorative Element */}
                <div className="mt-8 flex justify-center">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-0.5 bg-[#f7d65e] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                    <div className="w-2 h-2 bg-[#f7d65e] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="w-8 h-0.5 bg-[#f7d65e] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" style={{ transitionDelay: '0.1s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-32 bg-white relative overflow-hidden" ref={valuesVideoRef.ref}>
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              valuesVideoRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="inline-block mb-4">
              <span className="text-sm font-light text-[#faae35] uppercase tracking-wider">Our Philosophy</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-light mb-6">
              Values <span className="font-normal">in Motion</span>
            </h2>
            <div
              className={`w-24 h-px bg-[#f7d65e] mx-auto transition-all duration-1000 ${
                valuesVideoRef.isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
              }`}
              style={{ transitionDelay: '0.3s' }}
            ></div>
          </div>

          <div
            className={`relative aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white transition-all duration-1000 transform ${
              valuesVideoRef.isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-10'
            }`}
            style={{ transitionDelay: '0.5s' }}
          >
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/zCBXPe_rdH0?rel=0&modestbranding=1"
              title="SYS Values in Motion"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-[#f5f5f5]" ref={projectsRef.ref}>
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              projectsRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              Featured <span className="font-normal">Projects</span>
            </h2>
            <div
              className={`w-24 h-px bg-[#f7d65e] mx-auto transition-all duration-1000 ${
                projectsRef.isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
              }`}
              style={{ transitionDelay: '0.3s' }}
            ></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.slice(0, 4).map((project, index) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className={`group relative overflow-hidden h-[500px] transition-all duration-1000 ${
                  projectsRef.isVisible
                    ? 'opacity-100 translate-x-0 scale-100'
                    : `opacity-0 ${index % 2 === 0 ? '-translate-x-10' : 'translate-x-10'} scale-95`
                }`}
                style={{ transitionDelay: `${0.2 * (index + 1)}s` }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-8">
                  <div className="flex items-center space-x-2 text-sm font-light text-[#f7d65e]">
                    <span>View Residence</span>
                    <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-2 transition-transform" strokeWidth={1.5} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div
            className={`mt-20 transition-all duration-1000 ${
              projectsRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '0.8s' }}
          >
            <div className="text-center mb-12">
              <h3 className="text-3xl font-light mb-4">Property <span className="font-normal">Walkthroughs</span></h3>
              <div className="w-16 h-px bg-[#f7d65e] mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-7xl mx-auto">
              {/* Olive Residency Simplex */}
              <div className="relative group">
                <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-white group-hover:border-[#f7d65e]/50 transition-all duration-500">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/z87YQhjt8G8?si=r3hMh8hPixpGdeB2"
                    title="Olive Residency Simplex Walkthrough"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="mt-6 text-center">
                  <h4 className="text-xl font-light">Olive Residency <span className="font-normal">Simplex</span></h4>
                  <p className="text-gray-500 font-light text-sm mt-1 uppercase tracking-wider">Cinematic Tour</p>
                </div>
              </div>

              {/* Olive Residency Triplex 1 */}
              <div className="relative group">
                <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-white group-hover:border-[#f7d65e]/50 transition-all duration-500">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/3yLUIh8Fsmg"
                    title="Olive Residency Triplex Walkthrough"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="mt-6 text-center">
                  <h4 className="text-xl font-light">Olive Residency <span className="font-normal">Triplex</span></h4>
                  <p className="text-gray-500 font-light text-sm mt-1 uppercase tracking-wider">Cinematic Tour</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="py-12 md:py-24 bg-[#fafafa]" ref={principlesRef.ref}>
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              principlesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              The SYS <span className="font-normal">Luxury Principles</span>
            </h2>
            <div
              className={`w-24 h-px bg-[#f7d65e] mx-auto mb-6 transition-all duration-1000 ${
                principlesRef.isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
              }`}
              style={{ transitionDelay: '0.3s' }}
            ></div>
            <p
              className={`text-xl text-gray-600 font-light max-w-3xl mx-auto transition-all duration-1000 ${
                principlesRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
              style={{ transitionDelay: '0.5s' }}
            >
              Our unwavering commitment to excellence in every aspect of home building
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Design With Intention',
                image: 'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM7388-5525537.JPG?format=webp',
                desc: 'Every line, curve, and space is carefully considered for purpose and beauty.',
              },
              {
                title: 'Build With Discipline',
                image: 'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM6415-5525505.jpg?format=webp',
                desc: 'Rigorous standards and meticulous attention to detail in every construction phase.',
              },
              {
                title: 'Select Premium Materials',
                image: 'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM7368-5525531.JPG?format=webp',
                desc: 'Only the finest materials make their way into our residences.',
              },
              {
                title: 'Maintain Architectural Purity',
                image: 'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM4547-5524807.jpg?format=webp',
                desc: 'Clean lines and timeless design that stands the test of time.',
              },
              {
                title: 'Deliver Beyond Expectations',
                image: 'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM7390-5525537.JPG?format=webp',
                desc: 'We consistently exceed promises with craftsmanship and service.',
              },
              {
                title: 'Ensure a Seamless Experience',
                image: 'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM7369-5525531.JPG?format=webp',
                desc: 'From first meeting to final handover, your journey is smooth and transparent.',
              },
            ].map((principle, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden h-80 transition-all duration-1000 ${
                  principlesRef.isVisible
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-20 scale-95'
                }`}
                style={{ transitionDelay: `${0.2 + index * 0.1}s` }}
              >
                <img
                  src={principle.image}
                  alt={principle.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-black/20 flex flex-col justify-end p-6 transform group-hover:translate-y-0 translate-y-4 transition-transform duration-500">
                  <h3 className="text-2xl font-light text-white mb-2">{principle.title}</h3>
                  <p className="text-gray-300 font-light text-sm">{principle.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-black overflow-hidden">
        <div className="flex animate-scroll whitespace-nowrap">
          {[
            'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM4982-5524807.jpg?format=webp',
            'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM4992-5524808.jpg?format=webp',
            'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM4547-5524807.jpg?format=webp',
            'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM2747-5524796.jpg?format=webp',
            'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM2743-5524795.jpg?format=webp',
            'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM2807-5524797.jpg?format=webp',
            'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM4482-5524803.jpg?format=webp',
            'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM4502-5524804.jpg?format=webp',
            'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM4989-5524808.jpg?format=webp'
          ].map((img, i) => (
            <img key={i} src={img} alt="" className="w-80 h-60 object-cover mx-2 inline-block" />
          ))}
        </div>
      </section>

      <section className="py-16 md:py-32 bg-gradient-to-b from-white via-[#fafafa] to-white relative overflow-hidden" ref={craftsmanshipRef.ref}>
        {/* Decorative Background */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-[#f7d65e]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-0 w-80 h-80 bg-[#faae35]/5 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div
            className={`text-center mb-20 transition-all duration-1000 ${
              craftsmanshipRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="inline-block mb-4">
              <span className="text-sm font-light text-[#faae35] uppercase tracking-wider">Excellence in Every Detail</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-light mb-6">
              Our <span className="font-normal">Craftsmanship</span>
            </h2>
            <div
              className={`w-32 h-0.5 bg-gradient-to-r from-transparent via-[#f7d65e] to-transparent mx-auto mb-8 transition-all duration-1000 ${
                craftsmanshipRef.isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
              }`}
              style={{ transitionDelay: '0.3s' }}
            ></div>
            <p
              className={`text-lg md:text-xl text-gray-600 font-light max-w-3xl mx-auto leading-relaxed transition-all duration-1000 ${
                craftsmanshipRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
              style={{ transitionDelay: '0.5s' }}
            >
              A glimpse into our design philosophy and construction excellence, where every detail matters
            </p>
          </div>

          {/* Main Showcase Image */}
          <div
            className={`mb-16 transition-all duration-1000 ${
              craftsmanshipRef.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
            style={{ transitionDelay: '0.7s' }}
          >
            <div className="max-w-6xl mx-auto flex flex-col items-center">
              <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl mb-12">
                <img
                  src={craftsmanshipHero}
                  alt="Craftsmanship Showcase"
                  className="w-full h-auto"
                />
              </div>
              <div className="text-center">
                <h3 className="text-3xl font-normal mb-4 text-black uppercase tracking-wider">Masterful Execution</h3>
                <p className="text-xl text-gray-600 font-light max-w-3xl leading-relaxed">Where precision meets artistry in every construction detail</p>
              </div>
            </div>
          </div>

          {/* Craftsmanship Highlights Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              {
                image: 'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM7368-5525531.JPG?format=webp',
                title: 'Premium Materials',
                delay: '0.2s',
              },
              {
                image: 'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM4547-5524807.jpg?format=webp',
                title: 'Precision Work',
                delay: '0.3s',
              },
              {
                image: 'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM7388-5525537.JPG?format=webp',
                title: 'Artisan Details',
                delay: '0.4s',
              },
              {
                image: 'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM6415-5525505.jpg?format=webp',
                title: 'Quality Finish',
                delay: '0.5s',
              },
            ].map((item, index) => (
              <div
                key={index}
                className={`group relative aspect-square overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-700 ${
                  craftsmanshipRef.isVisible
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-20 scale-95'
                }`}
                style={{ transitionDelay: item.delay }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <h4 className="text-white font-normal text-lg">{item.title}</h4>
                </div>
                {/* Corner Badge */}
                <div className="absolute top-3 right-3 w-8 h-8 bg-[#f7d65e] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-0 group-hover:scale-100 transition-all duration-500">
                  <CheckCircle className="w-5 h-5 text-black" strokeWidth={1.5} />
                </div>
              </div>
            ))}
          </div>

          {/* Craftsmanship Excellence Features */}
          <div
            className={`mt-20 transition-all duration-1000 ${
              craftsmanshipRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '0.8s' }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Sparkles,
                  title: 'Handpicked Materials',
                  description: 'We source only the finest materials from trusted global suppliers, ensuring durability and elegance in every project.',
                  image: 'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM7368-5525531.JPG?format=webp',
                  color: 'from-[#f7d65e] to-[#faae35]',
                },
                {
                  icon: Ruler,
                  title: 'Precision Engineering',
                  description: 'Every measurement, every angle, every detail is executed with meticulous precision and engineering excellence.',
                  image: 'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM4547-5524807.jpg?format=webp',
                  color: 'from-[#faae35] to-[#f7d65e]',
                },
                {
                  icon: Layers,
                  title: 'Artisan Finishing',
                  description: 'Our master craftsmen bring years of expertise to create finishes that reflect true artistry and attention to detail.',
                  image: 'https://content.app-sources.com/s/432484035579470251/uploads/sysdev/_PJM7388-5525537.JPG?format=webp',
                  color: 'from-[#f7d65e] via-[#faae35] to-[#f7d65e]',
                },
              ].map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={index}
                    className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-700 border border-gray-100"
                    style={{ transitionDelay: `${0.9 + index * 0.1}s` }}
                  >
                    {/* Image Background */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700">
                      <img
                        src={feature.image}
                        alt={feature.title}
              className="w-full h-full object-cover"
            />
                    </div>
                    
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-700`}></div>
                    
                    <div className="relative p-8">
                      {/* Icon */}
                      <div className="mb-6 flex justify-center">
                        <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                          <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                          <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>
                      </div>
                      
                      {/* Content */}
                      <h3 className="text-2xl font-normal mb-4 text-center group-hover:text-[#faae35] transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 font-light leading-relaxed text-center text-sm md:text-base">
                        {feature.description}
                      </p>
                      
                      {/* Decorative Line */}
                      <div className="mt-6 flex justify-center">
                        <div className={`w-16 h-0.5 bg-gradient-to-r ${feature.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`}></div>
                      </div>
                    </div>
                    
                    {/* Corner Accent */}
                    <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transform translate-x-10 -translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-700 rounded-bl-full`}></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-[#f5f5f5]" ref={whyChooseRef.ref}>
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              whyChooseRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              Why Choose <span className="font-normal">SYS Developers</span>
            </h2>
            <div
              className={`w-24 h-px bg-[#f7d65e] mx-auto transition-all duration-1000 ${
                whyChooseRef.isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
              }`}
              style={{ transitionDelay: '0.3s' }}
            ></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: 'Boutique Developer',
                desc: 'Personalized attention to every project and client',
                image: 'https://www.1digitalagency.com/wp-content/uploads/2024/04/dev-casestudy-bg-scaled.webp',
              },
              {
                icon: CheckCircle,
                title: 'In-House Construction',
                desc: 'Complete control over quality and timelines',
                image: 'https://5.imimg.com/data5/YM/II/LU/SELLER-34490582/house-construction-work-500x500.jpg',
              },
              {
                icon: TrendingUp,
                title: 'Smart Planning',
                desc: 'Strategic site selection and future-ready designs',
                image: houseDesignImg,
              },
              {
                icon: Star,
                title: 'Premium Materials',
                desc: 'Handpicked materials from trusted global brands',
                image: houseMaterialImg,
              },
              {
                icon: CheckCircle,
                title: 'Modern Aesthetic',
                desc: 'Contemporary design that stands the test of time',
                image: modernElevationImg,
              },
              {
                icon: Clock,
                title: 'On-Time Delivery',
                desc: 'Proven track record of delivering on schedule',
                image: constructionWaitImg,
              },
            ].map((item, index) => (
              <div
                key={index}
                className={`bg-white p-8 hover:shadow-xl transition-all duration-500 border border-gray-100 ${
                  whyChooseRef.isVisible
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-20 scale-95'
                }`}
                style={{ transitionDelay: `${0.2 + index * 0.1}s` }}
              >
                <div className="relative h-40 mb-6 overflow-hidden group">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <item.icon
                  className={`w-12 h-12 text-[#f7d65e] mb-4 transition-all duration-700 ${
                    whyChooseRef.isVisible ? 'rotate-0 scale-100' : 'rotate-180 scale-0'
                  }`}
                  style={{ transitionDelay: `${0.4 + index * 0.1}s` }}
                  strokeWidth={1.5}
                />
                <h3 className="text-2xl font-normal mb-3">{item.title}</h3>
                <p className="text-gray-600 font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-32 bg-gradient-to-b from-white via-[#fafafa] to-white relative overflow-hidden" ref={teamRef.ref}>
        {/* Animated Background Elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#f7d65e]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#faae35]/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#f7d65e]/3 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Header Section */}
          <div
            className={`text-center mb-20 transition-all duration-1000 ${
              teamRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="inline-block mb-4">
              <span className="text-sm font-light text-[#faae35] uppercase tracking-wider relative">
                Leadership Excellence
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#faae35] to-transparent"></span>
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-light mb-8 relative">
              Our <span className="font-normal">Team</span>
              <div
                className={`absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-[#f7d65e] to-transparent transition-all duration-1000 ${
                  teamRef.isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                }`}
                style={{ transitionDelay: '0.3s' }}
              ></div>
            </h2>
            <p
              className={`text-xl md:text-2xl text-gray-600 font-light max-w-3xl mx-auto leading-relaxed mt-12 transition-all duration-1000 ${
                teamRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
              style={{ transitionDelay: '0.5s' }}
            >
              Meet the visionary leaders and experienced professionals who bring decades of expertise to every project
            </p>
          </div>

          {/* Team Members Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 lg:gap-12">
            {[
              {
                name: 'MEHAR SINGH',
                image: meharSinghImg,
                bio: 'Over 25 years of experience in the real estate and construction sector. Graduated with a B.A. from MD University Rohtak in 1987. Started professional career as a draftsman and went on to start a business with the construction of 13 Maharish Vidyamandir Schools all over India in 1992 & started real estate business in 2001.',
                experience: '25+ Years',
                icon: Building2,
                highlight: 'Founder & Visionary',
              },
              {
                name: 'SAGAR JANGHU',
                image: sagarJanghuImg,
                bio: 'Graduated with an MBA from ESADE Business School (Spain) in 2018. Previously worked as an investment banking analyst with JP Morgan (Mumbai) and as a business analyst with ZS Associates (Gurugram). Well experienced in real estate investments and analysis.',
                experience: 'MBA, ESADE',
                icon: GraduationCap,
                highlight: 'Strategic Leader',
              },
              {
                name: 'PRATIBHA MALIK',
                image: pratibhaImg,
                bio: 'Principal Designer with extensive experience in creating visionary architectural representations. Dedicated to blending modern design principles with timeless elegance.',
                experience: 'Principal Designer',
                icon: DraftingCompass,
                highlight: 'Design Expert',
              },
            ].map((member, index) => {
              return (
                <div
                  key={index}
                  className={`group relative transition-all duration-1000 ${
                    teamRef.isVisible
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-20 scale-95'
                  }`}
                  style={{ transitionDelay: `${0.3 + index * 0.2}s` }}
                >
                  {/* Main Card */}
                  <div className="relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-700 border border-gray-100 group-hover:border-[#f7d65e]/50 h-full flex flex-col">
                    {/* Animated Background Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#f7d65e]/0 via-[#f7d65e]/0 to-[#faae35]/0 group-hover:from-[#f7d65e]/8 group-hover:via-[#f7d65e]/12 group-hover:to-[#faae35]/8 transition-all duration-700"></div>
                    
                    {/* Top Accent Line with Animation */}
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#f7d65e] via-[#faae35] to-[#f7d65e] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
                    
                    {/* Highlight Badge */}
                    <div className="absolute top-6 right-6 z-20 bg-gradient-to-r from-[#f7d65e] to-[#faae35] text-black px-4 py-2 rounded-full text-xs font-light uppercase tracking-wider transform rotate-12 group-hover:rotate-0 transition-transform duration-500 shadow-lg opacity-0 group-hover:opacity-100">
                      {member.highlight}
                    </div>
                    
                    {/* Circular Image Container with Creative Effects */}
                    <div className="relative flex items-center justify-center py-12 px-8">
                      {/* Decorative Background Circles */}
                      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-64 h-64 bg-[#f7d65e]/10 rounded-full blur-2xl group-hover:bg-[#f7d65e]/20 transition-all duration-700"></div>
                      <div className="absolute bottom-8 right-1/4 w-48 h-48 bg-[#faae35]/10 rounded-full blur-xl group-hover:bg-[#faae35]/20 transition-all duration-700"></div>
                      
                      {/* Circular Image with Frame Effect */}
                      <div className="relative z-10">
                        {/* Outer Ring */}
                        <div className="absolute inset-0 rounded-full border-4 border-[#f7d65e]/30 transition-all duration-700 transform scale-100"></div>
                        
                        {/* Image Circle */}
                        <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden shadow-2xl transition-all duration-700 ring-4 ring-white">
                          <img
                            src={member.image}
                            alt={member.name}
                            className="w-full h-full object-cover object-center transition-transform duration-700"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="relative p-8 flex-grow flex flex-col">
                      {/* Name with Decorative Underline */}
                      <div className="mb-4">
                        <h3 className="text-2xl md:text-3xl font-normal text-center group-hover:text-[#faae35] transition-colors duration-300 mb-2">
                          {member.name}
                        </h3>
                        <div className="flex items-center justify-center space-x-2 mb-3">
                          <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-[#f7d65e] to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                          <span className="text-sm text-[#faae35] font-light">{member.experience}</span>
                          <div className="w-12 h-0.5 bg-gradient-to-r from-[#f7d65e] via-transparent to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" style={{ transitionDelay: '0.1s' }}></div>
                        </div>
                      </div>
                      
                      {/* Bio Text */}
                      <p className="text-gray-600 font-light leading-relaxed text-sm md:text-base text-center flex-grow mb-6">
                        {member.bio}
                      </p>
                      
                      {/* Decorative Bottom Element */}
                      <div className="flex justify-center">
                        <div className="flex items-center space-x-2">
                          <div className="w-10 h-0.5 bg-[#f7d65e] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                          <div className="w-2 h-2 bg-[#f7d65e] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform scale-0 group-hover:scale-100"></div>
                          <div className="w-10 h-0.5 bg-[#f7d65e] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" style={{ transitionDelay: '0.1s' }}></div>
                        </div>
                      </div>
                    </div>

                    {/* Corner Accents */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#f7d65e] to-[#faae35] opacity-0 group-hover:opacity-10 transform translate-x-12 -translate-y-12 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-700 rounded-bl-full"></div>
                    <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-[#faae35] to-[#f7d65e] opacity-0 group-hover:opacity-10 transform -translate-x-10 translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-700 rounded-tr-full"></div>
                    
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-black text-white" ref={achievementsRef.ref}>
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              achievementsRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              Our <span className="font-normal text-[#f7d65e]">Achievements</span>
            </h2>
            <div
              className={`w-24 h-px bg-[#f7d65e] mx-auto transition-all duration-1000 ${
                achievementsRef.isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
              }`}
              style={{ transitionDelay: '0.3s' }}
            ></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <div
              className={`text-center transition-all duration-1000 ${
                achievementsRef.isVisible
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-20 scale-95'
              }`}
              style={{ transitionDelay: '0.2s' }}
            >
              <div className="text-6xl font-light text-[#f7d65e] mb-2">{yearsCount.count}</div>
              <div className="text-gray-400 font-light">Years of Expertise</div>
            </div>
            <div
              className={`text-center transition-all duration-1000 ${
                achievementsRef.isVisible
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-20 scale-95'
              }`}
              style={{ transitionDelay: '0.4s' }}
            >
              <div className="text-6xl font-light text-[#f7d65e] mb-2">{projectsCount.count}</div>
              <div className="text-gray-400 font-light">Delivered Projects</div>
            </div>
            <div
              className={`text-center transition-all duration-1000 ${
                achievementsRef.isVisible
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-20 scale-95'
              }`}
              style={{ transitionDelay: '0.6s' }}
            >
              <div className="text-6xl font-light text-[#f7d65e] mb-2">{familiesCount.count}</div>
              <div className="text-gray-400 font-light">Families Served</div>
            </div>
            <div
              className={`text-center transition-all duration-1000 ${
                achievementsRef.isVisible
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-20 scale-95'
              }`}
              style={{ transitionDelay: '0.8s' }}
            >
              <div className="text-6xl font-light text-[#f7d65e] mb-2">{sqftCount.count}</div>
              <div className="text-gray-400 font-light">Sq Ft Crafted</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-white" ref={testimonialsRef.ref}>
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={`text-center mb-16 transition-all duration-1000 ${
              testimonialsRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              What Our <span className="font-normal">Clients Say</span>
            </h2>
            <div
              className={`w-24 h-px bg-[#f7d65e] mx-auto transition-all duration-1000 ${
                testimonialsRef.isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
              }`}
              style={{ transitionDelay: '0.3s' }}
            ></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Rajesh Sharma',
                role: 'Homeowner, The Meridian',
                image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
                quote:
                  'SYS Developers transformed our vision into reality. The attention to detail and quality of construction exceeded all expectations.',
              },
              {
                name: 'Priya Mehta',
                role: 'Investor, Skyline Heights',
                image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
                quote:
                  'Working with SYS was a pleasure. Their transparency and commitment to timelines made the entire process stress-free.',
              },
              {
                name: 'Amit Verma',
                role: 'Resident, Ivory Towers',
                image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400',
                quote:
                  "The craftsmanship is evident in every corner. It's not just a house, it's a masterpiece we're proud to call home.",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className={`bg-[#fafafa] p-8 border border-gray-200 transition-all duration-1000 hover:shadow-xl ${
                  testimonialsRef.isVisible
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-20 scale-95'
                }`}
                style={{ transitionDelay: `${0.2 + index * 0.2}s` }}
              >
                <div className="flex items-center mb-6">
                  <div
                    className={`w-16 h-16 rounded-full overflow-hidden mr-4 transition-all duration-700 ${
                      testimonialsRef.isVisible ? 'scale-100 rotate-0' : 'scale-0 rotate-180'
                    }`}
                    style={{ transitionDelay: `${0.4 + index * 0.2}s` }}
                  >
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                      className="w-full h-full object-cover"
                  />
                  </div>
                  <div>
                    <div className="font-normal text-lg">{testimonial.name}</div>
                    <div className="text-sm text-gray-600 font-light">{testimonial.role}</div>
                  </div>
                </div>
                <p className="text-gray-700 font-light leading-relaxed italic">"{testimonial.quote}"</p>
                <div className="flex mt-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-5 h-5 text-[#f7d65e] fill-current transition-all duration-500 ${
                        testimonialsRef.isVisible
                          ? 'opacity-100 scale-100'
                          : 'opacity-0 scale-0'
                      }`}
                      style={{ transitionDelay: `${0.6 + index * 0.2 + star * 0.1}s` }}
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-gradient-to-r from-[#f7d65e] to-[#faae35]" ref={ctaRef.ref}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2
            className={`text-4xl md:text-5xl font-light text-black mb-6 transition-all duration-1000 ${
              ctaRef.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'
            }`}
          >
            Begin Your Luxury Living <span className="font-normal">Journey</span>
          </h2>
          <p
            className={`text-xl text-black/80 font-light mb-8 transition-all duration-1000 ${
              ctaRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
            style={{ transitionDelay: '0.3s' }}
          >
            Discover how we can bring your dream residence to life with unmatched quality and elegance
          </p>
          <Link
            to="/contact"
            className={`inline-block px-10 py-4 bg-black text-white font-light hover:bg-white hover:text-black border-2 border-black transition-all duration-500 hover:scale-110 ${
              ctaRef.isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'
            }`}
            style={{ transitionDelay: '0.5s' }}
          >
            Schedule a Private Visit
          </Link>
        </div>
      </section>
    </div>
  );
}

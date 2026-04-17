import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import logoImage from '../../assets/images/sys-developers-logo.webp';

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <img
                src={logoImage}
                alt="SYS Developers Logo"
                className="h-16 md:h-20 w-auto object-contain brightness-0 invert opacity-90 hover:opacity-100 transition-opacity"
                loading="lazy"
              />
            </div>
            <p className="text-gray-400 font-light leading-relaxed text-base tracking-wide max-w-xs">
              Crafting bespoke luxury residences for modern living across Gurugram.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-normal mb-8 text-[#f7d65e] uppercase tracking-[0.2em]">Quick Links</h3>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Projects', 'Gallery', 'Contact'].map((link) => (
                <li key={link}>
                  <Link 
                    to={link === 'Home' ? '/' : `/${link.toLowerCase().replace(' ', '')}`} 
                    className="text-gray-400 hover:text-[#f7d65e] transition-all duration-300 font-light text-sm tracking-wide"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-normal mb-8 text-[#f7d65e] uppercase tracking-[0.2em]">Contact Info</h3>
            <ul className="space-y-6">
              <li className="flex items-start space-x-3 group">
                <MapPin className="w-4 h-4 text-[#faae35] flex-shrink-0 mt-1 transition-transform group-hover:scale-110" strokeWidth={1.5} />
                <span className="text-gray-400 font-light text-sm leading-relaxed">SYS Developers Head Office <br /> Plot No. 585, Golf Course Road,<br /> Sector 43, Gurugram, Haryana <br />122003, India</span>
              </li>
              <li className="flex items-center space-x-3 group">
                <Phone className="w-4 h-4 text-[#faae35] group-hover:animate-pulse" strokeWidth={1.5} />
                <span className="text-gray-400 font-light text-sm">+91 98113 43475</span>
              </li>
              <li className="flex items-center space-x-3 group">
                <Mail className="w-4 h-4 text-[#faae35] transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                <span className="text-gray-400 font-light text-sm">info@sysdevelopers.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-normal mb-8 text-[#f7d65e] uppercase tracking-[0.2em]">Follow Us</h3>
            <div className="flex space-x-4 mb-10">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-11 h-11 rounded-full border border-gray-800 flex items-center justify-center text-gray-400 hover:border-[#f7d65e] hover:text-[#f7d65e] hover:bg-white/5 transition-all duration-500"
                >
                  <Icon className="w-4 h-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
            <div>
              <Link
                to="/contact"
                className="inline-block px-8 py-3 bg-[#f7d65e] text-black font-light text-sm uppercase tracking-widest hover:bg-white transition-all duration-500"
              >
                Schedule a Visit
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-900">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-gray-600 font-light text-xs tracking-widest uppercase">
              © {new Date().getFullYear()} SYS Developers. All rights reserved. | Crafted with precision & passion.
            </p>
            
            {/* Website Credits */}
            <div className="rounded-full px-4 py-2 border border-gray-800 flex items-center gap-4 bg-white/5">
              <a 
                href="https://fabulousmedia.in" 
                target="_blank" 
                rel="noopener noreferrer"
                className="opacity-40 hover:opacity-100 transition-opacity flex items-center justify-center hover:scale-110 transform duration-300"
                aria-label="FabulousMedia"
              >
                <img 
                  src="https://play.fabulousmedia.in/sitecredit/images/fabulousmedia.svg" 
                  alt="FabulousMedia" 
                  className="h-3 w-auto invert"
                />
              </a>
              <div className="h-3 w-px bg-gray-800"></div>
              <a 
                href="https://gocommercially.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="opacity-40 hover:opacity-100 transition-opacity flex items-center justify-center hover:scale-110 transform duration-300"
                aria-label="GoCommercially"
              >
                <img 
                  src="https://play.fabulousmedia.in/sitecredit/images/gocommercially.svg" 
                  alt="GoCommercially" 
                  className="h-3 w-auto invert"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

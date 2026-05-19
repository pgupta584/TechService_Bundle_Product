import { Link } from 'react-router-dom';
import { Zap, Phone, Mail, MapPin } from 'lucide-react';
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube } from 'react-icons/fa';
import { COMPANY, NAV_LINKS } from '../../lib/constants';

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container-max section-padding !py-12 md:!py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <span className="font-heading font-bold text-lg">{COMPANY.name}</span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed">
              {COMPANY.description}
            </p>
            <div className="flex gap-3">
              {[
                { icon: FaFacebook, href: COMPANY.social.facebook },
                { icon: FaTwitter, href: COMPANY.social.twitter },
                { icon: FaLinkedin, href: COMPANY.social.linkedin },
                { icon: FaInstagram, href: COMPANY.social.instagram },
                { icon: FaYoutube, href: COMPANY.social.youtube },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/70 hover:text-accent text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Our Products</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link to="/products/cables-wires" className="hover:text-accent transition-colors">Cables & Wires</Link></li>
              <li><Link to="/products/switchgears" className="hover:text-accent transition-colors">Switchgears</Link></li>
              <li><Link to="/products/distribution-panels" className="hover:text-accent transition-colors">Distribution Panels</Link></li>
              <li><Link to="/products/led-lighting" className="hover:text-accent transition-colors">LED Lighting</Link></li>
              <li><Link to="/products/industrial-switches" className="hover:text-accent transition-colors">Industrial Switches</Link></li>
              <li><Link to="/products/conduits-accessories" className="hover:text-accent transition-colors">Conduits & Accessories</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex gap-3 text-sm text-white/70">
                <MapPin size={18} className="text-accent shrink-0 mt-0.5" />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex gap-3 text-sm text-white/70">
                <Phone size={18} className="text-accent shrink-0" />
                <a href={`tel:${COMPANY.phone}`} className="hover:text-accent transition-colors">
                  {COMPANY.phone}
                </a>
              </li>
              <li className="flex gap-3 text-sm text-white/70">
                <Mail size={18} className="text-accent shrink-0" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-accent transition-colors">
                  {COMPANY.email}
                </a>
              </li>
            </ul>
            <p className="text-xs text-white/50 mt-4">{COMPANY.businessHours}</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-max px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <p>Designed & Developed with ⚡ in India</p>
        </div>
      </div>
    </footer>
  );
}


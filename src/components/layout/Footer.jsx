import { motion } from 'framer-motion';
import { MessageCircle, Mail, Phone, MapPin, Instagram } from 'lucide-react';
import logo from '../../assets/Footer-Logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1F3A] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <motion.div 
              className="flex items-center mb-4"
              whileHover={{ x: 5 }}
            >
              <img 
                src={logo} 
                alt="HDM Tech Studio" 
                className="h-10 w-auto"
              />
            </motion.div>
            <p className="text-gray-400 mb-6 max-w-sm">
              Smart websites for growing businesses. We build modern business websites that help brands look professional and generate better enquiries.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://instagram.com/hdmtechstudio" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#102B6A] transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://wa.me/917441190244"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#102B6A] transition-colors"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Services', 'Portfolio', 'Pricing', 'Contact'].map((item) => (
                <li key={item}>
                  <a 
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-2">
              {[
                'Business Websites',
                'Landing Pages',
                'WhatsApp Integration',
                'Lead Forms',
                'Booking Systems',
                'Admin Dashboards'
              ].map((item) => (
                <li key={item}>
                  <span className="text-gray-400">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-wrap justify-center gap-6 text-gray-400 text-sm">
              <span className="flex items-center gap-2">
                <Phone size={16} /> +91 7441190244
              </span>
              <span className="flex items-center gap-2">
                <Mail size={16} /> parmanand.kush07@gmail.com
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={16} /> Indore
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              © {currentYear} HDM Tech Studio. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
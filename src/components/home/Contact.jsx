import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Instagram, MessageCircle } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

const Contact = () => {
  const contactInfo = [
    { icon: Phone, label: "Phone", value: "+91 7441190244", href: "tel:917441190244" },
    { icon: Mail, label: "Email", value: "parmanand.kush07@gmail.com", href: "mailto:parmanand.kush07@gmail.com" },
    { icon: MapPin, label: "Location", value: "Indore, Madhya Pradesh", href: null },
    { icon: Instagram, label: "Instagram", value: "@hdmtechstudio", href: "https://instagram.com/hdmtechstudio" }
  ];

  return (
    <section id="contact" className="py-20 bg-[#F5F7FC]">
      <Container>
        <SectionHeading 
          title="Get In Touch"
          subtitle="Contact Us"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-[#102B6A] rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-2xl">PK</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#102B6A]">Parmanand Kushwah</h3>
                  <p className="text-gray-600">Founder, HDM Tech Studio</p>
                </div>
              </div>

              <p className="text-gray-600 mb-8 leading-relaxed">
                Hello! I'm the founder of HDM Tech Studio. I help businesses transform their online presence with modern, professional websites. Let's discuss how we can help your business grow.
              </p>

              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href || '#'}
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-[#F5F7FC] transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                    whileHover={{ x: 5 }}
                  >
                    <div className="w-10 h-10 bg-[#DCE8FF] rounded-lg flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-[#102B6A]" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{item.label}</p>
                      <p className="font-semibold text-[#102B6A]">{item.value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>

              <div className="mt-8 flex gap-4">
                <Button 
                  variant="primary"
                  href="https://wa.me/917441190244"
                  icon={MessageCircle}
                >
                  WhatsApp Us
                </Button>
                <Button 
                  variant="secondary"
                  href="mailto:parmanand.kush07@gmail.com"
                  icon={Mail}
                >
                  Send Email
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#DCE8FF] rounded-full opacity-50" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#102B6A]/10 rounded-full" />
              
              {/* Main card */}
              <div className="bg-white rounded-2xl p-8 shadow-xl relative z-10">
                <h3 className="text-2xl font-bold text-[#102B6A] mb-4">
                  Let's Work Together
                </h3>
                <p className="text-gray-600 mb-6">
                  Whether you need a new website or want to improve your existing one, we're here to help. Drop us a message and we'll get back to you within 24 hours.
                </p>
                
                {/* Features list */}
                <ul className="space-y-3 mb-8">
                  {[
                    "Free consultation call",
                    "Custom quotes for all projects",
                    "Dedicated support",
                    "On-time delivery"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-[#102B6A] rounded-full" />
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  variant="primary"
                  className="w-full justify-center"
                  href="https://wa.me/917441190244"
                >
                  Start Your Project
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Contact;
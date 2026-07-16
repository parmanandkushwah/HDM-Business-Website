import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Button from '../common/Button';
import Container from '../common/Container';

const Hero = () => {
  const floatingElements = [
    { text: "Websites", delay: 0 },
    { text: "Lead Systems", delay: 0.2 },
    { text: "WhatsApp", delay: 0.4 }
  ];

  return (
    <section 
      id="home" 
      className="relative min-h-screen bg-gradient-to-br from-white via-[#F5F7FC] to-[#DCE8FF] overflow-hidden pt-20"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Animated gradient blobs */}
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full bg-[#102B6A]/5 blur-3xl"
          style={{ top: '-20%', right: '-10%' }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full bg-[#DCE8FF]/50 blur-3xl"
          style={{ bottom: '-10%', left: '-5%' }}
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.4, 0.6, 0.4]
          }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: 'linear-gradient(#102B6A 1px, transparent 1px), linear-gradient(90deg, #102B6A 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }} 
        />
      </div>

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="w-2 h-2 bg-[#102B6A] rounded-full animate-pulse" />
              <span className="text-sm font-medium text-[#102B6A]">Accepting New Projects</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#102B6A] leading-tight mb-6">
              Smart websites for{' '}
              <span className="relative">
                <span className="relative z-10">growing businesses.</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-[#DCE8FF] -z-10" />
              </span>
            </h1>

            <p className="text-lg text-gray-600 mb-8 max-w-xl leading-relaxed">
              We build modern business websites, landing pages, and lead systems that help brands look professional, build trust, and generate better enquiries.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button 
                variant="primary" 
                size="lg"
                href="https://wa.me/917441190244"
                icon={MessageCircle}
              >
                Get a Free Quote
              </Button>
              <Button 
                variant="secondary" 
                size="lg"
                href="#portfolio"
                icon={ArrowRight}
              >
                View Our Work
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 pt-8 border-t border-gray-200/50">
              <p className="text-sm text-gray-500 mb-4">Trusted by businesses across India</p>
              <div className="flex gap-8">
                {[
                  { label: 'Projects', value: '150+' },
                  { label: 'Clients', value: '100+' },
                  { label: 'Years', value: '3+' }
                ].map((stat, index) => (
                  <motion.div 
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                  >
                    <span className="text-2xl font-bold text-[#102B6A]">{stat.value}</span>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            className="relative hidden lg:block"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              {/* Main laptop mockup */}
              <motion.div
                className="relative z-20"
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 6, repeat: Infinity }}
              >
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-4 shadow-2xl">
                  <div className="bg-white rounded-lg overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop" 
                      alt="Website Preview"
                      className="w-full"
                    />
                  </div>
                  <div className="h-2 bg-gray-700 rounded-b-lg" />
                </div>
              </motion.div>

              {/* Phone mockup */}
              <motion.div
                className="absolute -bottom-10 -left-10 z-30"
                animate={{ y: [15, -5, 15] }}
                transition={{ duration: 5, repeat: Infinity }}
              >
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-2 shadow-2xl w-40">
                  <div className="bg-white rounded-xl overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=150&h=300&fit=crop" 
                      alt="Mobile View"
                      className="w-full"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Floating cards */}
              {floatingElements.map((item, index) => (
                <motion.div
                  key={item.text}
                  className={`absolute bg-white rounded-xl shadow-xl p-4 z-40 ${
                    index === 0 ? '-top-10 -right-10' :
                    index === 1 ? 'top-1/2 -right-20' :
                    'bottom-10 right-0'
                  }`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    y: [0, -10, 0]
                  }}
                  transition={{ 
                    delay: item.delay,
                    duration: 0.5,
                    y: { duration: 3 + index * 0.5, repeat: Infinity }
                  }}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-[#102B6A] rounded-full" />
                    <span className="font-semibold text-[#102B6A] text-sm">{item.text}</span>
                  </div>
                </motion.div>
              ))}

              {/* Gradient border effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#102B6A] to-[#DCE8FF] rounded-3xl -z-10 blur-xl opacity-30" />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
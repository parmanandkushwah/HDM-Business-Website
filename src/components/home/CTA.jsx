import { motion } from 'framer-motion';
import { MessageCircle, FileText } from 'lucide-react';
import Container from '../common/Container';
import Button from '../common/Button';

const CTA = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-[#102B6A] to-[#0B1F3A] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0"
          style={{ 
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      {/* Glowing Orbs */}
      <motion.div
        className="absolute w-96 h-96 bg-white/5 rounded-full blur-3xl"
        style={{ top: '-20%', right: '-10%' }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-64 h-64 bg-[#DCE8FF]/10 rounded-full blur-3xl"
        style={{ bottom: '-10%', left: '-5%' }}
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.4, 0.6, 0.4]
        }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <Container className="relative z-10">
        <motion.div 
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            A better website for a better business presence
          </h2>
          
          <p className="text-lg text-white/80 mb-10 leading-relaxed">
            Ready to transform your online presence? Let's build a website that helps your business grow. Get in touch with us today for a free consultation.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              variant="accent"
              size="lg"
              href="https://wa.me/917441190244"
              icon={MessageCircle}
            >
              WhatsApp Us
            </Button>
            <Button 
              variant="secondary"
              size="lg"
              href="#contact"
              icon={FileText}
            >
              Request a Quote
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default CTA;
import { motion } from 'framer-motion';
import { services } from '../../data/services';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <Container>
        <SectionHeading 
          title="Our Services"
          subtitle="What We Offer"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="group bg-white rounded-2xl p-8 border border-gray-100 hover:border-[#DCE8FF] hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
            >
              <motion.div 
                className="w-16 h-16 bg-[#DCE8FF] rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#102B6A] transition-colors duration-300"
                whileHover={{ rotate: 5 }}
              >
                <service.icon className="w-8 h-8 text-[#102B6A] group-hover:text-white transition-colors duration-300" />
              </motion.div>

              <h3 className="text-xl font-bold text-[#102B6A] mb-3">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>

              <motion.div 
                className="mt-4 flex items-center text-[#102B6A] font-medium opacity-0 group-hover:opacity-100 transition-opacity"
                initial={{ x: -10 }}
                whileHover={{ x: 0 }}
              >
                <span>Learn more</span>
                <svg 
                  className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Services;
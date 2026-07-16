import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { portfolioItems } from '../../data/portfolio';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 bg-white">
      <Container>
        <SectionHeading 
          title="Our Work"
          subtitle="Recent Projects"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#DCE8FF] hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              whileHover={{ y: -10 }}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden h-64">
                <motion.img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102B6A]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-xs font-medium text-[#102B6A]">{item.category}</span>
                </div>

                {/* Hover overlay */}
                <motion.div 
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <motion.div 
                    className="w-16 h-16 bg-white rounded-full flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 45 }}
                  >
                    <ArrowUpRight className="w-8 h-8 text-[#102B6A]" />
                  </motion.div>
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#102B6A] mb-2 group-hover:text-[#102B6A]/80 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <a 
            href="#contact"
            className="inline-flex items-center text-[#102B6A] font-semibold hover:underline"
          >
            View More Projects
            <ArrowUpRight className="ml-2 w-5 h-5" />
          </a>
        </motion.div>
      </Container>
    </section>
  );
};

export default Portfolio;
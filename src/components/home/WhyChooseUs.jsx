import { motion } from 'framer-motion';
import { Smartphone, Users, Zap, TrendingUp, Award, Clock } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

const features = [
  {
    icon: Smartphone,
    title: "Mobile-Friendly",
    description: "Your website will work perfectly on all devices - phones, tablets, and desktops."
  },
  {
    icon: Users,
    title: "Business-Focused",
    description: "Every element is designed to help your business convert visitors into customers."
  },
  {
    icon: TrendingUp,
    title: "Better Trust",
    description: "A professional website builds credibility and makes customers trust your brand."
  },
  {
    icon: Zap,
    title: "Faster Enquiries",
    description: "Streamlined lead capture with WhatsApp integration ensures quick response times."
  },
  {
    icon: Award,
    title: "Professional Look",
    description: "Premium design that matches industry standards and elevates your brand image."
  },
  {
    icon: Clock,
    title: "Quick Delivery",
    description: "Get your website delivered on time without compromising on quality."
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-[#F5F7FC]">
      <Container>
        <SectionHeading 
          title="Why Choose Us"
          subtitle="Benefits"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
            >
              <motion.div 
                className="w-14 h-14 bg-[#102B6A]/10 rounded-xl flex items-center justify-center mb-5"
                whileHover={{ scale: 1.1 }}
              >
                <feature.icon className="w-7 h-7 text-[#102B6A]" />
              </motion.div>

              <h3 className="text-lg font-bold text-[#102B6A] mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-600 mb-6">
            Ready to take your business online? Let's discuss your project.
          </p>
          <motion.a 
            href="https://wa.me/917441190244"
            className="inline-block bg-[#102B6A] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#0B1F3A] transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Start Your Project
          </motion.a>
        </motion.div>
      </Container>
    </section>
  );
};

export default WhyChooseUs;
import { motion } from 'framer-motion';
import { MessageSquare, PenTool, Code, Rocket } from 'lucide-react';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';

const steps = [
  {
    icon: MessageSquare,
    title: "Discussion",
    description: "We start by understanding your business, goals, and requirements through a detailed consultation."
  },
  {
    icon: PenTool,
    title: "Planning",
    description: "Based on your needs, we create a comprehensive plan including design, features, and timeline."
  },
  {
    icon: Code,
    title: "Design & Development",
    description: "Our team builds your website with modern technology, ensuring it looks great and works perfectly."
  },
  {
    icon: Rocket,
    title: "Delivery",
    description: "After thorough testing, we launch your website and provide training to manage it easily."
  }
];

const Process = () => {
  return (
    <section className="py-20 bg-[#F5F7FC]">
      <Container>
        <SectionHeading 
          title="How We Work"
          subtitle="Our Process"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection Line - Desktop Only */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-[#DCE8FF] -translate-y-1/2" />

          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              className="relative z-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
            >
              <div className="bg-white rounded-2xl p-8 text-center hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
                {/* Step Number */}
                <div className="relative inline-block mx-auto mb-6">
                  <motion.div 
                    className="w-20 h-20 bg-[#102B6A] rounded-2xl flex items-center justify-center shadow-lg"
                    whileHover={{ scale: 1.05 }}
                  >
                    <step.icon className="w-10 h-10 text-white" />
                  </motion.div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#DCE8FF] rounded-full flex items-center justify-center">
                    <span className="text-[#102B6A] font-bold text-sm">{index + 1}</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-[#102B6A] mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-600 leading-relaxed text-sm flex-grow">
                  {step.description}
                </p>

                {/* Arrow for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-20">
                    <div className="w-8 h-8 bg-white rounded-full border-2 border-[#DCE8FF] flex items-center justify-center">
                      <svg className="w-4 h-4 text-[#102B6A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-600 mb-4">
            Let's start building your project today
          </p>
          <motion.a 
            href="https://wa.me/917441190244"
            className="inline-block bg-[#102B6A] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#0B1F3A] transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            Start Conversation
          </motion.a>
        </motion.div>
      </Container>
    </section>
  );
};

export default Process;
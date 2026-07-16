import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { pricingPlans } from '../../data/pricing';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import Button from '../common/Button';

const Pricing = () => {
  return (
    <section id="pricing" className="py-20 bg-white">
      <Container>
        <SectionHeading 
          title="Pricing Plans"
          subtitle="Choose Your Package"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              className={`relative bg-white rounded-2xl ${
                plan.highlighted 
                  ? 'border-2 border-[#102B6A] shadow-2xl scale-105 lg:scale-110' 
                  : 'border border-gray-200 hover:border-[#DCE8FF] hover:shadow-xl'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              {/* Popular Badge */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-[#102B6A] text-white text-sm font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className={`p-8 ${plan.highlighted ? 'pt-12' : ''}`}>
                <h3 className="text-xl font-bold text-[#102B6A] mb-2">
                  {plan.name}
                </h3>
                
                <div className="flex items-baseline mb-4">
                  <span className="text-4xl font-bold text-[#102B6A]">
                    {plan.price}
                  </span>
                </div>
                
                <p className="text-gray-600 text-sm mb-6">
                  {plan.description}
                </p>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                        plan.highlighted ? 'bg-[#102B6A]' : 'bg-[#DCE8FF]'
                      }`}>
                        <Check className={`w-3 h-3 ${plan.highlighted ? 'text-white' : 'text-[#102B6A]'}`} />
                      </div>
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  variant={plan.highlighted ? 'primary' : 'secondary'}
                  className="w-full justify-center"
                  href="https://wa.me/917441190244"
                >
                  Choose {plan.name}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p 
          className="mt-12 text-center text-gray-500 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          *Prices may vary based on project requirements. Contact us for a custom quote.
        </motion.p>
      </Container>
    </section>
  );
};

export default Pricing;
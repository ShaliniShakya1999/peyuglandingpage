import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

const faqs = [
  {
    q: "Is PeYug secure and RBI compliant?",
    a: "Yes, PeYug operates in strict adherence to RBI guidelines. We use bank-grade 256-bit encryption and PCI-DSS compliant infrastructure to ensure your money and data are 100% secure."
  },
  {
    q: "How does the cashback system work?",
    a: "Every time you make a payment above ₹50 to a merchant or friend, you receive a scratch card. These cards contain guaranteed real cash that gets deposited directly to your bank account."
  },
  {
    q: "When do I get my referral income?",
    a: "Referral income is credited instantly. The moment your invited friend completes their first UPI transaction on PeYug, a flat commission of ₹150 is sent directly to your linked bank account."
  },
  {
    q: "Are there any hidden fees?",
    a: "No! PeYug is completely free for users. There are no wallet maintenance charges, no transaction fees for UPI transfers, and no hidden costs whatsoever."
  },
  {
    q: "How do I withdraw my rewards?",
    a: "You don't need to manually withdraw rewards. All cashback and referral earnings are automatically settled into your primary linked bank account within seconds."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-[#12142B]/30 border-y border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">Frequently Asked <span className="text-gradient">Questions</span></h2>
          <p className="text-gray-400 text-lg">
            Got questions? We've got answers.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className="glass-card rounded-2xl border border-white/10 overflow-hidden transition-all duration-300"
              >
                <button
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="font-bold text-white pr-8">{faq.q}</span>
                  <div className={cn(
                    "w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 transition-transform duration-300",
                    isOpen ? "rotate-180 bg-accent-violet/20 text-accent-violet" : "text-gray-400"
                  )}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

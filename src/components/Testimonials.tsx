import React from 'react';
import { Star } from 'lucide-react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Vikram Singh",
    role: "Small Business Owner",
    content: "PeYug is the fastest UPI app I've ever used. The zero failure rate has saved me so much time at my shop, and the audio alerts are instant.",
    initials: "VS",
    color: "from-accent-violet to-accent-blue"
  },
  {
    name: "Priya Sharma",
    role: "College Student",
    content: "The referral program is actually real! I invited 15 friends from my class and earned over ₹2000 instantly in my bank account. Best app ever.",
    initials: "PS",
    color: "from-accent-cyan to-accent-green"
  },
  {
    name: "Amit Patel",
    role: "Freelancer",
    content: "I love the clean UI and the fact that there are no annoying ads. The cashback rewards are actual cash, not useless coupons like other apps.",
    initials: "AP",
    color: "from-accent-pink to-accent-violet"
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-[#090A15]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-6">Loved by <span className="text-gradient">Millions</span></h2>
          <p className="text-gray-400 text-lg">
            Don't just take our word for it. See what our community has to say.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card rounded-3xl p-8 border-t border-l border-white/10"
            >
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <p className="text-gray-300 mb-8 leading-relaxed italic">
                "{t.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center font-bold text-white text-lg`}>
                  {t.initials}
                </div>
                <div>
                  <h4 className="text-white font-bold">{t.name}</h4>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

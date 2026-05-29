import React from 'react';
import { Zap, QrCode, Gift, Share2, Landmark, ShieldCheck, Wallet, Bell } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  { title: 'Instant UPI Payments', description: 'Send and receive money instantly across any bank account with zero wait time.', icon: Zap },
  { title: 'Scan & Pay QR', description: 'Universal QR scanner works at any merchant, grocery store, or fuel station.', icon: QrCode },
  { title: 'Cashback Rewards', description: 'Earn guaranteed scratch cards and real cash on every eligible transaction.', icon: Gift },
  { title: 'Referral Income', description: 'Invite friends and earn flat commission directly to your bank account.', icon: Share2 },
  { title: 'Loan Services', description: 'Get instant pre-approved personal loans with minimum documentation.', icon: Landmark },
  { title: 'Secure Transactions', description: 'Bank-grade encryption and biometric authentication for every payment.', icon: ShieldCheck },
  { title: 'Smart Wallet', description: 'Add money to your wallet for 1-tap checkout without bank server delays.', icon: Wallet },
  { title: 'Real-Time Notifications', description: 'Stay updated with instant push alerts for all your financial activities.', icon: Bell },
];

const Features = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-6">A Complete <span className="text-gradient">Financial Hub</span></h2>
          <p className="text-gray-400 text-lg">
            PeYug brings all your payment needs into one seamless, fast, and highly rewarding application.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card glass-card-hover rounded-3xl p-6 group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-violet/20 to-accent-cyan/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-7 h-7 text-accent-cyan group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-accent-cyan transition-colors">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

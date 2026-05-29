import React from 'react';
import { ShieldCheck, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#090A15] border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-violet to-accent-cyan flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">
                Pe<span className="text-accent-cyan">Yug</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm mb-6 max-w-sm leading-relaxed">
              The new era of digital payment. Seamless, secure, and rewarding financial services built for modern India.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'Facebook', 'Instagram', 'LinkedIn'].map((platform, i) => (
                <a key={i} href="#" className="text-xs font-bold px-3 py-2 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all border border-white/5">
                  {platform}
                </a>
              ))}
            </div>
          </div>
          
          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Products</h4>
            <ul className="space-y-4">
              {['UPI Payments', 'Smart Wallet', 'Personal Loans', 'Cashback Rewards', 'Refer & Earn'].map((item, i) => (
                <li key={i}>
                  <a href="#" className="text-gray-400 hover:text-accent-cyan transition-colors text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Careers', 'Blog', 'Press', 'Contact'].map((item, i) => (
                <li key={i}>
                  <a href="#" className="text-gray-400 hover:text-accent-cyan transition-colors text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-4">
              {['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Security Info', 'Grievance Officer'].map((item, i) => (
                <li key={i}>
                  <a href="#" className="text-gray-400 hover:text-accent-cyan transition-colors text-sm">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} PeYug Financial Services Pvt. Ltd. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

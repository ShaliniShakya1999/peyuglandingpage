import React, { useState } from 'react';
import { IndianRupee, Users, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const ReferralEarnings = () => {
  const [friends, setFriends] = useState(10);
  const earningsPerFriend = 150;

  return (
    <section id="referral" className="py-24 relative overflow-hidden bg-[#12142B]">
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-accent-cyan/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Turn your network into <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-green to-accent-cyan">Net Worth</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              PeYug offers the highest paying referral program in the market. Earn guaranteed flat commission for every successful friend you invite.
            </p>
            
            <div className="space-y-6 mb-8">
              {[
                { step: '1', title: 'Share your link', desc: 'Send your unique referral link to friends.' },
                { step: '2', title: 'Friend signs up', desc: 'They install PeYug and complete verification.' },
                { step: '3', title: 'Earn instant cash', desc: 'Get money credited directly to your bank.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-accent-cyan shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">{item.title}</h4>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="px-8 py-4 bg-white text-[#090A15] rounded-xl font-bold hover:bg-gray-200 transition-colors inline-flex items-center gap-2">
              Start Referring Now <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Right Content - Calculator */}
          <div className="glass-card rounded-[2.5rem] p-8 md:p-12 border-accent-cyan/20 relative">
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent-cyan blur-3xl opacity-30" />
            
            <div className="text-center mb-10">
              <h3 className="text-2xl font-bold mb-2">Earnings Calculator</h3>
              <p className="text-gray-400 text-sm">See how much you could earn</p>
            </div>
            
            <div className="mb-10">
              <div className="flex justify-between items-center mb-4">
                <label className="text-gray-300 font-medium flex items-center gap-2">
                  <Users className="w-5 h-5 text-accent-cyan" /> Friends Invited
                </label>
                <span className="text-2xl font-bold text-white">{friends}</span>
              </div>
              
              <input
                type="range"
                min="1"
                max="100"
                value={friends}
                onChange={(e) => setFriends(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-accent-cyan"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>1</span>
                <span>100+</span>
              </div>
            </div>
            
            <div className="p-6 bg-[#090A15] rounded-2xl border border-white/10 text-center">
              <p className="text-gray-400 mb-2">Estimated Earnings</p>
              <div className="flex items-center justify-center text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-green to-accent-cyan">
                <IndianRupee className="w-10 h-10 text-accent-green" />
                {(friends * earningsPerFriend).toLocaleString()}
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default ReferralEarnings;

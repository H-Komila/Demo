import React from 'react';
import { ShieldCheck } from 'lucide-react';

const TrustSection = () => {
  return (
    <section className="py-24 bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Built on trust. <br/> Designed for you.</h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed max-w-lg">
              Whether you are looking for a pre-made sofa, need someone to assemble it, or want a custom kitchen designed from scratch, bittada connects you with the right products and certified professionals.
            </p>
            
            <ul className="space-y-6 mb-10">
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-white/10 p-2 rounded-full text-success">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-white">Verified Professionals</h4>
                  <p className="text-gray-400 text-sm mt-1">Every master is vetted and reviewed by our community.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-1 bg-white/10 p-2 rounded-full text-success">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg text-white">Secure Transactions</h4>
                  <p className="text-gray-400 text-sm mt-1">Safe payments and guaranteed project completion.</p>
                </div>
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="inline-flex items-center justify-center px-6 py-3 rounded-md font-medium bg-accent text-white hover:bg-accent-hover transition-colors">
                Find a Pro
              </button>
              <button className="inline-flex items-center justify-center px-6 py-3 rounded-md font-medium bg-white/10 hover:bg-white/20 text-white border border-transparent transition-colors">
                Join as a Professional
              </button>
            </div>
          </div>
          
          <div className="bg-white/5 p-8 md:p-12 rounded-3xl border border-white/10 relative overflow-hidden backdrop-blur-sm">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full filter blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            
            <h3 className="text-2xl font-bold mb-8 text-white">How it works</h3>
            
            <div className="space-y-8 relative z-10">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center font-bold text-lg shrink-0 shadow-lg">1</div>
                <div>
                  <h4 className="font-semibold text-xl text-white">Describe your needs</h4>
                  <p className="text-gray-400 text-base mt-2">Browse our directory or post a request for a custom project.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center font-bold text-lg shrink-0 shadow-lg">2</div>
                <div>
                  <h4 className="font-semibold text-xl text-white">Get matched</h4>
                  <p className="text-gray-400 text-base mt-2">Receive offers from verified masters and compare portfolios.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center font-bold text-lg shrink-0 shadow-lg">3</div>
                <div>
                  <h4 className="font-semibold text-xl text-white">Done & Delivered</h4>
                  <p className="text-gray-400 text-base mt-2">Pay securely upon completion and enjoy your new space.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;

import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-gray-300 pt-16 pb-8 border-t-4 border-[#FFC107]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/10">

          {/* Company Brief */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4 tracking-tight">
              Gideons & Sentries<br />
              <span className="text-[#FFC107] text-base font-bold">Construction & Logistics</span>
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Engineering and supply-chain logistics built on solid ground. We deliver heavy-duty precast concrete and structural infrastructure elements throughout East Africa.
            </p>
            <div className="flex space-x-4">
              {/* Simple SVGs for Socials */}
              <a href="#" className="hover:text-[#FFC107] transition-colors p-2 bg-white/5 hover:bg-white/10 rounded-sm text-white">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
              </a>
              <a href="#" className="hover:text-[#FFC107] transition-colors p-2 bg-white/5 hover:bg-white/10 rounded-sm text-white">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22.23 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0zM7.12 20.45H3.56V9h3.56v11.45zM5.34 7.43c-1.14 0-2.06-.92-2.06-2.06 0-1.14.92-2.06 2.06-2.06 1.14 0 2.06.92 2.06 2.06 0 1.14-.92 2.06-2.06 2.06zM20.45 20.45h-3.56v-5.6c0-1.34-.03-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95v5.7H9.33V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29z" /></svg>
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div>
            <h4 className="text-white text-base font-semibold mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link to="/" className="hover:text-[#FFC107] transition-colors">Home Page</Link></li>
              <li><Link to="/products" className="hover:text-[#FFC107] transition-colors">Product Catalog</Link></li>
              <li><Link to="/services" className="hover:text-[#FFC107] transition-colors">Core Services</Link></li>
              <li><Link to="/projects" className="hover:text-[#FFC107] transition-colors">Completed Projects</Link></li>
              <li><Link to="/contact" className="hover:text-[#FFC107] transition-colors">Get in Touch</Link></li>
            </ul>
          </div>

          {/* Specialized Capabilities */}
          <div>
            <h4 className="text-white text-base font-semibold mb-6 uppercase tracking-wider">Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>Structural Precast concrete</li>
              <li>Civil & Infrastructure Design</li>
              <li>Custom Concrete Formwork</li>
              <li>Industrial Supply Logistics</li>
              <li>Road Paving & Kerbstone works</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white text-base font-semibold mb-6 uppercase tracking-wider">Contact Info</h4>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start">
                <svg className="w-5 h-5 mr-3 text-[#FFC107] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <span>KN 4 Ave, Kigali City Centre, Nyarugenge, Kigali, Rwanda</span>
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 mr-3 text-[#FFC107] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                <span>+250 788 671 682</span>
              </li>
              <li className="flex items-center">
                <svg className="w-5 h-5 mr-3 text-[#FFC107] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                <span>gideonsandsentries@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom copyright */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-xs text-gray-500">
          <p>© {currentYear} Gideons & Sentries Construction. All rights reserved.</p>
          <p className="mt-4 sm:mt-0">Built to Last | Kigali, Rwanda</p>
        </div>
      </div>
    </footer>
  );
}

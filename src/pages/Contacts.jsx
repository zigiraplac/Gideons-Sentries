import React, { useState } from 'react';
import precastDrainage from '../assets/precast_drainage.png';

export default function Contacts() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', company: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <div className="bg-[#FFFFFF] min-h-screen">
      
      {/* Header Banner */}
      <section className="relative bg-slate-900 py-20 overflow-hidden">
        {/* Background image overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ backgroundImage: `url(${precastDrainage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-slate-900/90 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight animate-fade-in">
            Contact Our Office & Plant
          </h1>
          <p className="text-gray-300 mt-4 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Get in touch for aggregate testing, customized concrete pressing orders, or infrastructure logistical quotes.
          </p>
        </div>
      </section>

      {/* Main Grid: Form + Info cards */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-1 space-y-8">
            
            <div>
              <h2 className="text-2xl font-bold text-[#F57C00] mb-6">Corporate Office</h2>
              <div className="bg-white p-6 border border-gray-200 rounded-sm shadow-sm">
                <div className="flex items-start">
                  <div className="p-2 bg-gray-50 border border-gray-100 rounded-sm text-[#F57C00] mr-4 shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#F57C00] text-sm uppercase tracking-wider mb-1">HQ Address</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      KN 4 Ave, Kigali City Centre, Nyarugenge District, Kigali, Rwanda
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#F57C00] mb-6">Manufacturing Plant</h2>
              <div className="bg-white p-6 border border-gray-200 rounded-sm shadow-sm">
                <div className="flex items-start">
                  <div className="p-2 bg-gray-50 border border-gray-100 rounded-sm text-[#F57C00] mr-4 shrink-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-[#F57C00] text-sm uppercase tracking-wider mb-1">Curing & Pressing Yard</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Nyabugogo Industrial Area, Gasabo District, Kigali, Rwanda
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#F57C00] mb-6">Direct Lines</h2>
              <div className="bg-white p-6 border border-gray-200 rounded-sm shadow-sm space-y-4">
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-3 text-[#F57C00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                  <span className="text-sm font-semibold text-gray-700">+250 788 000 000</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 mr-3 text-[#F57C00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  <span className="text-sm font-semibold text-gray-700">info@gideons-sentries.com</span>
                </div>
                <div className="flex items-center text-xs text-gray-500 pt-2 border-t border-gray-100">
                  <span>Operating hours: Monday - Friday (08:00 - 17:30 CAT)</span>
                </div>
              </div>
            </div>

          </div>

          {/* Form Column */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 sm:p-10 border border-gray-200 rounded-sm shadow-sm relative">
              
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-[#F57C00]">Submit a Tender Inquiry</h2>
                <p className="text-gray-500 text-sm mt-1 leading-relaxed">
                  Have a design drawing or Bill of Quantities (BOQ)? Fill in the contact form below and attach files or write comments.
                </p>
              </div>

              {submitted ? (
                <div className="bg-green-50 border border-green-200 text-green-800 p-8 rounded-sm text-center animate-fade-in">
                  <svg className="w-12 h-12 text-green-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="font-bold text-lg">Inquiry Received</h3>
                  <p className="text-sm mt-1 text-green-700">
                    Thank you. We have recorded your request and our logistics/materials team will call you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase font-bold text-gray-500 mb-2">Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-250 px-4 py-3 rounded-sm text-sm focus:outline-none focus:bg-white focus:border-[#F57C00]"
                        placeholder="e.g. Alexis Kagame"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase font-bold text-gray-500 mb-2">Email Address</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-250 px-4 py-3 rounded-sm text-sm focus:outline-none focus:bg-white focus:border-[#F57C00]"
                        placeholder="e.g. alexis@kigali.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase font-bold text-gray-500 mb-2">Phone Line (Optional)</label>
                      <input
                        type="text"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-250 px-4 py-3 rounded-sm text-sm focus:outline-none focus:bg-white focus:border-[#F57C00]"
                        placeholder="e.g. +250..."
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase font-bold text-gray-500 mb-2">Company / Developer Name</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-250 px-4 py-3 rounded-sm text-sm focus:outline-none focus:bg-white focus:border-[#F57C00]"
                        placeholder="e.g. Rwanda Roads Ltd"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-bold text-gray-500 mb-2">Subject</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-250 px-4 py-3 rounded-sm text-sm focus:outline-none focus:bg-white focus:border-[#F57C00]"
                      placeholder="e.g. Supply quote request for Kacyiru drainage project"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase font-bold text-gray-500 mb-2">Inquiry / BOQ details</label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-250 px-4 py-3 rounded-sm text-sm focus:outline-none focus:bg-white focus:border-[#F57C00]"
                      placeholder="Type details about aggregate size, quantities, drop locations, and shipping deadlines here..."
                    />
                  </div>

                  <div className="text-right">
                    <button
                      type="submit"
                      className="w-full sm:w-auto bg-[#FFC107] text-gray-900 px-8 py-4 rounded-sm font-semibold hover:bg-[#F57C00] hover:text-white transition-all duration-300 shadow-md uppercase tracking-wider text-xs"
                    >
                      Submit Message
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>
      </section>

      {/* Mock Map Layout Section */}
      <section className="bg-white py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-[#F57C00] mb-6">Our Curing Yard & Factory Area Map</h2>
          
          <div className="relative h-96 bg-slate-900 rounded-sm overflow-hidden flex items-center justify-center border border-gray-200">
            {/* Grid graphic overlay to look like a map */}
            <div className="absolute inset-0 opacity-15 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] [background-size:24px_24px]"></div>
            
            {/* Map Roads / Graphic representation */}
            <div className="absolute w-[60%] h-2 bg-[#FFC107]/40 transform rotate-12 left-0 top-[40%]"></div>
            <div className="absolute w-[80%] h-2 bg-[#FFC107]/40 transform -rotate-45 left-[10%] top-[60%]"></div>
            <div className="absolute w-[90%] h-3 bg-[#FFC107]/50 transform rotate-45 right-0 top-[20%]"></div>
            
            {/* Nyabugogo Pin marker */}
            <div className="relative z-10 bg-white p-5 rounded-sm border border-gray-200 shadow-xl max-w-sm text-center">
              <div className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center font-bold mx-auto mb-2 animate-bounce">
                📍
              </div>
              <h3 className="font-bold text-[#F57C00] text-sm">Gideons & Sentries Plant</h3>
              <p className="text-gray-500 text-xs mt-1">Nyabugogo Industrial Zone (Opposite River Side), Kigali, Rwanda</p>
              <div className="text-xs text-[#F57C00] font-semibold mt-2">
                Coordinates: 1°56'24.8"S 30°02'38.5"E
              </div>
            </div>

            <div className="absolute bottom-4 right-4 bg-white px-3 py-1.5 rounded-sm text-xs text-gray-500 shadow-md">
              Map Representation | Kigali Navigation Grid
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

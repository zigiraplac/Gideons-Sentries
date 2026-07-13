import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProjectShowcase from '../components/ProjectShowcase';

import precastDrainage from '../assets/precast_drainage.png';
import pavingBlocks from '../assets/paving_blocks.png';
import concreteBlocks from '../assets/concrete_blocks.png';

export function Hero() {
  const images = [precastDrainage, pavingBlocks, concreteBlocks];
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="relative bg-slate-900 overflow-hidden min-h-[80vh] flex items-center">
      {/* Background carousel slides */}
      <div className="absolute inset-0 z-0">
        {images.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              idx === currentIdx ? 'opacity-30' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
        {/* Deep mask overlay for high legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 animate-fade-in">
        <div className="max-w-3xl">
          {/* Accent Line */}
          <div className="w-16 h-1 bg-[#FFC107] mb-6"></div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
            Built on the Rock,<br />
            <span className="text-[#FFC107]">Built to Last.</span>
          </h1>
          
          <p className="mt-6 text-lg sm:text-xl text-gray-300 max-w-2xl font-light leading-relaxed">
            Premium precast concrete solutions, structural materials, and industrial supply logistics engineered for Rwanda's modern infrastructure developments.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link to="/products" className="bg-[#FFC107] text-gray-900 text-center px-8 py-3.5 rounded-sm font-semibold hover:bg-[#F57C00] hover:text-white transition-all shadow-md">
              Explore Our Catalog
            </Link>
            <Link to="/projects" className="border-2 border-white text-white text-center px-8 py-3.5 rounded-sm font-semibold hover:bg-white hover:text-[#F57C00] transition-all">
              View Our Projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const statistics = [
    { value: "10+", label: "Years of Heavy Operations" },
    { value: "500K+", label: "Metric Tons Cast & Shipped" },
    { value: "150+", label: "Major Contracts Handled" },
    { value: "100%", label: "Made in Rwanda Production" }
  ];

  const divisions = [
    {
      title: "Precast Concrete Products",
      desc: "Hydraulically pressed kerbstones, hollow blocks, drainage channels, and architectural panels manufactured to international grade load limits.",
      link: "/products"
    },
    {
      title: "Civil Infrastructure & Paving",
      desc: "End-to-end installation for urban pedestrian roads, retaining earth systems, and heavy-capacity industrial yards.",
      link: "/services"
    },
    {
      title: "Logistical Fleets",
      desc: "Our own specialized heavy loader logistics ensure materials reach challenging construction sites across Rwanda right on schedule.",
      link: "/services"
    }
  ];

  return (
    <div className="flex flex-col">
      <Hero />

      {/* Stats Section */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {statistics.map((stat, idx) => (
              <div key={idx} className="p-4 border-r last:border-r-0 border-gray-100">
                <p className="text-4xl lg:text-5xl font-extrabold text-[#F57C00]">{stat.value}</p>
                <p className="text-sm font-medium text-gray-500 mt-2 uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divisions / Introduction */}
      <section className="py-24 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#F57C00] text-sm uppercase tracking-wider font-semibold">Core Divisions</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#F57C00] mt-2">
              Our Integrated Capabilities
            </h2>
            <p className="text-gray-600 mt-4 leading-relaxed font-light">
              Gideons & Sentries leverages state-of-the-art curing systems, rigorous laboratory testing, and vertical fleet integration to execute infrastructure projects with uncompromising speed and quality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {divisions.map((div, idx) => (
              <div key={idx} className="bg-white p-8 border border-gray-150 rounded-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 bg-[#F57C00]/10 text-[#F57C00] flex items-center justify-center rounded-sm font-bold text-lg mb-6">
                    {`0${idx + 1}`}
                  </div>
                  <h3 className="text-xl font-bold text-[#F57C00] mb-3">{div.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{div.desc}</p>
                </div>
                <Link to={div.link} className="text-[#F57C00] hover:text-[#FFC107] font-semibold text-sm inline-flex items-center transition-colors">
                  Learn More
                  <svg className="w-4 h-4 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Showcase */}
      <ProjectShowcase />

      {/* Corporate Accent Banner */}
      <section className="bg-[#F57C00] py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            Need Custom Precast Specifications for Your Tenders?
          </h2>
          <p className="text-gray-300 mt-4 text-base max-w-2xl mx-auto font-light leading-relaxed">
            Our Nyabugogo manufacturing facility handles custom design and production requests for heavy civil, municipal, and commercial developers.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="bg-[#FFC107] text-gray-900 px-8 py-3.5 rounded-sm font-semibold hover:bg-[#F57C00] hover:text-white transition-all shadow-md">
              Request a Custom Quote
            </Link>
            <Link to="/products" className="border border-white text-white px-8 py-3.5 rounded-sm font-semibold hover:bg-white hover:text-[#F57C00] transition-all">
              Browse Standard Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
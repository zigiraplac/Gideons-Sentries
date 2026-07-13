import React from 'react';
import { Link } from 'react-router-dom';
import concreteBlocks from '../assets/concrete_blocks.png';

const servicesList = [
  {
    title: "Structural Precast Manufacturing",
    description: "Highly automated production of high-load civil components. We specialize in prestressed concrete columns, portal frames, box culverts, retaining wall panels, and bespoke architectural concrete molds tailored to unique site profiles.",
    specs: ["Class C30 to C60 Vibrated Mixes", "Hydraulic demoulding controls", "Steam curing for high initial strength", "Bespoke mould woodwork & steel framing"],
    svg: (
      <svg className="w-8 h-8 text-[#F57C00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    )
  },
  {
    title: "Civil Paving & Municipal Roadwork",
    description: "Complete execution of heavy-duty vehicular roads, municipal pedestrianization programs, parking spaces, and urban drainage networks. Our team provides grading, sand-bed laying, precision paver interlocking, and kerb anchoring.",
    specs: ["80mm / 100mm double-T paver layouts", "Heavy municipal storm water drainage channel installs", "Curbstone alignment and concrete backing", "Industrial storage yard paving design"],
    svg: (
      <svg className="w-8 h-8 text-[#F57C00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    )
  },
  {
    title: "Heavy Logistic Fleets & Transport",
    description: "We handle bulk distribution across East Africa. Using our self-owned transport network consisting of high-capacity flatbeds, self-loading boom trucks, and crane lifters, we deliver dense concrete products right to structural footings.",
    specs: ["Delivery tracking across Rwanda", "Self-unloading crane vehicles", "Challenging off-road route management", "Timely shipping matched to construction milestones"],
    svg: (
      <svg className="w-8 h-8 text-[#F57C00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 01-1-1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1" />
      </svg>
    )
  },
  {
    title: "Laboratory Concrete Quality Testing",
    description: "Quality is central to our reputation. Gideons & Sentries operates an in-house laboratory equipped with digital hydraulic compression machines to verify structural concrete specs before elements leave the factory.",
    specs: ["Compressive crush strength verification", "Water absorption rate testing", "Dimensional accuracy checks (+/- 2mm)", "Certificate of compliance issued per batch"],
    svg: (
      <svg className="w-8 h-8 text-[#F57C00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 9.172V5L8 4z" />
      </svg>
    )
  }
];

export default function Services() {
  const steps = [
    { num: "01", title: "Engineering Design & CAD Drawings", body: "We draft structural layouts or match your site engineer's technical tender details." },
    { num: "02", title: "Custom Mold & Mix Casting", body: "Aggregate mixes are batched in high-vibration molds to density specification limits." },
    { num: "03", title: "Laboratory Strength Verification", body: "Test cubes undergo hydraulic crush tests to ensure load limits exceed requirements." },
    { num: "04", title: "Logistic Transport & Offloading", body: "Our flatbeds drop elements directly onto site footprint zones for rapid installation." }
  ];

  return (
    <div className="bg-[#FFFFFF] min-h-screen">
      
      {/* Header Banner */}
      <section className="relative bg-slate-900 py-20 overflow-hidden">
        {/* Background image overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ backgroundImage: `url(${concreteBlocks})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-slate-900/90 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight animate-fade-in">
            Core Infrastructure Capabilities
          </h1>
          <p className="text-gray-300 mt-4 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            From automated manufacturing lines to structural civil deployment, we offer vertically integrated industrial supply chains across Rwanda.
          </p>
        </div>
      </section>

      {/* Services Capabilities Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {servicesList.map((service, idx) => (
            <div 
              key={idx} 
              className="bg-white p-8 border border-gray-200 rounded-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="p-3 bg-gray-50 rounded-sm border border-gray-100">
                    {service.svg}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#F57C00]">{service.title}</h2>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div className="bg-gray-50/50 p-5 rounded-sm border border-gray-100">
                <h3 className="text-xs uppercase font-extrabold text-gray-500 tracking-wider mb-3">Key Benchmarks:</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-gray-600 font-medium">
                  {service.specs.map((spec, sIdx) => (
                    <li key={sIdx} className="flex items-center">
                      <svg className="w-3.5 h-3.5 mr-2 text-[#F57C00] shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Development / Operation Process */}
      <section className="bg-[#FFFFFF] py-20 border-y border-gray-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#F57C00] text-xs font-bold uppercase tracking-widest">Workflow</span>
            <h2 className="text-3xl font-bold text-[#F57C00] mt-1">Our Engineering Workflow</h2>
            <p className="text-gray-500 text-sm mt-3 font-light leading-relaxed">
              We align design specifications and transport schedules perfectly with your general contractor's project milestones to avoid costly structural delays.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, idx) => (
              <div key={idx} className="relative group">
                {/* Visual link lines between steps on large screens */}
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-8 left-[75%] w-[50%] h-[1px] bg-gray-200 z-0"></div>
                )}
                
                <div className="relative z-10 bg-white border border-gray-150 p-6 rounded-sm hover:border-[#FFC107] transition-all duration-300 hover:shadow-sm">
                  <div className="text-3xl font-extrabold text-gray-200 group-hover:text-[#FFC107] transition-colors mb-4 font-mono">
                    {step.num}
                  </div>
                  <h3 className="text-base font-bold text-[#F57C00] mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed">{step.body}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CTA section */}
      <section className="py-20 text-center bg-[#FFFFFF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F57C00] tracking-tight">
            Consult with our Material Engineers
          </h2>
          <p className="text-gray-600 text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Need customized precast shapes, high-strength test results, or pricing for multi-year infrastructure pipelines? We are here to partner with you.
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <Link to="/contact" className="bg-[#F57C00] text-white px-8 py-3.5 rounded-sm font-semibold hover:bg-[#FFC107] hover:text-gray-900 transition-all shadow-md">
              Speak to our Team
            </Link>
            <Link to="/products" className="bg-white border border-gray-200 text-gray-700 px-8 py-3.5 rounded-sm font-semibold hover:border-gray-300 hover:text-[#F57C00] transition-all">
              Standard Catalog
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

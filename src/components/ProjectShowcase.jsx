import React, { useState } from 'react';

const projectsData = [
  {
    id: 1,
    title: "Kigali Urban Paving & Pedestrianization",
    category: "Roads",
    location: "Kigali City Center",
    year: "2025",
    description: "Installed over 12,000 sqm of heavy-duty precast interlocking concrete pavers, transforming key downtown commercial corridors into pedestrian-friendly zones.",
    imageBg: "from-blue-900 to-indigo-950",
  },
  {
    id: 2,
    title: "Eco-Industrial Complex Retaining Walls",
    category: "Precast Concrete",
    location: "Bugesera Special Economic Zone",
    year: "2024",
    description: "Manufactured and erected reinforced precast concrete earth-retaining modules spanning 450 meters to support major factory site grading.",
    imageBg: "from-amber-900 to-amber-950",
  },
  {
    id: 3,
    title: "Nyabarongo River Bridge Foundations",
    category: "Civil Work",
    location: "Southern Province",
    year: "2024",
    description: "Supplied bulk structural foundation elements and logistical coordination for heavy-duty reinforcement piles and pre-stressed support beams.",
    imageBg: "from-slate-800 to-slate-950",
  },
  {
    id: 4,
    title: "Kigali International Airport Drainage Retrofit",
    category: "Civil Work",
    location: "Kanombe, Kigali",
    year: "2025",
    description: "Engineered and laid heavy drainage channel systems (large-capacity concrete U-drains) to handle storm run-off along main taxiway extensions.",
    imageBg: "from-zinc-800 to-zinc-950",
  },
  {
    id: 5,
    title: "Gahanga Housing Estate Paving Grid",
    category: "Roads",
    location: "Kicukiro District",
    year: "2023",
    description: "Complete layout design and implementation of eco-pavers, decorative curbstones, and community drainage basins across a 60-home estate.",
    imageBg: "from-teal-900 to-teal-950",
  },
  {
    id: 6,
    title: "Precast Columns for Amahoro Stadium Annex",
    category: "Precast Concrete",
    location: "Gasabo District",
    year: "2024",
    description: "Delivered customized high-load bearing precast support structures conforming to strict international athletics facility safety guidelines.",
    imageBg: "from-red-950 to-neutral-950",
  }
];

export default function ProjectShowcase() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Precast Concrete", "Roads", "Civil Work"];

  const filteredProjects = activeCategory === "All"
    ? projectsData
    : projectsData.filter(p => p.category === activeCategory);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-[#F57C00] text-sm uppercase tracking-wider font-semibold">Our Portfolio</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#F57C00] mt-2">
              Infrastructure Engineered for Tomorrow
            </h2>
          </div>
          
          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-sm text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-[#F57C00] text-white shadow-md"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:text-[#F57C00]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              className="bg-white border border-gray-150 rounded-sm overflow-hidden transition-all duration-300 hover:shadow-xl group flex flex-col h-full"
            >
              {/* Graphic Representation instead of broken image links */}
              <div className={`relative h-48 bg-gradient-to-br ${project.imageBg} flex items-center justify-center p-6 text-center text-white overflow-hidden`}>
                {/* Structural abstract grid overlay */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                <div className="relative z-10">
                  <span className="text-xs uppercase tracking-widest text-[#FFC107] font-bold block mb-1">
                    {project.category}
                  </span>
                  <p className="text-lg font-bold font-serif leading-tight">
                    {project.title.split(" ").slice(0, 3).join(" ")}...
                  </p>
                </div>
                <span className="absolute bottom-3 right-3 text-xs bg-black/40 text-gray-300 px-2 py-1 rounded-sm">
                  {project.year}
                </span>
              </div>

              {/* Body */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center text-xs text-gray-500 mb-2">
                    <svg className="w-4 h-4 mr-1 text-[#F57C00]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {project.location}
                  </div>
                  
                  <h3 className="text-xl font-bold text-[#F57C00] mb-3 group-hover:text-[#FFC107] transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-4">
                    {project.description}
                  </p>
                </div>

                <div className="border-t border-gray-100 pt-4 mt-6">
                  <span className="text-sm font-semibold text-[#F57C00] inline-flex items-center group-hover:text-[#FFC107] transition-colors">
                    View Project Case Study
                    <svg className="w-4 h-4 ml-1.5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

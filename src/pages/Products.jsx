import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';

// Import local image assets
import precastDrainage from '../assets/precast_drainage.png';
import pavingBlocks from '../assets/paving_blocks.png';
import concreteBlocks from '../assets/concrete_blocks.png';

const productsData = [
  {
    id: 1,
    title: "Precast Concrete U-Drains (Heavy Duty)",
    category: "Drainage",
    imageUrl: precastDrainage,
    specifications: {
      "Dimensions": "1000 x 600 x 500 mm",
      "Load Class": "Class D400 (40 Tons)",
      "Material": "Reinforced C40 Concrete",
      "Standard": "BS EN 1433"
    }
  },
  {
    id: 2,
    title: "Heavy-Duty Interlocking Pavers (80mm)",
    category: "Urban Paving",
    imageUrl: pavingBlocks,
    specifications: {
      "Thickness": "80 mm / 100 mm",
      "Shape": "Double-T / Zigzag",
      "Strength": "C45 (45 MPa)",
      "Usage": "Industrial Yards, Roads"
    }
  },
  {
    id: 3,
    title: "Vibrated Hollow Concrete Blocks",
    category: "Structural Precast",
    imageUrl: concreteBlocks,
    specifications: {
      "Dimensions": "400 x 200 x 200 mm",
      "Weight": "18.5 kg per block",
      "Compressive": "7.5 N/mm²",
      "Curing": "Steam Cured (28 days equivalent)"
    }
  },
  {
    id: 4,
    title: "Roadside Concrete Kerbstones (Class A)",
    category: "Urban Paving",
    imageUrl: pavingBlocks,
    specifications: {
      "Dimensions": "1000 x 300 x 150 mm",
      "Profile": "Half-Battered",
      "Strength": "C30 (30 MPa)",
      "Finish": "Smooth Pre-cast Grey"
    }
  },
  {
    id: 5,
    title: "Precast Concrete Pipes (DN 600)",
    category: "Drainage",
    imageUrl: precastDrainage,
    specifications: {
      "Diameter": "600 mm (Inner)",
      "Length": "2500 mm",
      "Joint Type": "Spigot & Socket / O-Ring",
      "Class": "Class H (High Load)"
    }
  },
  {
    id: 6,
    title: "Precast Boundary Wall Panels",
    category: "Structural Precast",
    imageUrl: concreteBlocks,
    specifications: {
      "Dimensions": "2000 x 500 x 50 mm",
      "Reinforcement": "High-Tensile Wire Mesh",
      "Weight": "120 kg per panel",
      "System": "Tongue & Groove Joint"
    }
  }
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [inquirySent, setInquirySent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    product: '',
    quantity: '',
    notes: ''
  });

  const categories = ["All", "Structural Precast", "Drainage", "Urban Paving"];

  // Filter products based on search and category
  const filteredProducts = productsData.filter(product => {
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    setInquirySent(true);
    setTimeout(() => {
      setInquirySent(false);
      setFormData({ name: '', email: '', product: '', quantity: '', notes: '' });
    }, 4000);
  };

  return (
    <div className="bg-[#FFFFFF] min-h-screen">
      
      {/* Header Banner */}
      <section className="relative bg-slate-900 py-20 overflow-hidden">
        {/* Background image overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ backgroundImage: `url(${pavingBlocks})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-slate-900/90 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            Our Material Catalog
          </h1>
          <p className="text-gray-300 mt-4 text-base sm:text-lg max-w-2xl mx-auto font-light">
            Engineered materials manufactured at our automated Nyabugogo facility. Strictly certified to EAC and British Standards.
          </p>
        </div>
      </section>

      {/* Catalog Filters and Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Search and Filters Controls */}
        <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-10 pb-6 border-b border-gray-200">
          
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all ${
                  activeCategory === cat
                    ? "bg-[#F57C00] text-white shadow-sm"
                    : "bg-white text-gray-500 border border-gray-200 hover:border-gray-300 hover:text-[#F57C00]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-gray-200 px-4 py-2.5 pl-10 rounded-sm text-sm focus:outline-none focus:border-[#F57C00] focus:ring-1 focus:ring-[#F57C00]"
            />
            <svg className="w-5 h-5 absolute left-3 top-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                title={product.title}
                category={product.category}
                imageUrl={product.imageUrl}
                specifications={product.specifications}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white border border-gray-200 rounded-sm">
            <svg className="w-12 h-12 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-gray-500 font-medium">No products found matching your criteria.</p>
          </div>
        )}

      </section>

      {/* Specifications Request Form */}
      <section id="contact-specifications" className="bg-[#F57C00] py-20 border-t-2 border-[#FFC107]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 sm:p-10 rounded-sm shadow-xl relative overflow-hidden">
            
            {/* Design accents */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#FFC107]/10 rounded-bl-full pointer-events-none"></div>
            
            <div className="text-center mb-8">
              <span className="text-[#F57C00] text-xs font-bold uppercase tracking-widest">Instant Quotation</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F57C00] mt-1">
                Request Structural Specifications
              </h2>
              <p className="text-gray-500 text-sm mt-2 max-w-xl mx-auto">
                Fill in the form below and our laboratory engineering team will provide detailed CAD drawings, testing certificates, and bulk pricing options.
              </p>
            </div>

            {inquirySent ? (
              <div className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-sm text-center animate-fade-in">
                <svg className="w-12 h-12 text-green-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="font-bold text-lg">Inquiry Submitted Successfully</h3>
                <p className="text-sm mt-1 text-green-700">Thank you! An infrastructure engineer will email you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase font-bold text-gray-500 mb-2">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-250 px-4 py-3 rounded-sm text-sm focus:outline-none focus:bg-white focus:border-[#F57C00]"
                      placeholder="e.g., Jean Bosco"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase font-bold text-gray-500 mb-2">Corporate Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-250 px-4 py-3 rounded-sm text-sm focus:outline-none focus:bg-white focus:border-[#F57C00]"
                      placeholder="e.g., bosco@civilcompany.rw"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase font-bold text-gray-500 mb-2">Select Material</label>
                    <select
                      required
                      value={formData.product}
                      onChange={(e) => setFormData({...formData, product: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-250 px-4 py-3 rounded-sm text-sm focus:outline-none focus:bg-white focus:border-[#F57C00]"
                    >
                      <option value="">-- Choose Option --</option>
                      {productsData.map(p => (
                        <option key={p.id} value={p.title}>{p.title}</option>
                      ))}
                      <option value="Custom Precast Mold">Custom Concrete Precast Mold</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase font-bold text-gray-500 mb-2">Estimated Quantity</label>
                    <input
                      type="text"
                      required
                      value={formData.quantity}
                      onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-250 px-4 py-3 rounded-sm text-sm focus:outline-none focus:bg-white focus:border-[#F57C00]"
                      placeholder="e.g., 500 Linear Meters"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase font-bold text-gray-500 mb-2">Project Requirements / Custom Specs</label>
                  <textarea
                    rows={4}
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-250 px-4 py-3 rounded-sm text-sm focus:outline-none focus:bg-white focus:border-[#F57C00]"
                    placeholder="Details about site conditions, custom load ratings (e.g. Class F900), or project timeline..."
                  />
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    className="w-full bg-[#FFC107] text-gray-900 py-3.5 rounded-sm font-semibold hover:bg-[#F57C00] hover:text-white transition-all duration-300 shadow-md uppercase tracking-wider text-xs"
                  >
                    Submit Quotation Request
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      </section>

    </div>
  );
}

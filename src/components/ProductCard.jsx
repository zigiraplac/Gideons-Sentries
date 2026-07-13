export default function ProductCard({ title, category, imageUrl, specifications }) {
  return (
    <div className="bg-white border border-gray-200 rounded-sm overflow-hidden transition-all duration-300 hover:shadow-lg flex flex-col h-full">
      <div className="relative aspect-video w-full bg-gray-100 overflow-hidden">
        {/* Placeholder image tag - will pull actual material images later */}
        <img 
          src={imageUrl || "/api/placeholder/400/250"} 
          alt={title} 
          className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-500" 
        />
        <span className="absolute top-3 left-3 bg-[#F57C00] text-white text-xs uppercase tracking-wider px-2.5 py-1 font-medium rounded-xs">
          {category}
        </span>
      </div>
      
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-[#F57C00] mb-2">{title}</h3>
          <p className="text-gray-600 text-sm mb-4">
            High-durability manufacturing specifications matching industry-grade safety benchmarks.
          </p>
          {specifications && (
            <div className="text-xs text-gray-500 space-y-1.5 bg-gray-50 p-3 rounded-sm border border-gray-100 mb-4 font-mono">
              {Object.entries(specifications).map(([key, val]) => (
                <div key={key} className="flex justify-between">
                  <span className="font-semibold text-gray-400 uppercase">{key}:</span>
                  <span className="text-gray-800 font-medium">{val}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="border-t border-gray-100 pt-4 mt-2">
          <a href="#contact-specifications" className="text-[#F57C00] font-semibold text-sm inline-flex items-center hover:text-[#FFC107] transition-colors">
            Request Specifications 
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
import React, {useState, useEffect} from 'react'
import axios from 'axios'
import {FaHeart} from 'react-icons/fa'
import {MdShoppingBag, MdSearch} from 'react-icons/md'

const App = () => {
  const [products, setProducts] = useState([]);
  const [wishlist, setWishlist] = useState({});

  useEffect(() => {
    axios.get('https://dummyjson.com/products?limit=12')
      .then(res => setProducts(res.data.products))
      .catch(err => console.error(err))
  }, []);

  const toggleWishlist = (id) => {
    setWishlist(prev => ({
      ...prev,
      [id]: !prev[id]
    }))
  }

  return (
    <div className="min-h-screen bg-[#1a1a2e] text-white flex flex-col">
      {/* Header */}
      <header className="bg-[#0f0f1e] border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold ">Logo</h1>
        <div className="flex items-center gap-6">
          <h2>Home</h2>
          <h2>Explore</h2>
          <div className="flex items-center bg-gray-800 rounded px-4 py-2 gap-2">
            <MdSearch className="text-gray-400" />
            
           <input 
              type="text" 
              placeholder="Search products..."
              className="bg-transparent text-white text-sm outline-none placeholder-gray-500 w-48"
            />
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-400 to-pink-600 flex items-center justify-center text-sm font-bold">
            A
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-[#2d1b3d] border-r border-gray-800 p-6 overflow-y-auto">
          <h2 className="text-lg font-bold mb-8">Filters</h2>
          
          {/* Filter Sections */}
          {['Status', 'Price', 'Collection', 'Chains', 'Categories'].map((filter) => (
            <details key={filter} className="mb-6 group" open={filter === 'Status'}>
              <summary className="cursor-pointer font-semibold text-gray-300 hover:text-white transition text-sm flex items-center justify-between">
                {filter}
                <span className="text-xs text-gray-500">+</span>
              </summary>
              <div className="ml-0 text-sm text-gray-400 mt-4 space-y-3">
                <label className="flex items-center gap-2 cursor-pointer hover:text-white transition">
                  <input type="checkbox" className="w-4 h-4" defaultChecked={filter === 'Status'} />
                  <span>Option 1</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer hover:text-white transition">
                  <input type="checkbox" className="w-4 h-4" />
                  <span>Option 2</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer hover:text-white transition">
                  <input type="checkbox" className="w-4 h-4" />
                  <span>Option 3</span>
                </label>
              </div>
            </details>
          ))}
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto bg-gradient-to-b from-[#1a1a2e] to-[#0f0f1e]">
          {/* Grid of Products */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
            {products.map((product) => (
              <div key={product.id} className="group">
                {/* Product Card */}
                <div className="rounded-lg overflow-hidden bg-gradient-to-b from-[#2d2d44] to-[#1f1f2e] hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                  {/* Image Container */}
                  <div className="relative h-56 bg-[#3d3d52] overflow-hidden flex-shrink-0">
                    <img 
                      src={product.thumbnail} 
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    />
                    {/* Favorite Button */}
                    <button 
                      onClick={() => toggleWishlist(product.id)}
                      className={`absolute top-3 right-3 p-2 rounded-full transition ${
                        wishlist[product.id]
                          ? 'bg-red-500'
                          : 'bg-gray-800 hover:bg-gray-700'
                      }`}
                    >
                      <FaHeart size={16} className={wishlist[product.id] ? 'text-white' : 'text-gray-400'} />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="text-sm font-semibold text-white mb-1 line-clamp-2">
                      {product.title}
                    </h3>
                    <p className="text-xs text-gray-400 mb-4 line-clamp-2 flex-1">
                      {product.description}
                    </p>

                    {/* Price and Rating */}
                    <div className="flex items-center justify-between mb-4 pb-4 border-t border-gray-700">
                      <span className="text-lg font-bold text-purple-400 mt-3">
                        ${product.price}
                      </span>
                      <span className="text-xs bg-[#3d3d52] text-gray-200 px-2 py-1 rounded mt-3 font-medium">
                        ⭐ {product.rating}
                      </span>
                    </div>

                    {/* Add to Cart Button */}
                    <button className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white py-2.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition transform hover:scale-105">
                      <MdShoppingBag size={18} />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
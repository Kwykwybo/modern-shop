import './style.css'

// Mock Data
const categories = [
  {
    id: 1,
    name: 'Audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    itemCount: '12 Items'
  },
  {
    id: 2,
    name: 'Wearables',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    itemCount: '8 Items'
  },
  {
    id: 3,
    name: 'Smart Home',
    image: 'https://images.unsplash.com/photo-1558002038-10917738179d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    itemCount: '15 Items'
  }
];

const products = [
  {
    id: 1,
    name: 'Premium Noise-Cancelling Headphones',
    category: 'Audio',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rating: 5
  },
  {
    id: 2,
    name: 'Minimalist Smart Watch',
    category: 'Wearables',
    price: 199.50,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rating: 4
  },
  {
    id: 3,
    name: 'Wireless Smart Speaker',
    category: 'Audio',
    price: 129.00,
    image: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rating: 5
  },
  {
    id: 4,
    name: 'Instant Film Camera',
    category: 'Photography',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rating: 4
  },
  {
    id: 5,
    name: 'Designer Sunglasses',
    category: 'Accessories',
    price: 159.00,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rating: 5
  },
  {
    id: 6,
    name: 'Mechanical Keyboard',
    category: 'Tech',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b91a05c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rating: 5
  },
  {
    id: 7,
    name: 'Smart Thermostat',
    category: 'Smart Home',
    price: 249.00,
    image: 'https://images.unsplash.com/photo-1558002038-10917738179d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rating: 4
  },
  {
    id: 8,
    name: 'Ergonomic Office Chair',
    category: 'Furniture',
    price: 399.00,
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rating: 5
  }
];

// Render Categories
const categoriesContainer = document.getElementById('categories-container');
if (categoriesContainer) {
  categoriesContainer.innerHTML = categories.map(category => `
    <div class="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer">
      <div class="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors z-10"></div>
      <img src="${category.image}" alt="${category.name}" class="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500">
      <div class="absolute bottom-0 left-0 p-6 z-20 text-white">
        <h3 class="text-2xl font-bold mb-1">${category.name}</h3>
        <p class="text-sm opacity-90">${category.itemCount}</p>
      </div>
    </div>
  `).join('');
}

// Render Products
const productsContainer = document.getElementById('products-container');
if (productsContainer) {
  productsContainer.innerHTML = products.map(product => `
    <div class="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-xl transition-shadow duration-300">
      <div class="relative overflow-hidden aspect-square bg-gray-100">
        <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500">
        <button class="absolute bottom-4 right-4 bg-white text-black p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#D4AF37] hover:text-white" aria-label="Add to cart">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
        </button>
      </div>
      <div class="p-5">
        <p class="text-xs text-gray-500 mb-1 uppercase tracking-wide">${product.category}</p>
        <h3 class="text-lg font-bold text-gray-900 mb-2 truncate">${product.name}</h3>
        <div class="flex justify-between items-center">
          <span class="text-[#D4AF37] font-bold text-lg">$${product.price.toFixed(2)}</span>
          <div class="flex items-center text-yellow-400 text-sm">
            ${'★'.repeat(product.rating)}${'☆'.repeat(5 - product.rating)}
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

export const categories = [
  {
    slug: 'electronics',
    name: 'Electronics',
    blurb: 'Gadgets & gear',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=600&fit=crop',
  },
  {
    slug: 'women-dresses',
    name: 'Women dresses',
    blurb: 'Fresh silhouettes',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=600&fit=crop',
  },
  {
    slug: 'men-dresses',
    name: 'Men dresses',
    blurb: 'Sharp everyday wear',
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&h=600&fit=crop',
  },
  {
    slug: 'daily-essentials',
    name: 'Daily essentials',
    blurb: 'Home staples',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=600&fit=crop',
  },
  {
    slug: 'beauty-products',
    name: 'Beauty products',
    blurb: 'Glow & care',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdd403348?w=800&h=600&fit=crop',
  },
  {
    slug: 'medicines',
    name: 'Medicines',
    blurb: 'Everyday wellness',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&h=600&fit=crop',
  },
]

export const products = [
  {
    id: 1,
    name: 'Wireless Noise-Cancel Headphones',
    price: 10799,
    compareAt: 13499,
    rating: 4.7,
    reviews: 214,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
    featured: true,
    description:
      'Over-ear wireless headphones with active noise cancellation, 32-hour battery life, and a fold-flat case for travel.',
  },
  {
    id: 2,
    name: 'Smart Watch Series X',
    price: 20699,
    compareAt: 24999,
    rating: 4.6,
    reviews: 168,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop',
    featured: true,
    description:
      'Track heart rate, sleep, and workouts with a bright always-on display and 5-day battery in mixed use.',
  },
  {
    id: 3,
    name: 'Portable Bluetooth Speaker',
    price: 4999,
    compareAt: 5999,
    rating: 4.5,
    reviews: 96,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&h=800&fit=crop',
    featured: false,
    description:
      'IPX7 splash-proof speaker with rich bass, 12-hour playtime, and a carry loop for weekends away.',
  },
  {
    id: 4,
    name: 'USB-C Laptop Hub',
    price: 3799,
    rating: 4.4,
    reviews: 73,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1625843243093-fc08e2d2f0e9?w=800&h=800&fit=crop',
    featured: false,
    description:
      'Seven-in-one hub with HDMI 4K, SD card, and two USB-A ports — built for thin laptops on the go.',
  },
  {
    id: 5,
    name: 'Floral Summer Midi Dress',
    price: 5649,
    compareAt: 6999,
    rating: 4.8,
    reviews: 142,
    category: 'women-dresses',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&h=800&fit=crop',
    featured: true,
    description:
      'Breathable midi with a soft waist tie and lined skirt. Easy to dress up with sandals or a blazer.',
  },
  {
    id: 6,
    name: 'Elegant Evening Wrap Dress',
    price: 7649,
    rating: 4.6,
    reviews: 88,
    category: 'women-dresses',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&h=800&fit=crop',
    featured: false,
    description:
      'True wrap silhouette with a fluid drape. Side-tie closure and a modest V-neck for dinners out.',
  },
  {
    id: 7,
    name: 'Casual Linen Shirt Dress',
    price: 4549,
    rating: 4.5,
    reviews: 61,
    category: 'women-dresses',
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&h=800&fit=crop',
    featured: false,
    description:
      'Washed linen shirt dress with rolled sleeves and patch pockets. Best worn slightly oversized.',
  },
  {
    id: 8,
    name: 'Classic Tailored Blazer',
    price: 9799,
    compareAt: 11999,
    rating: 4.7,
    reviews: 119,
    category: 'men-dresses',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&h=800&fit=crop',
    featured: true,
    description:
      'Single-breasted blazer in a year-round wool blend. Structured shoulders, two-button front, and interior pocket.',
  },
  {
    id: 9,
    name: 'Oxford Button-Down Shirt',
    price: 3499,
    rating: 4.4,
    reviews: 84,
    category: 'men-dresses',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&h=800&fit=crop',
    featured: false,
    description:
      'Classic oxford cloth with a soft collar and chest pocket. Pre-washed so it stays easy after every laundry.',
  },
  {
    id: 10,
    name: 'Slim Fit Chino Trousers',
    price: 4599,
    rating: 4.3,
    reviews: 57,
    category: 'men-dresses',
    image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&h=800&fit=crop',
    featured: false,
    description:
      'Stretch chinos with a slim but comfortable cut. Belt loops, zip fly, and a clean hem ready to wear.',
  },
  {
    id: 11,
    name: 'Organic Hand Soap Set',
    price: 1549,
    rating: 4.6,
    reviews: 203,
    category: 'daily-essentials',
    image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=800&h=800&fit=crop',
    featured: true,
    description:
      'Three plant-based hand soaps in citrus, sandalwood, and rain. Gentle on skin, refill-friendly bottles.',
  },
  {
    id: 12,
    name: 'Reusable Water Bottle',
    price: 1999,
    rating: 4.5,
    reviews: 176,
    category: 'daily-essentials',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&h=800&fit=crop',
    featured: false,
    description:
      'Double-wall steel bottle that keeps drinks cold for 24 hours. Leak-proof lid and a wide mouth for ice.',
  },
  {
    id: 13,
    name: 'Cotton Bath Towel Pair',
    price: 2649,
    rating: 4.4,
    reviews: 91,
    category: 'daily-essentials',
    image: 'https://images.unsplash.com/photo-1631889993959-41b4e9c6e3c5?w=800&h=800&fit=crop',
    featured: false,
    description:
      'Two 600 GSM cotton towels that stay plush after washing. Quick-dry weave for humid bathrooms.',
  },
  {
    id: 14,
    name: 'Hydrating Face Serum',
    price: 3149,
    compareAt: 3799,
    rating: 4.8,
    reviews: 247,
    category: 'beauty-products',
    image: 'https://images.unsplash.com/photo-1620916565916-15b4037fad2d?w=800&h=800&fit=crop',
    featured: true,
    description:
      'Hyaluronic serum that layers under moisturizer. Lightweight, fragrance-free, and suitable for daily use.',
  },
  {
    id: 15,
    name: 'Matte Lip Color Kit',
    price: 2399,
    rating: 4.5,
    reviews: 132,
    category: 'beauty-products',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&h=800&fit=crop',
    featured: false,
    description:
      'Four wearable matte shades in a compact kit. Creamy payoff with a non-drying finish.',
  },
  {
    id: 16,
    name: 'Nourishing Body Lotion',
    price: 1829,
    rating: 4.6,
    reviews: 158,
    category: 'beauty-products',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=800&fit=crop',
    featured: false,
    description:
      'Shea and oat lotion that absorbs quickly. A calm unscented option for dry skin after showers.',
  },
  {
    id: 17,
    name: 'Paracetamol 500mg Tablets',
    price: 49,
    rating: 4.7,
    reviews: 410,
    category: 'medicines',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&h=800&fit=crop',
    featured: true,
    description:
      'Pack of 15 tablets for mild fever and pain. Always follow the pack insert or your doctor’s advice.',
  },
  {
    id: 18,
    name: 'Vitamin C Immunity Boost',
    price: 399,
    rating: 4.4,
    reviews: 189,
    category: 'medicines',
    image: 'https://images.unsplash.com/photo-1550572017-edd951aa8f72?w=800&h=800&fit=crop',
    featured: false,
    description:
      'Chewable vitamin C tablets for daily immune support. Citrus flavour, 30-day pack.',
  },
  {
    id: 19,
    name: 'First Aid Antiseptic Cream',
    price: 179,
    rating: 4.5,
    reviews: 77,
    category: 'medicines',
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=800&h=800&fit=crop',
    featured: false,
    description:
      'Small-tube antiseptic cream for minor cuts and scrapes. Keep in a home or travel first-aid kit.',
  },
]

export function getCategoryBySlug(slug) {
  return categories.find((c) => c.slug === slug)
}

export function getProductById(id) {
  return products.find((p) => p.id === Number(id))
}

export function getProductsByCategory(slug) {
  return products.filter((p) => p.category === slug)
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured)
}

export function searchProducts(query) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return products.filter((product) => {
    const category = getCategoryBySlug(product.category)
    return (
      product.name.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      category?.name.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q)
    )
  })
}

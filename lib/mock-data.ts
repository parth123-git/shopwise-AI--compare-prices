export interface Seller {
  id: string;
  name: string;
  logo: string;
  rating: number;
  price: number;
  originalPrice: number;
  deliveryDays: number;
  deliveryFee: number;
  inStock: boolean;
  url: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  brand: string;
  image: string;
  images: string[];
  rating: number;
  reviewCount: number;
  sellers: Seller[];
  lowestPrice: number;
  highestPrice: number;
  features: string[];
  specifications: Record<string, string>;
}

export const categories = [
  { id: 'electronics', name: 'Electronics', icon: 'Smartphone' },
  { id: 'fashion', name: 'Fashion', icon: 'Shirt' },
  { id: 'home', name: 'Home & Kitchen', icon: 'Home' },
  { id: 'beauty', name: 'Beauty', icon: 'Sparkles' },
  { id: 'sports', name: 'Sports', icon: 'Dumbbell' },
  { id: 'books', name: 'Books', icon: 'BookOpen' },
  { id: 'toys', name: 'Toys & Games', icon: 'Gamepad2' },
  { id: 'grocery', name: 'Grocery', icon: 'ShoppingBasket' },
];

export const sellers = [
  { id: 'amazon', name: 'Amazon', logo: '/sellers/amazon.svg' },
  { id: 'flipkart', name: 'Flipkart', logo: '/sellers/flipkart.svg' },
  { id: 'myntra', name: 'Myntra', logo: '/sellers/myntra.svg' },
  { id: 'ajio', name: 'AJIO', logo: '/sellers/ajio.svg' },
  { id: 'croma', name: 'Croma', logo: '/sellers/croma.svg' },
  { id: 'reliance', name: 'Reliance Digital', logo: '/sellers/reliance.svg' },
];

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Apple iPhone 15 Pro Max 256GB - Natural Titanium',
    description: 'Experience the pinnacle of smartphone technology with the iPhone 15 Pro Max. Featuring the powerful A17 Pro chip, a stunning 6.7-inch Super Retina XDR display with ProMotion, and an advanced camera system with 5x optical zoom.',
    category: 'electronics',
    brand: 'Apple',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=800&fit=crop',
    ],
    rating: 4.8,
    reviewCount: 12453,
    lowestPrice: 149900,
    highestPrice: 164900,
    features: [
      'A17 Pro chip with 6-core GPU',
      '6.7-inch Super Retina XDR display',
      'Pro camera system with 5x Telephoto',
      'Action button for quick access',
      'Titanium design',
      'USB-C with USB 3 speeds',
    ],
    specifications: {
      'Display': '6.7-inch Super Retina XDR',
      'Chip': 'A17 Pro',
      'Storage': '256GB',
      'Camera': '48MP Main + 12MP Ultra Wide + 12MP 5x Telephoto',
      'Battery': 'Up to 29 hours video playback',
      'Water Resistance': 'IP68',
    },
    sellers: [
      {
        id: 'amazon',
        name: 'Amazon',
        logo: '/sellers/amazon.svg',
        rating: 4.5,
        price: 149900,
        originalPrice: 159900,
        deliveryDays: 2,
        deliveryFee: 0,
        inStock: true,
        url: 'https://amazon.in',
      },
      {
        id: 'flipkart',
        name: 'Flipkart',
        logo: '/sellers/flipkart.svg',
        rating: 4.4,
        price: 151900,
        originalPrice: 159900,
        deliveryDays: 3,
        deliveryFee: 0,
        inStock: true,
        url: 'https://flipkart.com',
      },
      {
        id: 'croma',
        name: 'Croma',
        logo: '/sellers/croma.svg',
        rating: 4.2,
        price: 154900,
        originalPrice: 159900,
        deliveryDays: 4,
        deliveryFee: 99,
        inStock: true,
        url: 'https://croma.com',
      },
      {
        id: 'reliance',
        name: 'Reliance Digital',
        logo: '/sellers/reliance.svg',
        rating: 4.3,
        price: 164900,
        originalPrice: 169900,
        deliveryDays: 5,
        deliveryFee: 0,
        inStock: false,
        url: 'https://reliancedigital.in',
      },
    ],
  },
  {
    id: '2',
    name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
    description: 'Industry-leading noise cancellation with Auto NC Optimizer. Crystal clear hands-free calling with 4 beamforming microphones. Up to 30 hours battery life with quick charging.',
    category: 'electronics',
    brand: 'Sony',
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop',
    ],
    rating: 4.7,
    reviewCount: 8234,
    lowestPrice: 26990,
    highestPrice: 34990,
    features: [
      'Industry-leading noise cancellation',
      '30-hour battery life',
      'Multipoint connection',
      'Speak-to-Chat auto pause',
      'Premium comfort design',
      'Hi-Res Audio certified',
    ],
    specifications: {
      'Driver': '30mm',
      'Frequency Response': '4Hz-40,000Hz',
      'Battery Life': '30 hours',
      'Charging Time': '3.5 hours (full), 3 min = 3 hours',
      'Weight': '250g',
      'Bluetooth': '5.2',
    },
    sellers: [
      {
        id: 'amazon',
        name: 'Amazon',
        logo: '/sellers/amazon.svg',
        rating: 4.6,
        price: 26990,
        originalPrice: 34990,
        deliveryDays: 1,
        deliveryFee: 0,
        inStock: true,
        url: 'https://amazon.in',
      },
      {
        id: 'flipkart',
        name: 'Flipkart',
        logo: '/sellers/flipkart.svg',
        rating: 4.5,
        price: 27990,
        originalPrice: 34990,
        deliveryDays: 2,
        deliveryFee: 0,
        inStock: true,
        url: 'https://flipkart.com',
      },
      {
        id: 'croma',
        name: 'Croma',
        logo: '/sellers/croma.svg',
        rating: 4.3,
        price: 29990,
        originalPrice: 34990,
        deliveryDays: 3,
        deliveryFee: 0,
        inStock: true,
        url: 'https://croma.com',
      },
    ],
  },
  {
    id: '3',
    name: 'Samsung Galaxy S24 Ultra 512GB - Titanium Black',
    description: 'The ultimate Galaxy experience with Galaxy AI. Features a stunning 6.8-inch QHD+ Dynamic AMOLED display, Snapdragon 8 Gen 3, and a 200MP camera system.',
    category: 'electronics',
    brand: 'Samsung',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=800&h=800&fit=crop',
    ],
    rating: 4.6,
    reviewCount: 9876,
    lowestPrice: 129999,
    highestPrice: 144999,
    features: [
      'Galaxy AI with Circle to Search',
      '200MP main camera',
      'S Pen included',
      'Titanium frame',
      '5000mAh battery',
      '45W super fast charging',
    ],
    specifications: {
      'Display': '6.8-inch QHD+ Dynamic AMOLED 2X',
      'Processor': 'Snapdragon 8 Gen 3',
      'Storage': '512GB',
      'Camera': '200MP + 12MP + 50MP + 10MP',
      'Battery': '5000mAh',
      'Water Resistance': 'IP68',
    },
    sellers: [
      {
        id: 'flipkart',
        name: 'Flipkart',
        logo: '/sellers/flipkart.svg',
        rating: 4.5,
        price: 129999,
        originalPrice: 144999,
        deliveryDays: 2,
        deliveryFee: 0,
        inStock: true,
        url: 'https://flipkart.com',
      },
      {
        id: 'amazon',
        name: 'Amazon',
        logo: '/sellers/amazon.svg',
        rating: 4.4,
        price: 131999,
        originalPrice: 144999,
        deliveryDays: 2,
        deliveryFee: 0,
        inStock: true,
        url: 'https://amazon.in',
      },
      {
        id: 'croma',
        name: 'Croma',
        logo: '/sellers/croma.svg',
        rating: 4.2,
        price: 139999,
        originalPrice: 144999,
        deliveryDays: 4,
        deliveryFee: 0,
        inStock: true,
        url: 'https://croma.com',
      },
    ],
  },
  {
    id: '4',
    name: 'Nike Air Jordan 1 Retro High OG - Chicago',
    description: 'The iconic Air Jordan 1 Retro High OG "Chicago" returns with its legendary red, white, and black colorway. Premium leather construction with Nike Air cushioning.',
    category: 'fashion',
    brand: 'Nike',
    image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=800&h=800&fit=crop',
    ],
    rating: 4.9,
    reviewCount: 5432,
    lowestPrice: 14995,
    highestPrice: 18995,
    features: [
      'Premium leather upper',
      'Nike Air cushioning',
      'Rubber cupsole',
      'Iconic Wings logo',
      'Perforated toe box',
      'Padded collar',
    ],
    specifications: {
      'Upper Material': 'Full-grain leather',
      'Sole': 'Rubber',
      'Closure': 'Lace-up',
      'Style': 'High-top',
      'Color': 'Varsity Red/Black/White',
      'Origin': 'Vietnam',
    },
    sellers: [
      {
        id: 'myntra',
        name: 'Myntra',
        logo: '/sellers/myntra.svg',
        rating: 4.7,
        price: 14995,
        originalPrice: 16995,
        deliveryDays: 3,
        deliveryFee: 0,
        inStock: true,
        url: 'https://myntra.com',
      },
      {
        id: 'ajio',
        name: 'AJIO',
        logo: '/sellers/ajio.svg',
        rating: 4.5,
        price: 15495,
        originalPrice: 16995,
        deliveryDays: 4,
        deliveryFee: 0,
        inStock: true,
        url: 'https://ajio.com',
      },
      {
        id: 'amazon',
        name: 'Amazon',
        logo: '/sellers/amazon.svg',
        rating: 4.3,
        price: 16995,
        originalPrice: 18995,
        deliveryDays: 2,
        deliveryFee: 0,
        inStock: true,
        url: 'https://amazon.in',
      },
    ],
  },
  {
    id: '5',
    name: 'Dyson V15 Detect Absolute Cordless Vacuum',
    description: 'Dyson most powerful, intelligent cordless vacuum. Laser reveals microscopic dust, and an LCD screen shows proof of what has been sucked up.',
    category: 'home',
    brand: 'Dyson',
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=800&h=800&fit=crop',
    ],
    rating: 4.7,
    reviewCount: 3245,
    lowestPrice: 62900,
    highestPrice: 72900,
    features: [
      'Laser Slim Fluffy cleaner head',
      'Piezo sensor counts particles',
      'LCD screen shows real-time data',
      'Up to 60 minutes runtime',
      'HEPA filtration',
      'Hair screw tool',
    ],
    specifications: {
      'Motor': 'Dyson Hyperdymium',
      'Suction Power': '230 AW',
      'Battery': 'Removable, up to 60 min',
      'Dustbin': '0.76L',
      'Weight': '3.1 kg',
      'Filtration': 'Whole-machine HEPA',
    },
    sellers: [
      {
        id: 'amazon',
        name: 'Amazon',
        logo: '/sellers/amazon.svg',
        rating: 4.6,
        price: 62900,
        originalPrice: 69900,
        deliveryDays: 3,
        deliveryFee: 0,
        inStock: true,
        url: 'https://amazon.in',
      },
      {
        id: 'croma',
        name: 'Croma',
        logo: '/sellers/croma.svg',
        rating: 4.4,
        price: 64900,
        originalPrice: 69900,
        deliveryDays: 4,
        deliveryFee: 0,
        inStock: true,
        url: 'https://croma.com',
      },
      {
        id: 'flipkart',
        name: 'Flipkart',
        logo: '/sellers/flipkart.svg',
        rating: 4.3,
        price: 65900,
        originalPrice: 72900,
        deliveryDays: 5,
        deliveryFee: 0,
        inStock: true,
        url: 'https://flipkart.com',
      },
    ],
  },
  {
    id: '6',
    name: 'MacBook Pro 14-inch M3 Pro - Space Black',
    description: 'Supercharged by M3 Pro chip. 14-inch Liquid Retina XDR display. Up to 18 hours battery life. All the ports you need.',
    category: 'electronics',
    brand: 'Apple',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=800&fit=crop',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=800&fit=crop',
    ],
    rating: 4.9,
    reviewCount: 6789,
    lowestPrice: 194900,
    highestPrice: 219900,
    features: [
      'M3 Pro chip',
      '14-inch Liquid Retina XDR display',
      '18GB unified memory',
      '512GB SSD storage',
      'Up to 18 hours battery',
      'Three Thunderbolt 4 ports',
    ],
    specifications: {
      'Chip': 'Apple M3 Pro',
      'Memory': '18GB unified',
      'Storage': '512GB SSD',
      'Display': '14.2-inch Liquid Retina XDR',
      'Battery': 'Up to 18 hours',
      'Weight': '1.61 kg',
    },
    sellers: [
      {
        id: 'amazon',
        name: 'Amazon',
        logo: '/sellers/amazon.svg',
        rating: 4.8,
        price: 194900,
        originalPrice: 209900,
        deliveryDays: 2,
        deliveryFee: 0,
        inStock: true,
        url: 'https://amazon.in',
      },
      {
        id: 'flipkart',
        name: 'Flipkart',
        logo: '/sellers/flipkart.svg',
        rating: 4.7,
        price: 196900,
        originalPrice: 209900,
        deliveryDays: 3,
        deliveryFee: 0,
        inStock: true,
        url: 'https://flipkart.com',
      },
      {
        id: 'croma',
        name: 'Croma',
        logo: '/sellers/croma.svg',
        rating: 4.5,
        price: 204900,
        originalPrice: 219900,
        deliveryDays: 5,
        deliveryFee: 0,
        inStock: true,
        url: 'https://croma.com',
      },
    ],
  },
  {
    id: '7',
    name: 'Levi&apos;s 501 Original Fit Jeans - Dark Stonewash',
    description: 'The original jean. The 501 Original Fit is a cultural icon that laid the foundation for every jean to follow. Straight leg, button fly, sits at waist.',
    category: 'fashion',
    brand: "Levi's",
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&h=800&fit=crop',
    ],
    rating: 4.5,
    reviewCount: 15678,
    lowestPrice: 2799,
    highestPrice: 4299,
    features: [
      'Original straight fit',
      'Button fly closure',
      'Sits at waist',
      '100% cotton denim',
      'Classic 5-pocket styling',
      'Iconic leather patch',
    ],
    specifications: {
      'Material': '100% Cotton',
      'Fit': 'Original Straight',
      'Rise': 'Regular',
      'Closure': 'Button fly',
      'Wash': 'Dark Stonewash',
      'Care': 'Machine wash cold',
    },
    sellers: [
      {
        id: 'myntra',
        name: 'Myntra',
        logo: '/sellers/myntra.svg',
        rating: 4.4,
        price: 2799,
        originalPrice: 3999,
        deliveryDays: 3,
        deliveryFee: 0,
        inStock: true,
        url: 'https://myntra.com',
      },
      {
        id: 'ajio',
        name: 'AJIO',
        logo: '/sellers/ajio.svg',
        rating: 4.3,
        price: 2999,
        originalPrice: 3999,
        deliveryDays: 4,
        deliveryFee: 0,
        inStock: true,
        url: 'https://ajio.com',
      },
      {
        id: 'amazon',
        name: 'Amazon',
        logo: '/sellers/amazon.svg',
        rating: 4.2,
        price: 3499,
        originalPrice: 4299,
        deliveryDays: 2,
        deliveryFee: 0,
        inStock: true,
        url: 'https://amazon.in',
      },
    ],
  },
  {
    id: '8',
    name: 'Instant Pot Duo Plus 9-in-1 Electric Pressure Cooker',
    description: 'The Instant Pot that started a revolution. 9 appliances in 1: Pressure Cooker, Slow Cooker, Rice Cooker, Steamer, Sauté Pan, Yogurt Maker, Warmer, Sterilizer, and Sous Vide.',
    category: 'home',
    brand: 'Instant Pot',
    image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1585515320310-259814833e62?w=800&h=800&fit=crop',
    ],
    rating: 4.6,
    reviewCount: 23456,
    lowestPrice: 8999,
    highestPrice: 12999,
    features: [
      '9 appliances in 1',
      '15 smart programs',
      'Stainless steel inner pot',
      'Easy-seal lid',
      'Safety features',
      'Free app with recipes',
    ],
    specifications: {
      'Capacity': '6 Quart',
      'Power': '1000W',
      'Voltage': '220-240V',
      'Programs': '15 Smart Programs',
      'Material': 'Stainless Steel',
      'Dimensions': '31.8 x 33 x 32.5 cm',
    },
    sellers: [
      {
        id: 'amazon',
        name: 'Amazon',
        logo: '/sellers/amazon.svg',
        rating: 4.5,
        price: 8999,
        originalPrice: 10999,
        deliveryDays: 2,
        deliveryFee: 0,
        inStock: true,
        url: 'https://amazon.in',
      },
      {
        id: 'flipkart',
        name: 'Flipkart',
        logo: '/sellers/flipkart.svg',
        rating: 4.4,
        price: 9499,
        originalPrice: 11999,
        deliveryDays: 3,
        deliveryFee: 0,
        inStock: true,
        url: 'https://flipkart.com',
      },
      {
        id: 'croma',
        name: 'Croma',
        logo: '/sellers/croma.svg',
        rating: 4.3,
        price: 10999,
        originalPrice: 12999,
        deliveryDays: 4,
        deliveryFee: 99,
        inStock: true,
        url: 'https://croma.com',
      },
    ],
  },
];

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return mockProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.description.toLowerCase().includes(lowerQuery) ||
      product.brand.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery)
  );
}

export function getProductById(id: string): Product | undefined {
  return mockProducts.find((product) => product.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return mockProducts.filter((product) => product.category === category);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

export function calculateDiscount(originalPrice: number, currentPrice: number): number {
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

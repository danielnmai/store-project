import { Product, FAQ, Order, CustomerInfo } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Whey Protein',
    description: 'High-quality whey protein powder for muscle building and recovery. Contains 25g protein per serving.',
    price: 49.99,
    category: 'Protein',
    image: 'https://images.unsplash.com/photo-1742860866012-fc167d8366bf?q=80&w=2484&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    isBestSeller: true,
    inStock: true,
  },
  {
    id: '2',
    name: 'Multivitamin Complex',
    description: 'Complete multivitamin with essential vitamins and minerals for daily health support.',
    price: 29.99,
    category: 'Vitamins',
    image: 'https://images.unsplash.com/photo-1701201632697-7ec41bfee65f?q=80&w=1587&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    isBestSeller: true,
    inStock: true,
  },
  {
    id: '3',
    name: 'Omega-3 Fish Oil',
    description: 'Pure fish oil supplement rich in omega-3 fatty acids for heart and brain health.',
    price: 24.99,
    category: 'Omega-3',
    image: 'https://plus.unsplash.com/premium_photo-1661319040604-af98142bd517?q=80&w=2671&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    isBestSeller: false,
    inStock: true,
  },
  {
    id: '4',
    name: 'Creatine Monohydrate',
    description: 'Pure creatine monohydrate powder for enhanced strength and power output.',
    price: 19.99,
    category: 'Performance',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=center',
    isBestSeller: true,
    inStock: true,
  },
  {
    id: '5',
    name: 'Vitamin D3',
    description: 'High-potency vitamin D3 supplement for bone health and immune support.',
    price: 15.99,
    category: 'Vitamins',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop&crop=center',
    isBestSeller: false,
    inStock: true,
  },
  {
    id: '6',
    name: 'BCAA Powder',
    description: 'Branched-chain amino acids powder for muscle recovery and endurance.',
    price: 34.99,
    category: 'Performance',
    image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400&h=400&fit=crop&crop=center',
    isBestSeller: false,
    inStock: true,
  },
  {
    id: '7',
    name: 'Probiotic Complex',
    description: 'Multi-strain probiotic supplement for digestive health and immune support.',
    price: 39.99,
    category: 'Digestive Health',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop&crop=center',
    isBestSeller: false,
    inStock: true,
  },
  {
    id: '8',
    name: 'Magnesium Glycinate',
    description: 'Chelated magnesium supplement for better absorption and muscle relaxation.',
    price: 22.99,
    category: 'Minerals',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop&crop=center',
    isBestSeller: false,
    inStock: true,
  },
  {
    id: '9',
    name: 'Pre-Workout Energy',
    description: 'Natural pre-workout supplement with caffeine and beta-alanine for energy.',
    price: 44.99,
    category: 'Performance',
    image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=400&h=400&fit=crop&crop=center',
    isBestSeller: true,
    inStock: true,
  },
  {
    id: '10',
    name: 'Collagen Peptides',
    description: 'Hydrolyzed collagen powder for skin, hair, and joint health.',
    price: 54.99,
    category: 'Beauty & Wellness',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=400&fit=crop&crop=center',
    isBestSeller: false,
    inStock: true,
  },
];

export const categories = [
  'All',
  'Protein',
  'Vitamins',
  'Omega-3',
  'Performance',
  'Digestive Health',
  'Minerals',
  'Beauty & Wellness',
];

export const faqs: FAQ[] = [
  {
    id: '1',
    question: 'Are your supplements third-party tested?',
    answer: 'Yes, all our supplements undergo rigorous third-party testing to ensure purity, potency, and safety. We provide certificates of analysis for all products.',
  },
  {
    id: '2',
    question: 'What is your return policy?',
    answer: 'We offer a 30-day money-back guarantee on all products. If you\'re not satisfied with your purchase, you can return it for a full refund.',
  },
  {
    id: '3',
    question: 'How long does shipping take?',
    answer: 'Standard shipping takes 3-5 business days. Express shipping is available for 1-2 business day delivery. Free shipping on orders over $50.',
  },
  {
    id: '4',
    question: 'Can I take multiple supplements together?',
    answer: 'Most supplements can be taken together, but we recommend consulting with a healthcare professional before starting any new supplement regimen.',
  },
  {
    id: '5',
    question: 'Do you offer subscription discounts?',
    answer: 'Yes, we offer 15% off on subscription orders. You can modify or cancel your subscription at any time through your account.',
  },
  {
    id: '6',
    question: 'Are your products suitable for vegetarians?',
    answer: 'Many of our products are vegetarian-friendly. Look for the vegetarian label on product pages, or contact us for specific dietary requirements.',
  },
];

// Generate dummy orders for the admin portal
const generateDummyOrders = (): Order[] => {
  const dummyCustomers: CustomerInfo[] = [
    {
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@email.com',
      phone: '(555) 123-4567',
      address: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
    },
    {
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah.johnson@email.com',
      phone: '(555) 234-5678',
      address: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90210',
    },
    {
      firstName: 'Michael',
      lastName: 'Brown',
      email: 'michael.brown@email.com',
      phone: '(555) 345-6789',
      address: '789 Pine Rd',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60601',
    },
    {
      firstName: 'Emily',
      lastName: 'Davis',
      email: 'emily.davis@email.com',
      phone: '(555) 456-7890',
      address: '321 Elm St',
      city: 'Houston',
      state: 'TX',
      zipCode: '77001',
    },
    {
      firstName: 'David',
      lastName: 'Wilson',
      email: 'david.wilson@email.com',
      phone: '(555) 567-8901',
      address: '654 Maple Dr',
      city: 'Phoenix',
      state: 'AZ',
      zipCode: '85001',
    },
    {
      firstName: 'Lisa',
      lastName: 'Anderson',
      email: 'lisa.anderson@email.com',
      phone: '(555) 678-9012',
      address: '987 Cedar Ln',
      city: 'Philadelphia',
      state: 'PA',
      zipCode: '19101',
    },
    {
      firstName: 'Robert',
      lastName: 'Taylor',
      email: 'robert.taylor@email.com',
      phone: '(555) 789-0123',
      address: '147 Birch St',
      city: 'San Antonio',
      state: 'TX',
      zipCode: '78201',
    },
    {
      firstName: 'Jennifer',
      lastName: 'Thomas',
      email: 'jennifer.thomas@email.com',
      phone: '(555) 890-1234',
      address: '258 Spruce Ave',
      city: 'San Diego',
      state: 'CA',
      zipCode: '92101',
    },
  ];

  const statuses: Order['status'][] = ['pending', 'processing', 'shipped', 'delivered'];
  const orders: Order[] = [];

  // Generate 25 dummy orders
  for (let i = 0; i < 25; i++) {
    const customer = dummyCustomers[i % dummyCustomers.length];
    const numItems = Math.floor(Math.random() * 3) + 1; // 1-3 items per order
    const orderItems = [];
    
    for (let j = 0; j < numItems; j++) {
      const product = products[Math.floor(Math.random() * products.length)];
      orderItems.push({
        product,
        quantity: 1,
      });
    }

    const total = orderItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const createdAt = new Date();
    createdAt.setDate(createdAt.getDate() - Math.floor(Math.random() * 30)); // Random date within last 30 days

    orders.push({
      id: `ORD-${String(i + 1).padStart(4, '0')}`,
      customerInfo: customer,
      items: orderItems,
      total: total + (total >= 50 ? 0 : 9.99), // Add shipping if under $50
      status: statuses[Math.floor(Math.random() * statuses.length)],
      createdAt,
    });
  }

  return orders.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
};

export const dummyOrders = generateDummyOrders();


import { Category, Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Urban Glide X',
    price: 129,
    category: Category.Sneakers,
    description: 'The ultimate urban explorer. Lightweight breathable mesh meets a high-rebound sole for all-day comfort.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: [7, 8, 9, 10, 11, 12],
    rating: 4.8,
    isNew: true
  },
  {
    id: '2',
    name: 'Summit Pro Runner',
    price: 159,
    category: Category.Sports,
    description: 'Engineered for peak performance. The Summit Pro features advanced cushioning and a carbon-fiber plate for maximum energy return.',
    image: 'https://images.unsplash.com/photo-1551107644-79bc00366c84?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1551107644-79bc00366c84?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: [8, 9, 10, 11],
    rating: 4.9
  },
  {
    id: '3',
    name: 'City Walker Classic',
    price: 89,
    category: Category.Casual,
    description: 'Elegance in every step. This classic leather walker is designed for the modern professional who values both style and durability.',
    image: 'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: [7, 7.5, 8, 8.5, 9, 10, 11],
    rating: 4.5
  },
  {
    id: '4',
    name: 'Neon Flash Racer',
    price: 110,
    category: Category.Sneakers,
    description: 'Make a statement. The Neon Flash uses high-visibility materials and a futuristic silhouette to keep you standing out in the dark.',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: [6, 7, 8, 9, 10],
    rating: 4.7,
    isNew: true
  },
  {
    id: '5',
    name: 'Volt Impact Sport',
    price: 145,
    category: Category.Sports,
    description: 'Explosive power and control. Optimized for indoor court sports with non-marking soles and lateral stability supports.',
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: [8, 9, 10, 11, 12, 13],
    rating: 4.6
  },
  {
    id: '6',
    name: 'Breeze Slip-on',
    price: 75,
    category: Category.Casual,
    description: 'Effortless cool. The Breeze is your go-to for weekend brunch or beach strolls. Easy on, easy off, always comfortable.',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: [7, 8, 9, 10, 11],
    rating: 4.4
  },
  {
    id: '7',
    name: 'AeroLift Elite',
    price: 199,
    category: Category.Sports,
    description: 'Reach new heights. Our flagship performance shoe, featuring patented AeroLift technology for unmatched vertical response.',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: [9, 10, 11, 12],
    rating: 5.0,
    isNew: true
  },
  {
    id: '8',
    name: 'Cloud Step Casual',
    price: 95,
    category: Category.Casual,
    description: 'Like walking on air. This casual everyday shoe pairs perfectly with jeans or chinos for a relaxed yet refined look.',
    image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: [7, 8, 9, 10],
    rating: 4.3
  }
];

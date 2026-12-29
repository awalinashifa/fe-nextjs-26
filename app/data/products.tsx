
export type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
  description?: string;
  category?: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: 'Kopi Arabika',
    price: 45000,
    stock: 20,
    description: 'Kopi Arabika dengan rasa lembut dan aroma khas.',
    category: 'Food & Beverages',
  },
  {
    id: 2,
    name: 'Teh Hijau',
    price: 25000,
    stock: 15,
    description: 'Teh hijau dengan rasa segar untuk menemani harimu.',
    category: 'Food & Beverages',
  },
  {
    id: 3,
    name: 'Gula Aren',
    price: 18000,
    stock: 50,
    description: 'Gula aren pilihan dengan rasa manis alami.',
    category: 'Food & Beverages',
  },
  {
    id: 4,
    name: 'Wireless Headphones',
    price: 299000,
    stock: 12,
    description: 'Headphone wireless dengan desain minimalis.',
    category: 'Electronics',
  },
  {
    id: 5,
    name: 'Smart Watch',
    price: 450000,
    stock: 8,
    description: 'Jam tangan pintar untuk aktivitas sehari-hari.',
    category: 'Electronics',
  },
  {
    id: 6,
    name: 'Linen Shirt',
    price: 159000,
    stock: 20,
    description: 'Kemeja linen nyaman dengan tampilan kasual.',
    category: 'Fashion',
  },
  {
    id: 7,
    name: 'Everyday Tote Bag',
    price: 89000,
    stock: 25,
    description: 'Tas simpel untuk menemani kegiatan sehari-hari.',
    category: 'Fashion',
  },
  {
    id: 8,
    name: 'Ceramic Vase',
    price: 125000,
    stock: 10,
    description: 'Vas keramik minimalis untuk dekorasi ruangan.',
    category: 'Home & Living',
  },
  {
    id: 9,
    name: 'Aesthetic Table Lamp',
    price: 199000,
    stock: 7,
    description: 'Lampu meja dengan desain hangat dan elegan.',
    category: 'Home & Living',
  },
];

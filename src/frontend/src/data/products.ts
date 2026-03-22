export interface Product {
  id: number;
  name: string;
  category: "men" | "women" | "electronics";
  price: number;
  image: string;
  description: string;
  rating: number;
  reviews: number;
}

export const products: Product[] = [
  // MEN (8)
  {
    id: 1,
    name: "Arrow Men's Slim Fit Oxford Shirt",
    category: "men",
    price: 899,
    image: "https://picsum.photos/seed/1/400/400",
    description:
      "Premium cotton Oxford weave shirt with slim fit design. Perfect for office and casual occasions. Available in multiple colors.",
    rating: 4.3,
    reviews: 284,
  },
  {
    id: 2,
    name: "Levi's 511 Slim Fit Stretch Jeans",
    category: "men",
    price: 1999,
    image: "https://picsum.photos/seed/2/400/400",
    description:
      "Classic slim-fit jeans with stretch technology for all-day comfort. Features iconic 5-pocket styling with authentic denim look.",
    rating: 4.5,
    reviews: 512,
  },
  {
    id: 3,
    name: "Nike Air Max 270 Men's Sneakers",
    category: "men",
    price: 2999,
    image: "https://picsum.photos/seed/3/400/400",
    description:
      "Iconic Air Max cushioning delivers unrivaled comfort. Breathable mesh upper with foam midsole for a lightweight feel.",
    rating: 4.7,
    reviews: 891,
  },
  {
    id: 4,
    name: "Woodland Men's Leather Jacket",
    category: "men",
    price: 2499,
    image: "https://picsum.photos/seed/4/400/400",
    description:
      "Genuine leather jacket with quilted lining. Features multiple pockets and sturdy zipper closure. Perfect for winters.",
    rating: 4.4,
    reviews: 167,
  },
  {
    id: 5,
    name: "Van Heusen Formal Trousers",
    category: "men",
    price: 1299,
    image: "https://picsum.photos/seed/5/400/400",
    description:
      "Wrinkle-resistant formal trousers with regular fit. Ideal for office and formal events. Made from premium polyester blend.",
    rating: 4.2,
    reviews: 203,
  },
  {
    id: 6,
    name: "Peter England Men's Polo T-Shirt",
    category: "men",
    price: 699,
    image: "https://picsum.photos/seed/6/400/400",
    description:
      "Classic polo T-shirt in 100% combed cotton. Features ribbed collar and cuffs with embroidered logo on chest.",
    rating: 4.1,
    reviews: 445,
  },
  {
    id: 7,
    name: "Adidas Men's Running Shorts",
    category: "men",
    price: 499,
    image: "https://picsum.photos/seed/7/400/400",
    description:
      "Lightweight running shorts with moisture-wicking fabric. Built-in brief liner for added comfort during workouts.",
    rating: 4.0,
    reviews: 328,
  },
  {
    id: 8,
    name: "Wildcraft Men's Waterproof Windcheater",
    category: "men",
    price: 1799,
    image: "https://picsum.photos/seed/8/400/400",
    description:
      "Water-resistant windcheater jacket with hood. Perfect for treks and outdoor activities. Packs into its own pocket.",
    rating: 4.6,
    reviews: 156,
  },

  // WOMEN (8)
  {
    id: 9,
    name: "Biba Women's Floral Anarkali Kurta",
    category: "women",
    price: 1599,
    image: "https://picsum.photos/seed/9/400/400",
    description:
      "Beautiful floral printed Anarkali kurta in soft rayon fabric. Features 3/4 sleeves and flared bottom. Ideal for festive occasions.",
    rating: 4.5,
    reviews: 374,
  },
  {
    id: 10,
    name: "W Women's A-Line Ethnic Dress",
    category: "women",
    price: 1299,
    image: "https://picsum.photos/seed/10/400/400",
    description:
      "Elegant A-line ethnic dress with intricate embroidery. Made from high-quality cotton blend. Perfect for casual and semi-formal wear.",
    rating: 4.3,
    reviews: 289,
  },
  {
    id: 11,
    name: "Steve Madden Heeled Sandals",
    category: "women",
    price: 2299,
    image: "https://picsum.photos/seed/11/400/400",
    description:
      "Stylish block-heel sandals with ankle strap. Features cushioned insole for comfort. Perfect for parties and special occasions.",
    rating: 4.4,
    reviews: 198,
  },
  {
    id: 12,
    name: "Lavie Women's Satchel Handbag",
    category: "women",
    price: 1899,
    image: "https://picsum.photos/seed/12/400/400",
    description:
      "Premium PU leather satchel with multiple compartments. Features zip closure and detachable shoulder strap. Perfect for everyday use.",
    rating: 4.6,
    reviews: 432,
  },
  {
    id: 13,
    name: "Global Desi Women's Palazzo Pants",
    category: "women",
    price: 799,
    image: "https://picsum.photos/seed/13/400/400",
    description:
      "Flowy palazzo pants in printed georgette fabric. Features elastic waistband for comfort. Pairs well with kurtas and crop tops.",
    rating: 4.2,
    reviews: 256,
  },
  {
    id: 14,
    name: "Only Women's Denim Jacket",
    category: "women",
    price: 1699,
    image: "https://picsum.photos/seed/14/400/400",
    description:
      "Classic denim jacket with distressed details. Features button-down front and chest pockets. A wardrobe staple for every woman.",
    rating: 4.4,
    reviews: 315,
  },
  {
    id: 15,
    name: "Fabindia Women's Cotton Saree",
    category: "women",
    price: 3499,
    image: "https://picsum.photos/seed/15/400/400",
    description:
      "Handwoven cotton saree with traditional block print border. Comes with unstitched blouse piece. A timeless ethnic masterpiece.",
    rating: 4.8,
    reviews: 187,
  },
  {
    id: 16,
    name: "Vero Moda Women's Crop Top",
    category: "women",
    price: 599,
    image: "https://picsum.photos/seed/16/400/400",
    description:
      "Trendy crop top in soft jersey fabric. Features round neckline and short sleeves. Pairs perfectly with high-waist jeans or skirts.",
    rating: 4.1,
    reviews: 523,
  },

  // ELECTRONICS (8)
  {
    id: 17,
    name: "Sony WH-1000XM4 Wireless Headphones",
    category: "electronics",
    price: 8999,
    image: "https://picsum.photos/seed/17/400/400",
    description:
      "Industry-leading noise cancelling with 30-hour battery life. Features Touch Sensor controls and speak-to-chat technology.",
    rating: 4.8,
    reviews: 1205,
  },
  {
    id: 18,
    name: "Spigen iPhone 15 TPU Phone Case",
    category: "electronics",
    price: 699,
    image: "https://picsum.photos/seed/18/400/400",
    description:
      "Military-grade drop protection with Air Cushion Technology. Features raised bezels to protect screen and camera. Slim profile design.",
    rating: 4.5,
    reviews: 876,
  },
  {
    id: 19,
    name: "Anker 65W USB-C GaN Charger",
    category: "electronics",
    price: 1299,
    image: "https://picsum.photos/seed/19/400/400",
    description:
      "Compact GaN charger with PowerIQ 3.0 technology. Charges laptop, tablet, and phone simultaneously. 65% smaller than standard chargers.",
    rating: 4.6,
    reviews: 654,
  },
  {
    id: 20,
    name: "boAt Xtend Smartwatch Pro",
    category: "electronics",
    price: 3499,
    image: "https://picsum.photos/seed/20/400/400",
    description:
      '1.69" HD display with 100+ watch faces. Features SpO2 monitoring, stress tracking, and 7-day battery life. IP68 water resistant.',
    rating: 4.3,
    reviews: 789,
  },
  {
    id: 21,
    name: "boAt Airdopes 141 TWS Earbuds",
    category: "electronics",
    price: 1499,
    image: "https://picsum.photos/seed/21/400/400",
    description:
      "True wireless earbuds with 42 hours total playback. Features 8mm drivers for immersive sound. ENx tech for clear calls.",
    rating: 4.2,
    reviews: 2341,
  },
  {
    id: 22,
    name: "Portronics 10000mAh Power Bank",
    category: "electronics",
    price: 999,
    image: "https://picsum.photos/seed/22/400/400",
    description:
      "Slim power bank with 10000mAh capacity. Features dual USB output and USB-C input. LED indicator shows remaining charge.",
    rating: 4.1,
    reviews: 567,
  },
  {
    id: 23,
    name: "Zebronics Wireless Keyboard & Mouse",
    category: "electronics",
    price: 899,
    image: "https://picsum.photos/seed/23/400/400",
    description:
      "2.4GHz wireless combo with 12 months battery life. Keyboard features whisper-quiet keys. Mouse has adjustable DPI settings.",
    rating: 4.0,
    reviews: 445,
  },
  {
    id: 24,
    name: "Philips 65W LED Bulb Pack of 4",
    category: "electronics",
    price: 299,
    image: "https://picsum.photos/seed/24/400/400",
    description:
      "Energy-saving LED bulbs with 6500K cool daylight. 15,000 hours lifetime. BEE 5-star rated for maximum energy efficiency.",
    rating: 4.4,
    reviews: 1123,
  },
];

const products = [
  // ── Skincare ──────────────────────────────────────────────
  {
    id: 1,
    name: "Radiance Vitamin C Serum",
    price: 34.99,
    category: "Skincare",
    description: "Brighten and even skin tone with our 15% Vitamin C serum. Reduces dark spots, boosts collagen, and leaves skin glowing.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop"
  },
  {
    id: 2,
    name: "Hydra-Boost Moisturizer",
    price: 28.50,
    category: "Skincare",
    description: "Deep hydration that lasts 48 hours. Hyaluronic acid + ceramides restore your skin barrier for a plump, dewy finish.",
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop"
  },
  {
    id: 3,
    name: "Rose Clay Purifying Mask",
    price: 22.00,
    category: "Skincare",
    description: "Draw out impurities and tighten pores with our kaolin clay mask infused with rose hip extract. Suitable for all skin types.",
    image: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=400&fit=crop"
  },
  {
    id: 4,
    name: "Gentle Foaming Cleanser",
    price: 18.99,
    category: "Skincare",
    description: "Sulfate-free daily cleanser that removes makeup and impurities without stripping your skin's natural oils.",
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=400&fit=crop"
  },
  {
    id: 5,
    name: "SPF 50 Sunscreen Fluid",
    price: 25.00,
    category: "Skincare",
    description: "Lightweight, invisible SPF50 sunscreen. Broad-spectrum UVA/UVB protection with a non-greasy, matte finish.",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop"
  },

  // ── Makeup ────────────────────────────────────────────────
  {
    id: 6,
    name: "Velvet Matte Lipstick",
    price: 19.99,
    category: "Makeup",
    description: "Long-lasting, transfer-proof formula in 12 stunning shades. Creamy application with a bold, velvety finish.",
    image: "https://images.unsplash.com/photo-1586495777744-4e6232bf4a92?w=400&h=400&fit=crop"
  },
  {
    id: 7,
    name: "Luminous Foundation SPF20",
    price: 42.00,
    category: "Makeup",
    description: "Buildable coverage foundation with SPF20. Available in 30 inclusive shades for a natural, skin-like finish.",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&h=400&fit=crop"
  },
  {
    id: 8,
    name: "24H Lengthening Mascara",
    price: 16.50,
    category: "Makeup",
    description: "Dramatic, volumizing mascara that lifts and separates every lash. Smudge-proof and flake-free for all-day wear.",
    image: "https://images.unsplash.com/photo-1591360236480-4ed861025fa1?w=400&h=400&fit=crop"
  },
  {
    id: 9,
    name: "Glow Highlighter Palette",
    price: 31.00,
    category: "Makeup",
    description: "Four shimmering shades — champagne, rose gold, bronze, and pearl — for a multi-dimensional, blinding glow.",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=400&fit=crop"
  },
  {
    id: 10,
    name: "Micro Precision Brow Pencil",
    price: 14.99,
    category: "Makeup",
    description: "Ultra-fine tip fills sparse brows with hair-like strokes. Waterproof formula with a spoolie brush on the other end.",
    image: "https://images.unsplash.com/photo-1503236823255-94609f598e71?w=400&h=400&fit=crop"
  },

  // ── Accessories ───────────────────────────────────────────
  {
    id: 11,
    name: "Rose Quartz Gua Sha",
    price: 24.99,
    category: "Accessories",
    description: "Authentic rose quartz gua sha tool to sculpt, lift, and depuff. Promotes lymphatic drainage and glowing skin.",
    image: "https://images.unsplash.com/photo-1607748862156-7c548e7e98f4?w=400&h=400&fit=crop"
  },
  {
    id: 12,
    name: "Silicone Cleansing Brush",
    price: 17.50,
    category: "Accessories",
    description: "Gentle sonic silicone brush removes 99% more makeup and dirt than hands alone. Waterproof, rechargeable USB.",
    image: "https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400&h=400&fit=crop"
  },
  {
    id: 13,
    name: "Travel Makeup Brush Set",
    price: 38.00,
    category: "Accessories",
    description: "8-piece professional brush set with synthetic bristles. Comes in a chic vegan-leather roll-up pouch.",
    image: "https://images.unsplash.com/photo-1526758097130-bab247274f58?w=400&h=400&fit=crop"
  },
  {
    id: 14,
    name: "Jade Facial Roller",
    price: 21.00,
    category: "Accessories",
    description: "Dual-ended jade roller to reduce puffiness, improve circulation, and enhance product absorption. Cool to the touch.",
    image: "https://images.unsplash.com/photo-1614870788000-b46c5a65f95b?w=400&h=400&fit=crop"
  },
  {
    id: 15,
    name: "Satin Pillowcase Set",
    price: 29.99,
    category: "Accessories",
    description: "Luxurious satin pillowcase duo in standard size. Reduces friction on skin and hair while you sleep. Machine washable.",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=400&fit=crop"
  }
];

module.exports = products;

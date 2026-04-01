/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Heart, 
  ShoppingBag, 
  X, 
  Menu, 
  ArrowUp, 
  Instagram, 
  ChevronRight,
  Leaf,
  Users,
  RefreshCw,
  Star
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';

// --- Components ---

const AnnouncementBar = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const hidden = sessionStorage.getItem('announcementHidden');
    if (hidden) setIsVisible(false);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem('announcementHidden', 'true');
  };

  if (!isVisible) return null;

  return (
    <div className="bg-brand-black text-white py-2 relative overflow-hidden z-50">
      <div className="flex whitespace-nowrap animate-marquee">
        <span className="mx-4 text-[10px] luxury-heading">FREE WORLDWIDE SHIPPING ON ORDERS OVER $250 · NEW COLLECTION NOW LIVE · FREE WORLDWIDE SHIPPING ON ORDERS OVER $250 · NEW COLLECTION NOW LIVE</span>
        <span className="mx-4 text-[10px] luxury-heading">FREE WORLDWIDE SHIPPING ON ORDERS OVER $250 · NEW COLLECTION NOW LIVE · FREE WORLDWIDE SHIPPING ON ORDERS OVER $250 · NEW COLLECTION NOW LIVE</span>
      </div>
      <button 
        onClick={handleClose}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-brand-gold transition-colors"
      >
        <X size={14} />
      </button>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
};

const Navbar = ({ cartCount }: { cartCount: number }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
        isScrolled ? 'bg-brand-ivory border-b border-brand-gold py-4' : 'bg-transparent py-8'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Left: Brand Name */}
          <a href="/" className={`text-2xl luxury-heading transition-colors duration-500 ${
            isScrolled ? 'text-brand-black' : 'text-brand-gold'
          }`}>
            AYOADE LUXURY
          </a>

          {/* Center: Nav Links (Desktop) */}
          <div className="hidden lg:flex items-center space-x-8">
            {['Collection', 'Lookbook', 'About', 'Sustainability', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className={`text-[10px] luxury-heading hover:text-brand-gold transition-colors duration-300 ${
                  isScrolled ? 'text-brand-black' : 'text-brand-ivory'
                }`}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Right: Icons */}
          <div className={`flex items-center space-x-6 transition-colors duration-500 ${
            isScrolled ? 'text-brand-black' : 'text-brand-ivory'
          }`}>
            <button className="hover:text-brand-gold transition-colors"><Search size={20} /></button>
            <button className="hover:text-brand-gold transition-colors"><Heart size={20} /></button>
            <button className="relative hover:text-brand-gold transition-colors">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-gold text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center luxury-heading">
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              className="lg:hidden hover:text-brand-gold transition-colors"
              onClick={() => setIsMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-brand-black z-50 flex flex-col items-center justify-center"
          >
            <button 
              className="absolute top-8 right-8 text-brand-ivory hover:text-brand-gold transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              <X size={32} />
            </button>
            <div className="flex flex-col items-center space-y-8">
              {['Collection', 'Lookbook', 'About', 'Sustainability', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  className="text-2xl luxury-heading text-brand-ivory hover:text-brand-gold transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  return (
    <section className="h-screen flex flex-col lg:flex-row overflow-hidden">
      {/* Left Half */}
      <div className="w-full lg:w-1/2 bg-brand-black flex items-center justify-center p-12 lg:p-24 relative">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-md"
        >
          <h1 className="text-5xl lg:text-7xl text-brand-gold font-serif leading-tight mb-6">
            Wear Your Heritage.<br />
            Own Your Power.
          </h1>
          <p className="text-brand-ivory font-light text-lg mb-10 leading-relaxed">
            The new collection — where African artistry meets global luxury. Crafted for the extraordinary.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <a href="#collection" className="luxury-button luxury-button-gold text-center">Shop The Collection</a>
            <a href="#lookbook" className="luxury-button luxury-button-outline text-center">View Lookbook</a>
          </div>
        </motion.div>
        {/* Vertical Divider */}
        <div className="hidden lg:block absolute right-0 top-1/4 bottom-1/4 w-[1px] bg-brand-gold opacity-30"></div>
      </div>

      {/* Right Half */}
      <div className="w-full lg:w-1/2 h-1/2 lg:h-full overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2 }}
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200" 
          alt="Luxury Fashion Model" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
    </section>
  );
};

const PhilosophyStrip = () => {
  return (
    <section className="py-24 bg-brand-ivory border-y border-brand-gold border-opacity-20">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto text-center px-6"
      >
        <div className="w-24 h-[1px] bg-brand-gold mx-auto mb-8"></div>
        <h2 className="text-3xl lg:text-4xl font-serif italic text-brand-black leading-relaxed">
          "Every stitch tells a story. Every garment is a statement."
        </h2>
        <div className="w-24 h-[1px] bg-brand-gold mx-auto mt-8"></div>
      </motion.div>
    </section>
  );
};

const CollectionShowcase = () => {
  const collections = [
    { 
      name: "ỌLỌRUN Series", 
      subtitle: "Divine Inspiration",
      img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800",
      large: true 
    },
    { 
      name: "Lagos Noir", 
      subtitle: "Urban Luxury",
      img: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800",
      large: false 
    },
    { 
      name: "Savanna Edit", 
      subtitle: "Earthy Tones",
      img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
      large: false 
    },
  ];

  return (
    <section id="collection" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-xs luxury-heading mb-4">The New Collection</h2>
          <p className="text-3xl font-serif">Crafted for those who refuse to be ordinary</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Large Image Left */}
          <div className="relative group overflow-hidden aspect-[3/4] lg:aspect-auto">
            <img 
              src={collections[0].img} 
              alt={collections[0].name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-brand-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-500 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100">
              <h3 className="text-brand-gold text-2xl luxury-heading mb-6">{collections[0].name}</h3>
              <button className="luxury-button luxury-button-gold">Shop Now</button>
            </div>
          </div>

          {/* Two Stacked Right */}
          <div className="flex flex-col gap-8">
            {collections.slice(1).map((col) => (
              <div key={col.name} className="relative group overflow-hidden aspect-[4/3]">
                <img 
                  src={col.img} 
                  alt={col.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-500 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100">
                  <h3 className="text-brand-gold text-xl luxury-heading mb-4">{col.name}</h3>
                  <button className="luxury-button luxury-button-gold py-2 px-6">Shop Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center">
          <button className="luxury-button luxury-button-black">View Full Collection</button>
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({ product, onAdd }: { product: any, onAdd: () => void }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="group relative bg-white p-4 border border-transparent hover:border-brand-gold transition-all duration-300"
    >
      <div className="relative aspect-[3/4] overflow-hidden mb-6">
        <img 
          src={product.img} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <button 
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="absolute top-4 right-4 text-brand-black hover:text-brand-gold transition-colors z-10"
        >
          <Heart size={20} fill={isWishlisted ? "#C9A84C" : "none"} color={isWishlisted ? "#C9A84C" : "currentColor"} />
        </button>
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button 
            onClick={onAdd}
            className="w-full luxury-button luxury-button-black py-3"
          >
            Add to Bag
          </button>
        </div>
      </div>
      <div className="text-center">
        <span className="text-[10px] luxury-heading text-gray-400 mb-2 block">{product.category}</span>
        <h3 className="text-lg font-serif mb-2">{product.name}</h3>
        <p className="text-brand-gold luxury-heading text-sm font-bold">{product.price}</p>
      </div>
    </motion.div>
  );
};

const FeaturedProducts = ({ onAdd }: { onAdd: () => void }) => {
  const products = [
    { name: "The Aso-Oke Blazer", category: "Outerwear", price: "$485", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600" },
    { name: "Lagos Night Dress", category: "Evening Wear", price: "$390", img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600" },
    { name: "Kente Trim Suit", category: "Tailoring", price: "$620", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600" },
    { name: "Ankara Power Coat", category: "Outerwear", price: "$550", img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600" },
  ];

  return (
    <section className="py-32 bg-brand-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-xs luxury-heading mb-4">Signature Pieces</h2>
          <p className="text-3xl font-serif italic">Exclusively Crafted for the Extraordinary</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, idx) => (
            <ProductCard key={idx} product={product} onAdd={onAdd} />
          ))}
        </div>
      </div>
    </section>
  );
};

const BrandStory = () => {
  return (
    <section id="about" className="flex flex-col lg:flex-row min-h-[80vh]">
      <div className="w-full lg:w-1/2 h-[500px] lg:h-auto overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200" 
          alt="Fabric Texture" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="w-full lg:w-1/2 bg-brand-black flex items-center justify-center p-12 lg:p-24">
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="max-w-lg"
        >
          <h2 className="text-4xl lg:text-5xl text-brand-gold font-serif mb-8">Born in Africa.<br />Built for the World.</h2>
          <div className="w-16 h-[1px] bg-brand-gold mb-8"></div>
          <div className="space-y-6 text-brand-ivory font-light leading-relaxed opacity-80">
            <p>AYOADE LUXURY was founded on the belief that African heritage is the ultimate luxury. Our journey began in the vibrant heart of Lagos, where tradition meets a futuristic global vision.</p>
            <p>Every garment we create is a masterpiece of craftsmanship, blending ancient weaving techniques with modern haute couture silhouettes. We don't just make clothes; we preserve legacy.</p>
            <p>Our vision is global. From the runways of Paris to the streets of New York, we carry the soul of Africa into the modern wardrobe of the world's most discerning individuals.</p>
          </div>
          <a href="#" className="inline-block mt-10 text-brand-gold luxury-heading text-xs border-b border-brand-gold pb-1 hover:opacity-70 transition-opacity">
            Discover Our Story
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const Sustainability = () => {
  const pillars = [
    { icon: <Leaf size={40} />, title: "Ethically Sourced", desc: "We partner directly with local farmers to source the finest organic cotton and silk." },
    { icon: <Users size={40} />, title: "Artisan Crafted", desc: "Every piece is handcrafted by master artisans, ensuring fair wages and community growth." },
    { icon: <RefreshCw size={40} />, title: "Sustainable Production", desc: "Zero-waste cutting techniques and eco-friendly dyes define our production cycle." },
  ];

  return (
    <section id="sustainability" className="py-32 bg-brand-ivory">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-xs luxury-heading mb-16">Made With Intention</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {pillars.map((p, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
              <div className="text-brand-gold mb-6">{p.icon}</div>
              <h3 className="text-xl luxury-heading mb-4">{p.title}</h3>
              <p className="text-gray-600 font-light leading-relaxed max-w-xs">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Lookbook = () => {
  const images = [
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600",
    "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600",
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600",
  ];

  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section id="lookbook" className="py-32 bg-brand-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16 flex justify-between items-end">
        <div>
          <h2 className="text-brand-gold luxury-heading text-xs mb-4">Lookbook — SS 2025</h2>
          <p className="text-brand-ivory text-3xl font-serif">The Visual Narrative</p>
        </div>
        <div className="hidden md:flex space-x-4">
          <button 
            onClick={() => scrollRef.current?.scrollBy({ left: -400, behavior: 'smooth' })}
            className="w-12 h-12 border border-brand-gold rounded-full flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-black transition-all"
          >
            <ChevronRight className="rotate-180" />
          </button>
          <button 
            onClick={() => scrollRef.current?.scrollBy({ left: 400, behavior: 'smooth' })}
            className="w-12 h-12 border border-brand-gold rounded-full flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-brand-black transition-all"
          >
            <ChevronRight />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex space-x-8 overflow-x-auto no-scrollbar px-6 lg:px-[calc((100vw-1280px)/2+24px)] cursor-grab active:cursor-grabbing"
      >
        {images.map((img, i) => (
          <div key={i} className="min-w-[300px] md:min-w-[450px] aspect-[2/3] border border-brand-gold border-opacity-20 overflow-hidden">
            <img src={img} alt={`Lookbook ${i}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" referrerPolicy="no-referrer" />
          </div>
        ))}
      </div>

      <div className="mt-20 text-center">
        <button className="luxury-button luxury-button-outline">View Full Lookbook</button>
      </div>
    </section>
  );
};

const Press = () => {
  const brands = ["Vogue", "Forbes", "CNN Style", "The Guardian", "Arise Magazine"];
  return (
    <section className="py-20 bg-white border-b border-brand-gold border-opacity-10">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-[10px] luxury-heading text-gray-400 mb-12">As Seen In</h2>
        <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          {brands.map((b) => (
            <span key={b} className="text-2xl font-serif italic tracking-widest">{b}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const reviews = [
    { name: "Amara K.", country: "London, UK", text: "The quality of the Aso-Oke blazer is unlike anything I've ever owned. Truly wearable art." },
    { name: "David O.", country: "Lagos, NG", text: "Finally, a brand that represents African luxury on a global stage with such precision and elegance." },
    { name: "Sophia M.", country: "New York, USA", text: "The fit is impeccable. I felt like royalty the moment I put on the Lagos Night Dress." },
  ];

  return (
    <section className="py-32 bg-brand-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-xs luxury-heading mb-20">Worn & Loved</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white p-10 border-l-4 border-brand-gold shadow-sm">
              <div className="flex text-brand-gold mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#C9A84C" />)}
              </div>
              <p className="text-gray-700 italic mb-8 leading-relaxed">"{r.text}"</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-brand-gold text-white rounded-full flex items-center justify-center luxury-heading text-[10px] mr-4">
                  {r.name.split(' ')[0][0]}{r.name.split(' ')[1][0]}
                </div>
                <div>
                  <p className="text-sm luxury-heading">{r.name}</p>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest">{r.country}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const InstagramFeed = () => {
  const images = [
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400",
    "https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=400",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400",
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400",
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400",
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <h2 className="text-xs luxury-heading mb-4">Follow the Movement</h2>
        <p className="text-xl font-serif text-brand-gold tracking-widest">@AYOADELUXURY</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
        {images.map((img, i) => (
          <div key={i} className="relative group overflow-hidden aspect-square">
            <img src={img} alt="Instagram" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-brand-gold bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
              <Instagram className="text-white" size={32} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-16 text-center">
        <button className="luxury-button luxury-button-black flex items-center mx-auto space-x-2">
          <Instagram size={16} />
          <span>Follow Us on Instagram</span>
        </button>
      </div>
    </section>
  );
};

const Newsletter = () => {
  return (
    <section className="py-32 bg-brand-black text-center px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto"
      >
        <h2 className="text-3xl lg:text-4xl text-brand-gold luxury-heading mb-6">Join the Ayoade Inner Circle</h2>
        <p className="text-brand-ivory font-light mb-12 opacity-80">Be first to access new collections, exclusive drops, and members-only events.</p>
        <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Your Email Address" 
            className="flex-grow bg-brand-ivory px-6 py-4 text-brand-black focus:outline-none luxury-heading text-xs"
          />
          <button className="luxury-button luxury-button-gold whitespace-nowrap">Join Now</button>
        </form>
        <p className="mt-6 text-[10px] text-brand-ivory opacity-40 luxury-heading">No spam. Unsubscribe anytime. For the select few.</p>
      </motion.div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-black pt-24 pb-12 px-6 border-t border-brand-gold border-opacity-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
        <div>
          <h3 className="text-brand-gold text-xl luxury-heading mb-6">AYOADE LUXURY</h3>
          <p className="text-brand-ivory opacity-60 font-light text-sm italic mb-8 leading-relaxed">"Luxury is not a price. It's a feeling."</p>
          <div className="flex space-x-4 text-brand-ivory opacity-60">
            <Instagram size={20} className="hover:text-brand-gold cursor-pointer transition-colors" />
            <Search size={20} className="hover:text-brand-gold cursor-pointer transition-colors" />
            <ShoppingBag size={20} className="hover:text-brand-gold cursor-pointer transition-colors" />
          </div>
        </div>
        <div>
          <h4 className="text-brand-ivory luxury-heading text-xs mb-8">Shop Links</h4>
          <ul className="space-y-4 text-brand-ivory opacity-60 text-sm font-light">
            <li className="hover:text-brand-gold cursor-pointer transition-colors">New Arrivals</li>
            <li className="hover:text-brand-gold cursor-pointer transition-colors">Men's Collection</li>
            <li className="hover:text-brand-gold cursor-pointer transition-colors">Women's Collection</li>
            <li className="hover:text-brand-gold cursor-pointer transition-colors">Accessories</li>
            <li className="hover:text-brand-gold cursor-pointer transition-colors">Exclusive Drops</li>
          </ul>
        </div>
        <div>
          <h4 className="text-brand-ivory luxury-heading text-xs mb-8">Help & Info</h4>
          <ul className="space-y-4 text-brand-ivory opacity-60 text-sm font-light">
            <li className="hover:text-brand-gold cursor-pointer transition-colors">Shipping & Returns</li>
            <li className="hover:text-brand-gold cursor-pointer transition-colors">Size Guide</li>
            <li className="hover:text-brand-gold cursor-pointer transition-colors">Sustainability</li>
            <li className="hover:text-brand-gold cursor-pointer transition-colors">Privacy Policy</li>
            <li className="hover:text-brand-gold cursor-pointer transition-colors">Terms of Service</li>
          </ul>
        </div>
        <div>
          <h4 className="text-brand-ivory luxury-heading text-xs mb-8">Contact Us</h4>
          <ul className="space-y-4 text-brand-ivory opacity-60 text-sm font-light">
            <li>Lagos Flagship Store</li>
            <li>Victoria Island, Lagos</li>
            <li>concierge@ayoadeluxury.com</li>
            <li>+234 800 AYOADE</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-brand-gold border-opacity-20 pt-8 flex flex-col md:row justify-between items-center">
        <p className="text-[10px] luxury-heading text-brand-ivory opacity-40 mb-4 md:mb-0">© 2026 AYOADE LUXURY. ALL RIGHTS RESERVED.</p>
        <div className="flex space-x-6 text-[10px] luxury-heading text-brand-ivory opacity-40">
          <a href="#" className="hover:text-brand-gold transition-colors">Privacy</a>
          <a href="#" className="hover:text-brand-gold transition-colors">Terms</a>
          <a href="#" className="hover:text-brand-gold transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

const Toast = ({ message, onHide }: { message: string, onHide: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onHide, 3000);
    return () => clearTimeout(timer);
  }, [onHide]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-brand-black text-brand-gold px-8 py-4 luxury-heading text-xs z-50 shadow-2xl border border-brand-gold"
    >
      {message} ✦
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = () => {
    setCartCount(prev => prev + 1);
    setToast("Added to your bag");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      <AnnouncementBar />
      <Navbar cartCount={cartCount} />
      
      <main>
        <Hero />
        <PhilosophyStrip />
        <CollectionShowcase />
        <FeaturedProducts onAdd={addToCart} />
        <BrandStory />
        <Sustainability />
        <Lookbook />
        <Press />
        <Reviews />
        <InstagramFeed />
        <Newsletter />
      </main>

      <Footer />

      {/* Floating Elements */}
      <AnimatePresence>
        {toast && <Toast message={toast} onHide={() => setToast(null)} />}
      </AnimatePresence>

      {/* Mobile Floating Shop Button */}
      <div className="lg:hidden fixed bottom-6 right-6 z-30">
        <button 
          onClick={() => document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-brand-gold text-white px-6 py-3 rounded-full luxury-heading text-[10px] shadow-xl flex items-center space-x-2"
        >
          <ShoppingBag size={14} />
          <span>Shop Now</span>
        </button>
      </div>

      {/* Back to Top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="hidden lg:flex fixed bottom-8 right-8 w-12 h-12 bg-white border border-brand-gold text-brand-gold items-center justify-center rounded-full shadow-lg hover:bg-brand-gold hover:text-white transition-all z-30"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

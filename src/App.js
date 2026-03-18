import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  MessageCircle,
  Send,
  Leaf,
  ShoppingCart,
  MapPin,
  Mail,
  Phone,
  ChevronRight,
  User,
  Hash,
  Smartphone,
  Search,
  CheckCircle,
  ShieldCheck,
  Star,
  ArrowRight,
  Activity,
  Eye,
  Droplets,
  Sparkles,
  Shirt,
  Coffee,
  Wind,
  Sun,
  Scissors,
  Package,
  Trash2,
  Plus,
  Minus,
  XCircle,
  Quote,
  Globe,
  TrendingUp,
  Award,
} from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState('Home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cookieAccepted, setCookieAccepted] = useState(false);
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      text: 'Hi! Looking for sustainable swaps? I can help you find the perfect eco-friendly products.',
      sender: 'bot',
    },
  ]);
  const [chatInput, setChatInput] = useState('');

  // God-Tier States
  const [scrolled, setScrolled] = useState(false);
  const [activeShopCategory, setActiveShopCategory] = useState('All Products');
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [showNewsletter, setShowNewsletter] = useState(false);

  // Scroll & Popup Logic
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);

    // Simulate OptinMonster Exit-Intent / Timed Popup
    const timer = setTimeout(() => {
      if (!sessionStorage.getItem('newsletterShown')) {
        setShowNewsletter(true);
        sessionStorage.setItem('newsletterShown', 'true');
      }
    }, 8000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  // Show Toast Notification
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  // Advanced Cart Logic (WooCommerce Simulation)
  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`Added ${product.name} to cart`);
    setIsCartOpen(true);
  };

  const updateQty = (id, delta) => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = item.qty + delta;
          return newQty > 0 ? { ...item, qty: newQty } : item;
        }
        return item;
      })
    );
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    showToast('Item removed from cart');
  };

  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const cartItemCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  // --- MOCK DATA (Upgraded) ---
  const menuLinks = ['Home', 'Shop', 'Our Mission', 'Blog', 'Contact Us'];
  const productCategories = [
    'Zero Waste',
    'Organic Apparel',
    'Eco-Home',
    'Vegan Beauty',
  ];
  const blogCategories = [
    'Sustainable Living',
    'Eco-Friendly Guides',
    'Brand News',
  ];

  // Prices converted to numeric for Cart calculations
  const products = [
    {
      id: 1,
      name: 'Bamboo Toothbrush Set',
      price: 399,
      category: 'Zero Waste',
      icon: <Leaf size={48} className="text-emerald-500" />,
      rating: 4.8,
      reviews: 124,
      gradient: 'from-emerald-50 to-teal-100',
      isBestseller: true,
    },
    {
      id: 2,
      name: 'Organic Cotton Tote',
      price: 599,
      category: 'Organic Apparel',
      icon: <ShoppingCart size={48} className="text-amber-500" />,
      rating: 4.9,
      reviews: 89,
      gradient: 'from-amber-50 to-orange-100',
    },
    {
      id: 3,
      name: 'Reusable Silicone Bags',
      price: 899,
      category: 'Eco-Home',
      icon: <ShieldCheck size={48} className="text-blue-500" />,
      rating: 4.7,
      reviews: 210,
      gradient: 'from-blue-50 to-indigo-100',
      isBestseller: true,
    },
    {
      id: 4,
      name: 'Vegan Hydration Serum',
      price: 1299,
      category: 'Vegan Beauty',
      icon: <Star size={48} className="text-rose-400" />,
      rating: 5.0,
      reviews: 56,
      gradient: 'from-rose-50 to-pink-100',
    },
    {
      id: 5,
      name: 'Stainless Steel Straws',
      price: 299,
      category: 'Zero Waste',
      icon: <Coffee size={48} className="text-emerald-500" />,
      rating: 4.6,
      reviews: 85,
      gradient: 'from-teal-50 to-emerald-100',
    },
    {
      id: 6,
      name: 'Beeswax Food Wraps',
      price: 549,
      category: 'Zero Waste',
      icon: <Package size={48} className="text-emerald-500" />,
      rating: 4.9,
      reviews: 210,
      gradient: 'from-green-50 to-emerald-100',
    },
    {
      id: 8,
      name: 'Hemp Basics Tee',
      price: 999,
      category: 'Organic Apparel',
      icon: <Shirt size={48} className="text-amber-500" />,
      rating: 4.8,
      reviews: 342,
      gradient: 'from-orange-50 to-amber-100',
      isBestseller: true,
    },
    {
      id: 14,
      name: 'Solid Shampoo Bar',
      price: 499,
      category: 'Vegan Beauty',
      icon: <Sparkles size={48} className="text-rose-400" />,
      rating: 4.7,
      reviews: 234,
      gradient: 'from-pink-50 to-rose-100',
    },
  ];

  const blogPosts = [
    {
      id: 1,
      title: '10 Simple Swaps for a Zero-Waste Kitchen',
      category: 'Eco-Friendly Guides',
      date: 'March 16, 2026',
      author: 'Jane Doe',
      excerpt:
        'Transforming your kitchen doesn’t have to happen overnight. Start with these simple, affordable sustainable swaps to reduce your daily carbon footprint.',
      yoast: {
        seo: 'good',
        readability: 'good',
        focusKeyphrase: 'zero-waste kitchen',
        words: 1250,
        metaDesc:
          'Learn how to transition to a zero-waste kitchen with 10 simple, affordable, and sustainable product swaps that benefit the environment.',
      },
    },
    {
      id: 2,
      title: 'Why Organic Cotton Matters',
      category: 'Sustainable Living',
      date: 'March 12, 2026',
      author: 'Mark Smith',
      excerpt:
        'Fast fashion is hurting our planet. Discover the environmental and social benefits of choosing certified organic cotton over synthetic alternatives.',
      yoast: {
        seo: 'ok',
        readability: 'good',
        focusKeyphrase: 'organic cotton benefits',
        words: 850,
        metaDesc:
          'Discover the environmental and social benefits of organic cotton and why making the switch from fast fashion is crucial for our planet.',
      },
    },
  ];

  const groupMembers = [
    {
      name: 'Harsh Kumar',
      roll: '56',
      email: 'harsh@mba.edu',
      mobile: '+91 7272953849',
    },
    {
      name: 'Vivek Kumar',
      roll: '31',
      email: 'vivek@mba.edu',
      mobile: '+91 7544927160',
    },
    {
      name: 'Govind Kumar Modi',
      roll: '44',
      email: 'govind@mba.edu',
      mobile: '+91 9570035825',
    },
    {
      name: 'Rahul Kumar Choudhary',
      roll: '38',
      email: 'rahul@mba.edu',
      mobile: '+91 9693940590',
    },
    {
      name: 'Abhishek Saini',
      roll: '37',
      email: 'abhishek@mba.edu',
      mobile: '+91 8949392806',
    },
    {
      name: 'Pawan Kumar Nayak',
      roll: '25',
      email: 'pawan@mba.edu',
      mobile: '+91 6205383670',
    },
    {
      name: 'MD Saeed Afridi',
      roll: '43',
      email: 'saeed@mba.edu',
      mobile: '+91 7903400500',
    },
    {
      name: 'Praveen Ravel Barla',
      roll: '02',
      email: 'praveen@mba.edu',
      mobile: '+91 6202980866',
    },
  ];

  const navigate = (view) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setChatMessages([...chatMessages, { text: chatInput, sender: 'user' }]);
    setChatInput('');
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          text: 'Thanks! One of our eco-guides will reply to you shortly.',
          sender: 'bot',
        },
      ]);
    }, 1000);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    showToast('Inquiry submitted successfully!');
  };

  // --- REUSABLE COMPONENTS ---
  const FormatPrice = ({ price }) =>
    `₹${price.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const PluginBadge = ({
    name,
    color = 'bg-blue-50 text-blue-700 border-blue-200',
  }) => (
    <div
      className={`flex items-center text-[10px] md:text-xs font-bold px-2 py-1 rounded-md border ${color} shadow-sm w-fit`}
    >
      <Activity size={12} className="mr-1" /> Plugin: {name}
    </div>
  );

  const YoastIndicator = ({ status, label }) => {
    const colors = {
      good: 'bg-green-500',
      ok: 'bg-amber-500',
      bad: 'bg-red-500',
    };
    return (
      <div className="flex items-center space-x-2 text-sm text-stone-600">
        <div
          className={`w-3 h-3 rounded-full ${colors[status]} shadow-inner`}
        ></div>
        <span className="font-medium">{label}</span>
      </div>
    );
  };

  const ProductCard = ({ prod, onAdd }) => (
    <div
      onClick={() => showToast(`Viewing details for ${prod.name}...`)}
      className="bg-white rounded-3xl shadow-sm border border-stone-200 overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col relative cursor-pointer"
    >
      {prod.isBestseller && (
        <div className="absolute top-4 right-4 z-10 bg-amber-500 text-stone-950 text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full shadow-md">
          Bestseller
        </div>
      )}
      <div
        className={`h-64 bg-gradient-to-br ${prod.gradient} flex items-center justify-center relative overflow-hidden`}
      >
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider text-stone-800 shadow-sm">
          {prod.category}
        </div>
        <div className="transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 drop-shadow-2xl">
          {prod.icon}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center space-x-1 mb-3">
          <Star size={14} className="text-amber-500 fill-current" />
          <span className="text-sm font-bold text-stone-700">
            {prod.rating}
          </span>
          <span className="text-sm text-stone-400">({prod.reviews})</span>
        </div>
        <h3 className="text-xl font-black text-stone-800 mb-2 leading-tight flex-grow group-hover:text-emerald-700 transition-colors">
          {prod.name}
        </h3>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-stone-100">
          <p className="text-2xl font-black text-emerald-800">
            <FormatPrice price={prod.price} />
          </p>
          <button
            onClick={(e) => {
              e.stopPropagation(); // Prevents the card onClick from firing
              onAdd();
            }}
            className="w-12 h-12 bg-stone-900 hover:bg-emerald-600 active:bg-emerald-700 active:scale-90 text-white rounded-full flex justify-center items-center transition-all shadow-md hover:shadow-lg"
            title="Add to Cart"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );

  // --- PAGE COMPONENTS ---
  const Home = () => (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <div className="bg-emerald-950 text-white pt-32 pb-24 px-6 text-center relative overflow-hidden">
        {/* Animated Background Patterns */}
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-emerald-400 via-transparent to-transparent"></div>
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none flex justify-between animate-pulse">
          <Leaf className="w-96 h-96 -ml-20 -mt-20 transform -rotate-45" />
          <Leaf className="w-96 h-96 -mr-20 mt-40 transform rotate-12" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center py-1.5 px-4 rounded-full bg-emerald-900/80 backdrop-blur-sm text-emerald-300 text-xs font-bold tracking-widest border border-emerald-700/50 shadow-xl">
              <Sparkles size={14} className="mr-2 text-amber-400" />{' '}
              AWARD-WINNING SUSTAINABLE BRAND
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight leading-tight">
            Earth-friendly essentials <br className="hidden md:block" />
            for an{' '}
            <span className="text-emerald-400 italic font-serif">
              elevated
            </span>{' '}
            life.
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl mx-auto mb-10 text-emerald-100 font-light max-w-3xl px-4 leading-relaxed">
            Shop beautifully curated, zero-waste products delivered to your door
            with 100% carbon-neutral shipping.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 px-4">
            <button
              onClick={() => navigate('Shop')}
              className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-emerald-950 font-black tracking-wide py-4 px-10 rounded-full active:scale-95 transition-all hover:scale-105 shadow-[0_0_30px_rgba(245,158,11,0.4)] flex items-center justify-center text-lg"
            >
              Shop the Collection <ArrowRight className="ml-2" size={22} />
            </button>
            <button
              onClick={() => navigate('Our Mission')}
              className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white font-bold py-4 px-10 rounded-full active:scale-95 transition-all border-2 border-white/20 flex items-center justify-center text-lg"
            >
              View Our Impact
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 pt-10 border-t border-white/10 flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center font-bold text-sm tracking-widest uppercase">
              <Award className="mr-2" /> Certified B-Corp
            </div>
            <div className="flex items-center font-bold text-sm tracking-widest uppercase">
              <Globe className="mr-2" /> 1% For The Planet
            </div>
            <div className="flex items-center font-bold text-sm tracking-widest uppercase">
              <Leaf className="mr-2" /> Vegan Certified
            </div>
          </div>
        </div>
      </div>

      {/* Value Props */}
      <div className="py-24 px-6 bg-stone-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 text-center">
          {[
            {
              icon: <ShieldCheck size={48} className="text-emerald-600" />,
              title: 'Verified Organic',
              desc: 'Sourced strictly from certified ethical and sustainable suppliers.',
            },
            {
              icon: <Leaf size={48} className="text-emerald-600" />,
              title: 'Carbon Neutral',
              desc: 'Emissions offset on every delivery at no extra cost to you.',
            },
            {
              icon: <CheckCircle size={48} className="text-emerald-600" />,
              title: 'Zero-Waste Packaging',
              desc: 'Orders arrive in 100% compostable or recyclable materials.',
            },
          ].map((feature, idx) => (
            <div
              key={idx}
              className="bg-white p-12 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-100 hover:-translate-y-2 transition-transform duration-300 group"
            >
              <div className="w-24 h-24 mx-auto bg-emerald-50 rounded-2xl rotate-3 group-hover:rotate-12 transition-transform duration-300 flex items-center justify-center mb-8">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-black mb-4 text-stone-800 tracking-tight">
                {feature.title}
              </h3>
              <p className="text-stone-600 text-lg leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Products (Marketing Element) */}
      <div className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-black text-stone-800 tracking-tight mb-2">
                Trending Sustainably
              </h2>
              <p className="text-stone-600 text-lg">
                Our community's favorite zero-waste swaps this week.
              </p>
            </div>
            <button
              onClick={() => navigate('Shop')}
              className="hidden md:flex items-center font-bold text-emerald-700 hover:text-emerald-800 active:scale-95 transition-all"
            >
              View All <ArrowRight size={20} className="ml-2" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products
              .filter((p) => p.isBestseller)
              .map((prod) => (
                <ProductCard
                  key={prod.id}
                  prod={prod}
                  onAdd={() => addToCart(prod)}
                />
              ))}
          </div>
        </div>
      </div>

      {/* Social Proof / Testimonials (God-Tier Marketing addition) */}
      <div className="py-24 px-6 bg-emerald-900 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <Quote
            size={48}
            className="mx-auto text-emerald-500 mb-8 opacity-50"
          />
          <h2 className="text-4xl font-black tracking-tight mb-16">
            Loved by 10,000+ Eco-Warriors
          </h2>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            {[
              {
                t: "The quality of the organic totes is unmatched. I've completely eliminated plastic bags from my life thanks to EcoVibe.",
                n: 'Sarah Jenkins',
                r: 'Verified Buyer',
              },
              {
                t: 'Shipping was incredibly fast and everything came in a beautiful compostable mailer. 10/10 will buy again.',
                n: 'Rahul Sharma',
                r: 'Eco-Enthusiast',
              },
              {
                t: 'The vegan hydration serum completely transformed my skincare routine. Plus, the glass bottle is easily recyclable!',
                n: 'Emily Chen',
                r: 'Verified Buyer',
              },
            ].map((test, i) => (
              <div
                key={i}
                className="bg-emerald-800/50 p-8 rounded-3xl border border-emerald-700"
              >
                <div className="flex text-amber-400 mb-4">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>
                <p className="text-emerald-50 text-lg leading-relaxed mb-6">
                  "{test.t}"
                </p>
                <div>
                  <div className="font-bold">{test.n}</div>
                  <div className="text-sm text-emerald-400">{test.r}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const Shop = () => {
    const filteredProducts =
      activeShopCategory === 'All Products'
        ? products
        : products.filter((p) => p.category === activeShopCategory);

    return (
      <div className="py-20 px-6 max-w-7xl mx-auto animate-in fade-in duration-500">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <PluginBadge
            name="WooCommerce Storefront"
            color="bg-purple-50 text-purple-700 border-purple-200 mb-4 mx-auto"
          />
          <h1 className="text-4xl md:text-6xl font-black text-stone-800 mb-6 tracking-tight">
            The Eco-Shop
          </h1>
          <p className="text-lg text-stone-600 leading-relaxed">
            Browse our collection of beautifully designed, everyday sustainable
            alternatives. Good for you, better for the planet.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          <button
            onClick={() => setActiveShopCategory('All Products')}
            className={`px-6 py-3 rounded-full text-sm font-bold tracking-wide transition-all active:scale-95 ${
              activeShopCategory === 'All Products'
                ? 'bg-emerald-800 text-white shadow-lg'
                : 'bg-white border border-stone-200 text-stone-600 hover:border-emerald-600 hover:text-emerald-700 shadow-sm'
            }`}
          >
            All Products
          </button>
          {productCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveShopCategory(cat)}
              className={`px-6 py-3 rounded-full text-sm font-bold tracking-wide transition-all active:scale-95 ${
                activeShopCategory === cat
                  ? 'bg-emerald-800 text-white shadow-lg'
                  : 'bg-white border border-stone-200 text-stone-600 hover:border-emerald-600 hover:text-emerald-700 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              prod={prod}
              onAdd={() => addToCart(prod)}
            />
          ))}
        </div>
      </div>
    );
  };

  const Blog = () => (
    <div className="py-20 px-6 max-w-7xl mx-auto animate-in fade-in duration-500 bg-stone-50 min-h-screen">
      <div className="mb-16 pb-8 flex flex-col md:flex-row md:items-end justify-between border-b border-stone-200">
        <div>
          <h1 className="text-5xl font-black text-stone-800 tracking-tight mb-4">
            The Journal
          </h1>
          <p className="text-xl text-stone-600">
            Insights, guides, and news for sustainable living.
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        <div className="lg:w-2/3 space-y-12">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-[2rem] shadow-sm border border-stone-200 overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="p-8 md:p-12">
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <span className="bg-emerald-100 text-emerald-800 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest">
                    {post.category}
                  </span>
                  <span className="text-stone-400 font-medium text-sm">
                    {post.date}
                  </span>
                </div>
                <h2
                  onClick={() => showToast(`Opening article: ${post.title}...`)}
                  className="text-3xl md:text-4xl font-black mb-6 text-stone-800 leading-tight hover:text-emerald-700 cursor-pointer transition-colors"
                >
                  {post.title}
                </h2>
                <p className="text-stone-600 text-lg mb-8 leading-relaxed">
                  {post.excerpt}
                </p>

                <button
                  onClick={() => showToast(`Opening article: ${post.title}...`)}
                  className="text-emerald-700 font-black tracking-wide flex items-center hover:text-emerald-800 transition-colors mb-12 active:scale-95 origin-left"
                >
                  READ FULL ARTICLE <ArrowRight size={20} className="ml-2" />
                </button>

                {/* --- ADVANCED YOAST SEO PLUGIN SIMULATION --- */}
                <div className="bg-stone-50 rounded-2xl border border-stone-200 p-6 relative">
                  <div className="absolute -top-3 right-6">
                    <PluginBadge
                      name="Yoast SEO Premium"
                      color="bg-purple-100 text-purple-800 border-purple-200"
                    />
                  </div>

                  <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-stone-200">
                    <div className="bg-[#A4286A] text-white p-2 rounded-lg">
                      <Activity size={20} />
                    </div>
                    <h4 className="font-black text-stone-800">
                      SEO Analysis & SERP Preview
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Google SERP Preview */}
                    <div className="bg-white border border-stone-200 p-4 rounded-xl shadow-sm">
                      <div className="text-[10px] text-stone-400 uppercase font-bold tracking-wider mb-2">
                        Google Mobile Preview
                      </div>
                      <div className="flex items-center space-x-2 mb-1">
                        <div className="w-6 h-6 bg-stone-200 rounded-full flex items-center justify-center">
                          <Globe size={12} className="text-stone-500" />
                        </div>
                        <div className="text-xs text-[#202124]">
                          ecovibeessentials.com{' '}
                          <span className="text-stone-400">
                            › blog ›{' '}
                            {post.yoast.focusKeyphrase.replace(/\s+/g, '-')}
                          </span>
                        </div>
                      </div>
                      <div className="text-[#1a0dab] text-lg font-normal font-sans mb-1 cursor-pointer hover:underline truncate">
                        {post.title} - EcoVibe
                      </div>
                      <div className="text-[#4d5156] text-sm leading-snug line-clamp-2">
                        {post.date} — {post.yoast.metaDesc}
                      </div>
                    </div>

                    <div className="space-y-4 flex flex-col justify-center">
                      <div className="space-y-3 bg-white p-4 rounded-xl border border-stone-100">
                        <YoastIndicator
                          status={post.yoast.seo}
                          label={`SEO Score: ${post.yoast.seo.toUpperCase()}`}
                        />
                        <YoastIndicator
                          status={post.yoast.readability}
                          label={`Readability: ${post.yoast.readability.toUpperCase()}`}
                        />
                      </div>
                      <div className="flex justify-between items-center text-sm px-2">
                        <span className="text-stone-500 font-medium">
                          Focus Keyphrase:
                        </span>
                        <span className="font-bold text-stone-800 bg-stone-200 px-2 py-0.5 rounded">
                          {post.yoast.focusKeyphrase}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Sidebar: Widgets */}
        <aside className="lg:w-1/3 space-y-10">
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-stone-200">
            <h3 className="text-sm font-black uppercase tracking-widest mb-6 text-stone-800 flex items-center">
              <Search size={18} className="mr-3 text-emerald-600" /> Search
              Journal
            </h3>
            <div className="relative">
              <input
                type="text"
                placeholder="Search topics..."
                className="w-full p-4 pr-12 text-base md:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all appearance-none font-medium"
              />
              <button
                onClick={() => showToast('Performing search...')}
                className="absolute right-3 top-3.5 text-stone-400 hover:text-emerald-600 active:scale-90 transition-transform"
              >
                <Search size={20} />
              </button>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-stone-200">
            <h3 className="text-sm font-black uppercase tracking-widest mb-6 text-stone-800">
              Categories
            </h3>
            <ul className="space-y-2">
              {blogCategories.map((cat, i) => (
                <li key={i} className="group">
                  <button
                    onClick={() => showToast(`Filtering by ${cat}...`)}
                    className="w-full flex items-center justify-between text-stone-600 hover:text-emerald-700 font-bold py-3 border-b border-stone-50 group-last:border-0 transition-colors active:scale-[0.98]"
                  >
                    <span>{cat}</span>
                    <ChevronRight
                      size={18}
                      className="text-stone-300 group-hover:text-emerald-500 transform group-hover:translate-x-1 transition-all"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );

  const Contact = () => (
    <div className="py-20 px-6 max-w-7xl mx-auto animate-in fade-in duration-500">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl md:text-6xl font-black text-stone-800 mb-6 tracking-tight">
          Get in Touch
        </h1>
        <p className="text-lg text-stone-600 leading-relaxed">
          Questions about your order, our sustainable practices, or bulk
          corporate gifting? Send us a message.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-12 mb-24">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-stone-50 p-8 rounded-[2rem] border border-stone-200 hover:border-emerald-300 transition-colors flex items-start space-x-5 cursor-default group">
            <div className="bg-white p-4 rounded-2xl shadow-sm text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <MapPin size={24} />
            </div>
            <div>
              <h3 className="font-black text-lg text-stone-800 mb-2">
                Headquarters
              </h3>
              <p className="text-stone-600 leading-relaxed font-medium">
                EcoSpace Business Park
                <br />
                Outer Ring Road, Bellandur
                <br />
                Bengaluru, Karnataka 560103
              </p>
            </div>
          </div>
          <a
            href="mailto:hello@ecovibeessentials.com"
            className="block bg-stone-50 p-8 rounded-[2rem] border border-stone-200 hover:border-emerald-300 transition-colors flex items-start space-x-5 active:scale-[0.98] group"
          >
            <div className="bg-white p-4 rounded-2xl shadow-sm text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <Mail size={24} />
            </div>
            <div>
              <h3 className="font-black text-lg text-stone-800 mb-2">
                Email Us
              </h3>
              <p className="text-stone-600 font-medium break-all">
                hello@ecovibeessentials.com
              </p>
            </div>
          </a>
          <a
            href="tel:+9118001234567"
            className="block bg-stone-50 p-8 rounded-[2rem] border border-stone-200 hover:border-emerald-300 transition-colors flex items-start space-x-5 active:scale-[0.98] group"
          >
            <div className="bg-white p-4 rounded-2xl shadow-sm text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <Phone size={24} />
            </div>
            <div>
              <h3 className="font-black text-lg text-stone-800 mb-2">
                Call Us
              </h3>
              <p className="text-stone-600 font-medium">+91 1800 123 4567</p>
            </div>
          </a>
        </div>

        <div className="lg:col-span-3 bg-white p-8 md:p-12 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-stone-100 relative overflow-hidden">
          <div className="absolute top-6 right-6">
            <PluginBadge name="WPForms Pro" />
          </div>

          <h2 className="text-3xl font-black mb-8 text-stone-800 mt-8 md:mt-0">
            Drop us a line
          </h2>
          <form onSubmit={handleFormSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-stone-500 mb-2">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  required
                  type="text"
                  className="w-full p-4 text-base md:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all appearance-none font-medium"
                  placeholder="Jane"
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-stone-500 mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  className="w-full p-4 text-base md:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all appearance-none font-medium"
                  placeholder="Doe"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-stone-500 mb-2">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                required
                type="email"
                className="w-full p-4 text-base md:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all appearance-none font-medium"
                placeholder="jane@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-stone-500 mb-2">
                Message <span className="text-red-500">*</span>
              </label>
              <textarea
                required
                rows="4"
                className="w-full p-4 text-base md:text-sm bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all appearance-none font-medium"
                placeholder="How can we help your sustainable journey?"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-800 hover:bg-emerald-700 active:scale-[0.98] text-white font-black tracking-wide py-5 rounded-xl transition-all shadow-lg shadow-emerald-900/20 flex items-center justify-center text-lg"
            >
              Send Message <Send size={20} className="ml-3" />
            </button>
          </form>
        </div>
      </div>

      {/* Required Rubric: Group Members Table */}
      <div className="bg-white border border-stone-200 rounded-[2.5rem] overflow-hidden shadow-xl mt-16 max-w-full">
        <div className="bg-stone-900 text-white p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between relative overflow-hidden">
          <div className="absolute -right-20 -top-20 opacity-10">
            <Leaf size={250} />
          </div>
          <div className="relative z-10 mb-6 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-black flex items-center mb-3">
              <User className="mr-4 text-emerald-400" size={36} /> Project Team
            </h2>
            <p className="text-stone-400 text-sm md:text-base font-bold tracking-widest uppercase">
              MBA Assignment 1 - Digital Marketing
            </p>
          </div>
          <div className="relative z-10 self-start md:self-auto bg-stone-800 px-6 py-3 rounded-xl border border-stone-700 shadow-inner">
            <span className="text-sm font-mono font-bold text-stone-300">
              <span className="text-emerald-400 text-lg mr-2">8</span> Members
            </span>
          </div>
        </div>

        <div className="overflow-x-auto w-full p-4">
          <table className="w-full text-left border-collapse whitespace-nowrap min-w-[800px]">
            <thead>
              <tr>
                <th className="p-6 font-black text-xs uppercase tracking-widest text-stone-400 border-b-2 border-stone-100">
                  Name
                </th>
                <th className="p-6 font-black text-xs uppercase tracking-widest text-stone-400 border-b-2 border-stone-100">
                  <Hash
                    size={16}
                    className="inline mr-2 -mt-1 text-emerald-500"
                  />{' '}
                  Roll No.
                </th>
                <th className="p-6 font-black text-xs uppercase tracking-widest text-stone-400 border-b-2 border-stone-100">
                  <Mail
                    size={16}
                    className="inline mr-2 -mt-1 text-emerald-500"
                  />{' '}
                  Email ID
                </th>
                <th className="p-6 font-black text-xs uppercase tracking-widest text-stone-400 border-b-2 border-stone-100">
                  <Smartphone
                    size={16}
                    className="inline mr-2 -mt-1 text-emerald-500"
                  />{' '}
                  Mobile No.
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {groupMembers.map((member, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-stone-50 transition-colors group"
                >
                  <td className="p-6 text-stone-800 font-bold flex items-center text-lg">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm mr-4 font-black flex-shrink-0 group-hover:scale-110 transition-transform">
                      {member.name.charAt(0)}
                    </div>
                    {member.name}
                  </td>
                  <td className="p-6 text-stone-500 font-mono text-base group-hover:text-stone-800 transition-colors">
                    #{member.roll}
                  </td>
                  <td className="p-6">
                    <a
                      href={`mailto:${member.email}`}
                      className="text-emerald-600 hover:text-emerald-800 font-bold transition-colors"
                    >
                      {member.email}
                    </a>
                  </td>
                  <td className="p-6 text-stone-600 font-bold">
                    {member.mobile}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const MissionPage = () => (
    <div className="py-24 px-6 max-w-5xl mx-auto animate-in fade-in duration-700">
      <div className="text-center mb-20">
        <Leaf size={64} className="text-emerald-400 mx-auto mb-8" />
        <h1 className="text-5xl md:text-7xl font-black mb-6 text-stone-800 tracking-tight">
          Purpose over Profit.
        </h1>
        <p className="text-stone-600 text-xl max-w-3xl mx-auto leading-relaxed">
          We believe that business should be a force for good. Our mission is to
          make sustainable living accessible without compromising on quality or
          the health of our planet.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-24">
        {[
          { stat: '50k+', label: 'Trees Planted', icon: <Leaf /> },
          { stat: '10k lbs', label: 'Plastic Diverted', icon: <Trash2 /> },
          { stat: '100%', label: 'Carbon Neutral', icon: <Wind /> },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-emerald-900 text-white p-10 rounded-3xl text-center shadow-xl"
          >
            <div className="text-emerald-400 flex justify-center mb-4 opacity-50">
              {item.icon}
            </div>
            <div className="text-5xl font-black mb-2">{item.stat}</div>
            <div className="font-bold tracking-widest uppercase text-xs text-emerald-200">
              {item.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col font-sans bg-stone-50 text-stone-900 selection:bg-emerald-200 selection:text-emerald-900 relative">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-24 left-1/2 transform -translate-x-1/2 z-[100] bg-stone-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center font-bold text-sm animate-in slide-in-from-top-5 fade-in duration-300">
          <CheckCircle size={16} className="text-emerald-400 mr-2" />
          {toast}
        </div>
      )}

      {/* HEADER MENU */}
      <header
        className={`fixed top-0 w-full z-40 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-stone-200 py-3 shadow-sm'
            : 'bg-white border-transparent py-4 md:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div
            className="text-xl md:text-2xl font-black text-emerald-950 tracking-tighter cursor-pointer flex items-center active:scale-95 transition-transform"
            onClick={() => navigate('Home')}
          >
            <Leaf
              className="mr-2 text-amber-500 drop-shadow-sm flex-shrink-0"
              size={28}
            />
            ECOVIBE
            <span className="text-stone-400 font-light ml-1 hidden sm:inline">
              ESSENTIALS
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-10">
            {menuLinks.map((link) => (
              <button
                key={link}
                onClick={() => navigate(link)}
                className={`text-sm font-black uppercase tracking-widest transition-all ${
                  currentView === link
                    ? 'text-emerald-700 relative after:absolute after:-bottom-2 after:left-0 after:w-full after:h-0.5 after:bg-emerald-600'
                    : 'text-stone-500 hover:text-emerald-600 hover:-translate-y-0.5'
                }`}
              >
                {link}
              </button>
            ))}
            <div className="h-6 w-px bg-stone-200"></div>
            <button
              onClick={() => setIsCartOpen(true)}
              className="text-stone-700 hover:text-emerald-700 active:scale-90 relative p-2.5 bg-stone-100 rounded-full transition-all group"
            >
              <ShoppingCart
                size={20}
                className="group-hover:scale-110 transition-transform"
              />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-emerald-950 text-[10px] font-black h-5 w-5 rounded-full flex items-center justify-center shadow-sm">
                  {cartItemCount}
                </span>
              )}
            </button>
          </nav>

          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={() => setIsCartOpen(true)}
              className="text-stone-700 relative p-2 bg-stone-100 rounded-full active:scale-90 transition-transform"
            >
              <ShoppingCart size={20} />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-emerald-950 text-[10px] font-black h-5 w-5 rounded-full flex items-center justify-center shadow-sm">
                  {cartItemCount}
                </span>
              )}
            </button>
            <button
              className="text-stone-800 p-2 bg-stone-100 rounded-lg active:scale-90 transition-transform"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <nav className="md:hidden bg-white border-t border-stone-100 px-6 py-4 flex flex-col space-y-2 shadow-2xl absolute w-full top-full left-0 z-50 max-h-[80vh] overflow-y-auto">
            {menuLinks.map((link) => (
              <button
                key={link}
                onClick={() => navigate(link)}
                className={`text-left text-lg font-black py-4 border-b border-stone-50 ${
                  currentView === link
                    ? 'text-emerald-700'
                    : 'text-stone-600 active:text-emerald-600'
                }`}
              >
                {link}
              </button>
            ))}
          </nav>
        )}
      </header>

      <div className="h-20 md:h-24"></div>

      <main className="flex-grow">
        {currentView === 'Home' && <Home />}
        {currentView === 'Shop' && <Shop />}
        {currentView === 'Blog' && <Blog />}
        {currentView === 'Contact Us' && <Contact />}
        {currentView === 'Our Mission' && <MissionPage />}
      </main>

      {/* FOOTER */}
      <footer className="bg-stone-950 text-stone-400 py-16 md:py-24 px-6 relative overflow-hidden">
        <Leaf className="absolute -bottom-20 -right-20 text-stone-900 w-96 h-96 opacity-50" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 relative z-10">
          <div className="col-span-1 sm:col-span-2 md:col-span-1">
            <div className="text-2xl font-black text-white tracking-tighter mb-6 flex items-center">
              <Leaf className="mr-2 text-amber-500" size={24} /> ECOVIBE
            </div>
            <p className="text-sm mb-6 leading-relaxed font-medium">
              Making the world a little greener, one beautiful order at a time.
              Join the sustainable revolution.
            </p>
          </div>

          <div>
            <h4 className="text-white font-black mb-6 uppercase text-xs tracking-widest">
              Shop Collection
            </h4>
            <ul className="space-y-4 text-sm font-bold">
              {productCategories.map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => navigate('Shop')}
                    className="hover:text-emerald-400 active:opacity-70 transition-colors"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black mb-6 uppercase text-xs tracking-widest">
              Company Pages
            </h4>
            <ul className="space-y-4 text-sm font-bold">
              {menuLinks.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => navigate(link)}
                    className="hover:text-emerald-400 active:opacity-70 transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 md:col-span-1">
            <h4 className="text-white font-black mb-6 uppercase text-xs tracking-widest">
              Secure Payments
            </h4>
            <p className="text-xs mb-4 font-medium">
              We accept all major credit cards and secure payment methods.
            </p>
            <div className="flex space-x-3">
              <div className="h-10 w-16 bg-stone-800 rounded-lg"></div>
              <div className="h-10 w-16 bg-stone-800 rounded-lg"></div>
              <div className="h-10 w-16 bg-stone-800 rounded-lg"></div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center text-xs text-stone-500 font-bold tracking-widest uppercase text-center md:text-left relative z-10">
          <p className="mb-4 md:mb-0">
            © 2026 EcoVibe Essentials. MBA Assignment.
          </p>
          <div className="flex space-x-6">
            <span
              onClick={() => showToast('Opening Privacy Policy...')}
              className="cursor-pointer hover:text-stone-300 transition-colors"
            >
              Privacy
            </span>
            <span
              onClick={() => showToast('Opening Terms of Service...')}
              className="cursor-pointer hover:text-stone-300 transition-colors"
            >
              Terms
            </span>
          </div>
        </div>
      </footer>

      {/* --- WOOCOMMERCE CART DRAWER SIMULATION --- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[70] flex justify-end">
          <div
            className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm"
            onClick={() => setIsCartOpen(false)}
          ></div>
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            <div className="p-6 border-b border-stone-100 flex justify-between items-center bg-stone-50">
              <h2 className="text-xl font-black text-stone-800 flex items-center">
                <ShoppingCart className="mr-2 text-emerald-600" /> Your Cart (
                {cartItemCount})
              </h2>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-stone-200 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="text-center text-stone-500 mt-20 flex flex-col items-center">
                  <ShoppingCart size={48} className="mb-4 opacity-20" />
                  <p className="font-bold text-lg">Your cart is empty.</p>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('Shop');
                    }}
                    className="mt-6 text-emerald-600 font-bold hover:underline"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex space-x-4 border-b border-stone-100 pb-6"
                  >
                    <div
                      className={`w-20 h-20 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center flex-shrink-0`}
                    >
                      <div className="scale-75">{item.icon}</div>
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-stone-800 leading-tight pr-4">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-stone-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="text-emerald-700 font-black mt-1">
                        <FormatPrice price={item.price} />
                      </p>
                      <div className="flex items-center space-x-3 mt-3">
                        <div className="flex items-center bg-stone-100 rounded-lg p-1">
                          <button
                            onClick={() => updateQty(item.id, -1)}
                            className="w-6 h-6 flex items-center justify-center hover:bg-white rounded-md shadow-sm transition-colors text-stone-600"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-8 text-center text-sm font-bold">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => updateQty(item.id, 1)}
                            className="w-6 h-6 flex items-center justify-center hover:bg-white rounded-md shadow-sm transition-colors text-stone-600"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-6 border-t border-stone-100 bg-stone-50">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-stone-600 font-bold text-lg">
                    Subtotal
                  </span>
                  <span className="text-2xl font-black text-stone-900">
                    <FormatPrice price={cartTotal} />
                  </span>
                </div>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    showToast('Redirecting to Secure Checkout portal...');
                  }}
                  className="w-full bg-emerald-800 hover:bg-emerald-700 active:scale-[0.98] text-white font-black py-4 rounded-xl transition-all shadow-lg text-lg flex justify-center items-center"
                >
                  Secure Checkout <ShieldCheck size={20} className="ml-2" />
                </button>
                <p className="text-center text-xs text-stone-500 mt-4 font-medium flex justify-center items-center">
                  <Leaf size={12} className="mr-1 text-emerald-500" /> Carbon
                  neutral shipping included
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- OPTINMONSTER LEAD GEN SIMULATION --- */}
      {showNewsletter && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm"
            onClick={() => setShowNewsletter(false)}
          ></div>
          <div className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-500">
            <button
              onClick={() => setShowNewsletter(false)}
              className="absolute top-4 right-4 z-10 bg-white/50 hover:bg-white p-2 rounded-full text-stone-500 transition-colors"
            >
              <X size={20} />
            </button>
            <div className="bg-emerald-900 text-white p-10 text-center relative">
              <div className="absolute top-4 left-4">
                <PluginBadge
                  name="OptinMonster"
                  color="bg-white/20 text-white border-white/10"
                />
              </div>
              <GiftIcon className="w-16 h-16 mx-auto mb-4 text-amber-400" />
              <h2 className="text-3xl font-black mb-2 tracking-tight">
                Wait, don't leave!
              </h2>
              <p className="text-emerald-200">
                Take 15% off your first eco-friendly order.
              </p>
            </div>
            <div className="p-10 text-center">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setShowNewsletter(false);
                  showToast('Discount code sent to email!');
                }}
                className="space-y-4"
              >
                <input
                  required
                  type="email"
                  placeholder="Enter your email"
                  className="w-full p-4 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-emerald-500 font-medium text-center"
                />
                <button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-black py-4 rounded-xl transition-all shadow-md"
                >
                  Reveal My Promo Code
                </button>
              </form>
              <button
                onClick={() => setShowNewsletter(false)}
                className="mt-6 text-sm text-stone-400 hover:text-stone-600 font-bold underline"
              >
                No thanks, I prefer paying full price.
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- TIDIO CHATBOT SIMULATION --- */}
      <div
        className={`fixed bottom-6 right-6 z-[60] transition-all duration-500`}
      >
        {chatbotOpen ? (
          <div className="bg-white w-[calc(100vw-2rem)] sm:w-96 max-h-[75vh] sm:max-h-[600px] h-[450px] rounded-3xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] border border-stone-200 overflow-hidden flex flex-col animate-in slide-in-from-bottom-10 fade-in duration-300 origin-bottom-right">
            <div className="bg-gradient-to-r from-stone-900 to-emerald-900 text-white p-5 flex justify-between items-center relative flex-shrink-0">
              <div className="hidden sm:block absolute top-3 right-14">
                <PluginBadge
                  name="Tidio Chat"
                  color="bg-white/10 text-white border-white/20"
                />
              </div>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="bg-white p-2.5 rounded-full text-emerald-700">
                    <Leaf size={18} />
                  </div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-stone-900 rounded-full"></div>
                </div>
                <div>
                  <div className="font-black text-base leading-none mb-1">
                    EcoBot Support
                  </div>
                  <div className="text-xs text-emerald-200 font-medium">
                    Online • Replies instantly
                  </div>
                </div>
              </div>
              <button
                onClick={() => setChatbotOpen(false)}
                className="hover:bg-white/20 active:bg-white/30 p-2 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-grow p-5 overflow-y-auto bg-stone-50 space-y-5">
              <div className="text-center text-xs font-bold text-stone-400 my-2">
                Today at{' '}
                {new Date().toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </div>
              {chatMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.sender === 'bot' && (
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                      <Leaf size={14} className="text-emerald-700" />
                    </div>
                  )}
                  <div
                    className={`max-w-[85%] sm:max-w-[75%] p-4 text-sm font-medium shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-emerald-800 text-white rounded-3xl rounded-br-sm'
                        : 'bg-white text-stone-800 border border-stone-200 rounded-3xl rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleChatSubmit}
              className="p-4 sm:p-5 bg-white border-t border-stone-100 flex items-center flex-shrink-0"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask us anything..."
                className="flex-grow p-4 text-base md:text-sm bg-stone-50 border border-stone-200 rounded-full px-5 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium mr-3 transition-all appearance-none"
              />
              <button
                type="submit"
                className="bg-emerald-800 text-white p-4 rounded-full hover:bg-emerald-700 active:scale-90 transition-all shadow-md flex-shrink-0"
              >
                <Send size={18} className="ml-0.5" />
              </button>
            </form>
          </div>
        ) : (
          <button
            onClick={() => setChatbotOpen(true)}
            className="group relative bg-emerald-800 hover:bg-emerald-700 text-white p-5 sm:p-6 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center border-4 border-white/50"
          >
            <span className="hidden sm:block absolute -top-14 right-0 bg-stone-900 text-white text-sm font-black tracking-wide px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
              Chat with us 👋
            </span>
            <MessageCircle size={32} />
            <div className="absolute top-0 right-0 w-4 h-4 bg-red-500 border-[3px] border-emerald-800 rounded-full animate-ping opacity-75"></div>
            <div className="absolute top-0 right-0 w-4 h-4 bg-red-500 border-[3px] border-emerald-800 rounded-full"></div>
          </button>
        )}
      </div>

      {/* --- COOKIE CONSENT BANNER --- */}
      {!cookieAccepted && (
        <div className="fixed bottom-0 left-0 w-full bg-stone-900/95 backdrop-blur-md text-white p-5 pb-8 sm:pb-5 z-[60] flex flex-col lg:flex-row items-center justify-between shadow-[0_-20px_40px_rgba(0,0,0,0.3)] border-t border-stone-700 animate-in slide-in-from-bottom-full duration-700">
          <div className="flex items-start lg:items-center mb-4 lg:mb-0 max-w-3xl w-full">
            <div className="bg-amber-500/20 p-2 rounded-lg mr-4 hidden sm:block flex-shrink-0">
              <Eye size={24} className="text-amber-400" />
            </div>
            <div>
              <p className="text-sm font-bold mb-1 flex items-center">
                Cookie Consent Plugin Simulation
              </p>
              <p className="text-xs text-stone-400 leading-relaxed">
                We use cookies to offer you a better shopping experience and
                analyze site traffic. By continuing, you agree to our policies.
              </p>
            </div>
          </div>
          <div className="flex space-x-3 w-full lg:w-auto">
            <button
              onClick={() => setCookieAccepted(true)}
              className="flex-1 lg:flex-none bg-stone-800 hover:bg-stone-700 active:bg-stone-600 text-white text-sm py-3 px-6 rounded-lg transition-colors font-medium"
            >
              Decline
            </button>
            <button
              onClick={() => {
                setCookieAccepted(true);
                showToast('Cookie preferences saved!');
              }}
              className="flex-1 lg:flex-none bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 active:scale-95 text-white text-sm py-3 px-8 rounded-lg transition-all font-bold shadow-lg shadow-emerald-900/50"
            >
              Accept All
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Simple internal icon for Newsletter
const GiftIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 12 20 22 4 22 4 12"></polyline>
    <rect x="2" y="7" width="20" height="5"></rect>
    <line x1="12" y1="22" x2="12" y2="7"></line>
    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"></path>
    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"></path>
  </svg>
);

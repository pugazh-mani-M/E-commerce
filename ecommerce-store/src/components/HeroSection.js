import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiShield, FiTruck, FiRefreshCw } from 'react-icons/fi';

const features = [
  { icon: FiTruck, title: 'Free Shipping', desc: 'On orders over ₹4,150' },
  { icon: FiShield, title: 'Secure Payment', desc: '100% protected' },
  { icon: FiRefreshCw, title: 'Easy Returns', desc: '30-day policy' },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-primary-900 via-primary-700 to-primary-500">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
          <span className="badge bg-accent-500/20 text-accent-400 border border-accent-500/30 mb-4">
            🔥 New Arrivals Every Week
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mt-3">
            Discover Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent-400 to-yellow-300">
              Perfect Style
            </span>
          </h1>
          <p className="mt-5 text-lg text-primary-100 max-w-md leading-relaxed">
            Shop thousands of premium products across electronics, fashion, and more — all at unbeatable prices.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link to="/products" className="btn-primary flex items-center gap-2 bg-accent-500 hover:bg-accent-600 shadow-accent-500/30">
              Shop Now <FiArrowRight />
            </Link>
            <Link to="/products?category=electronics" className="btn-secondary text-white border-white/30 bg-white/10 hover:bg-white/20">
              Explore Electronics
            </Link>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-10">
            {[['10K+', 'Products'], ['50K+', 'Customers'], ['4.9★', 'Rating']].map(([val, label]) => (
              <div key={label}>
                <div className="text-2xl font-bold text-white">{val}</div>
                <div className="text-sm text-primary-200">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
          className="hidden lg:flex justify-center">
          <div className="relative">
            <div className="w-80 h-80 bg-white/10 rounded-3xl backdrop-blur-sm border border-white/20 flex items-center justify-center overflow-hidden">
              <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop"
                alt="Featured product" className="w-64 h-64 object-cover drop-shadow-2xl rounded-2xl"
                onError={(e) => { e.target.style.display = 'none'; }} />
            </div>
            {/* Floating cards */}
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-4 -right-8 glass rounded-xl p-3 shadow-xl">
              <div className="text-xs font-semibold text-gray-800">⚡ Flash Sale</div>
              <div className="text-lg font-bold text-accent-500">Up to 50% OFF</div>
            </motion.div>
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 3.5 }}
              className="absolute -bottom-4 -left-8 glass rounded-xl p-3 shadow-xl">
              <div className="text-xs text-gray-500">Free Delivery</div>
              <div className="text-sm font-bold text-gray-800">On orders ₹4,150+</div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Feature strip */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-sm border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-3 gap-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-center gap-3 text-white">
              <Icon size={20} className="text-accent-400 shrink-0" />
              <div className="hidden sm:block">
                <div className="text-sm font-semibold">{title}</div>
                <div className="text-xs text-primary-200">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

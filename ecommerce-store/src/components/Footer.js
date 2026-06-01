import { Link } from 'react-router-dom';
import { FiZap, FiGithub, FiTwitter, FiInstagram } from 'react-icons/fi';

const footerLinks = {
  Shop: [
    { label: 'All Products', to: '/products' },
    { label: "Men's Clothing", to: "/products?category=men's clothing" },
    { label: "Women's Clothing", to: "/products?category=women's clothing" },
    { label: 'Electronics', to: '/products?category=electronics' },
    { label: 'Jewelery', to: '/products?category=jewelery' },
  ],
  Company: [
    { label: 'About Us', to: '/' },
    { label: 'Careers', to: '/' },
    { label: 'Press', to: '/' },
  ],
  Support: [
    { label: 'Help Center', to: '/' },
    { label: 'Returns', to: '/' },
    { label: 'Contact Us', to: '/' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 font-bold text-xl text-white mb-3">
              <FiZap className="text-accent-500" size={22} />
              ShopZoro
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              Your one-stop destination for premium products at unbeatable prices. Shop smarter, live better.
            </p>
            <div className="flex gap-3 mt-4">
              {[FiGithub, FiTwitter, FiInstagram].map((Icon, i) => (
                <a key={i} href="/" className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">{title}</h3>
              <ul className="space-y-2">
                {links.map(({ label, to }) => (
                  <li key={label}>
                    <Link to={to} className="text-sm text-gray-400 hover:text-white transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} ShopZoro. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="/" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="/" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

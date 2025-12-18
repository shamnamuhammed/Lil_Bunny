import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, MapPin, Phone, Heart, Baby, Rabbit } from 'lucide-react';

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-linear-to-br from-pink-50 via-white to-blue-50">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Bunny Ears */}
        <div className="absolute -top-10 left-10 w-20 h-32 bg-pink-100/60 rounded-full rotate-45 blur-xl"></div>
        <div className="absolute -top-10 right-10 w-20 h-32 bg-blue-100/60 rounded-full -rotate-45 blur-xl"></div>
        
        {/* Clouds */}
        <div className="absolute top-1/4 left-1/4 w-24 h-12 bg-white/40 rounded-full blur-sm"></div>
        <div className="absolute bottom-1/3 right-1/4 w-28 h-10 bg-white/30 rounded-full blur-sm"></div>
        
        {/* Stars */}
        <div className="absolute top-1/2 left-1/3 w-2 h-2 bg-yellow-200 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-1/3 w-1 h-1 bg-pink-200 rounded-full animate-ping"></div>
      </div>

      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <div className="w-10 h-10 bg-linear-to-br from-pink-300 to-purple-300 rounded-2xl flex items-center justify-center">
                  <Rabbit size={22} className="text-white" />
                </div>
                {/* Bunny ear */}
                <div className="absolute -top-2 -left-1 w-3 h-4 bg-pink-300 rounded-full rotate-45"></div>
                <div className="absolute -top-2 right-0 w-3 h-4 bg-pink-300 rounded-full -rotate-45"></div>
              </div>
              <h2 className="text-2xl font-bold bg-linear-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                LilBunny
              </h2>
            </div>
            
            <p className="text-gray-600 text-sm leading-relaxed mb-6 max-w-md">
              Creating soft, safe, and adorable products that bring joy to your little one's world. 
              Every item is lovingly crafted with premium materials and baby's comfort in mind.
            </p>
            
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 text-gray-600 hover:text-pink-500 transition-colors">
                <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center">
                  <MapPin size={16} className="text-pink-400" />
                </div>
                <span className="text-sm">123 Bunny Lane, Dreamland City</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600 hover:text-blue-500 transition-colors">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Phone size={16} className="text-blue-400" />
                </div>
                <span className="text-sm">+1 (555) LIL-BUNNY</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600 hover:text-purple-500 transition-colors">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                  <Mail size={16} className="text-purple-400" />
                </div>
                <span className="text-sm">hello@lilbunny.com</span>
              </div>
            </div>
          </div>

          {/* Shop Categories */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6 relative inline-block">
              <span className="relative z-10">Shop Categories</span>
              <div className="absolute -bottom-1 left-0 w-full h-1 bg-linear-to-r from-pink-200 to-blue-200 rounded-full"></div>
            </h3>
            <div className="space-y-2.5">
              {['Baby Clothes', 'Toys & Games', 'Skincare', 'Accessories', 'Newborn Essentials', 'Gift Packs'].map((category) => (
                <a 
                  key={category}
                  className="block text-gray-600 hover:text-pink-500 transition-all duration-300 hover:translate-x-2 cursor-pointer group"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-pink-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <span className="text-sm">{category}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Customer Support & Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6 relative inline-block">
              <span className="relative z-10">Customer Support</span>
              <div className="absolute -bottom-1 left-0 w-full h-1 bg-linear-to-r from-blue-200 to-purple-200 rounded-full"></div>
            </h3>
            
            <div className="space-y-2.5 mb-8">
              {['FAQ', 'Shipping Info', 'Returns & Exchanges', 'Track Order', 'Contact Us'].map((item) => (
                <a 
                  key={item}
                  className="block text-gray-600 hover:text-blue-500 transition-all duration-300 hover:translate-x-2 cursor-pointer group"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <span className="text-sm">{item}</span>
                  </div>
                </a>
              ))}
            </div>

            {/* Newsletter */}
            <div className="mb-8">
              <p className="text-gray-600 text-sm mb-4">Join our bunny family newsletter</p>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input 
                    type="email" 
                    placeholder="Your email address"
                    className="w-full px-4 py-3 bg-white/80 backdrop-blur-sm border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent text-gray-700 placeholder-gray-400 text-sm transition-all duration-300"
                  />
                  <Mail size={16} className="absolute right-3 top-3.5 text-pink-300" />
                </div>
                <button className="px-4 py-3 bg-linear-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500 text-white rounded-xl transition-all duration-300 transform hover:scale-105 font-medium text-sm shadow-lg hover:shadow-xl flex items-center gap-2 group">
                  <span>Join</span>
                  <Baby size={16} className="group-hover:rotate-12 transition-transform" />
                </button>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <p className="text-gray-600 text-sm mb-4">Follow the bunny trail</p>
              <div className="flex gap-2">
                {[
                  { icon: Facebook, color: 'bg-pink-100 hover:bg-pink-200', iconColor: 'text-pink-500' },
                  { icon: Instagram, color: 'bg-purple-100 hover:bg-purple-200', iconColor: 'text-purple-500' },
                  { icon: Twitter, color: 'bg-blue-100 hover:bg-blue-200', iconColor: 'text-blue-500' },
                  { icon: Youtube, color: 'bg-red-100 hover:bg-red-200', iconColor: 'text-red-400' }
                ].map((social,index) => (
                  <button 
                    key={index}
                    className={`p-2.5 rounded-xl transition-all duration-300 hover:scale-110 group ${social.color}`}
                    aria-label={social.icon.name}
                  >
                    <social.icon size={18} className={`${social.iconColor}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-white/60 bg-white/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-600 text-sm">
              © 2025 LilBunny. All rights reserved.
            </div>
            
            <div className="flex items-center gap-1 text-sm text-gray-600">
              <Heart size={14} className="text-pink-400 fill-pink-400 animate-pulse" />
              <span>Made with love for little ones</span>
            </div>
            
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <a className="hover:text-pink-500 transition-colors cursor-pointer">Privacy Policy</a>
              <span className="text-pink-300">•</span>
              <a className="hover:text-pink-500 transition-colors cursor-pointer">Terms of Service</a>
              <span className="text-pink-300">•</span>
              <a className="hover:text-pink-500 transition-colors cursor-pointer">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Elements */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none">
        <div className="absolute -bottom-12 left-1/4 w-24 h-6 bg-linear-to-r from-pink-200/40 to-blue-200/40 rounded-t-full"></div>
        <div className="absolute -bottom-8 right-1/4 w-16 h-4 bg-linear-to-r from-purple-200/30 to-pink-200/30 rounded-t-full"></div>
        
        {/* Little Bunny Paws */}
        <div className="absolute bottom-2 left-10">
          <div className="flex gap-1 opacity-20">
            <div className="w-2 h-3 bg-pink-300 rounded-full rotate-45"></div>
            <div className="w-2 h-3 bg-pink-300 rounded-full rotate-45"></div>
            <div className="w-2 h-3 bg-blue-300 rounded-full -rotate-45"></div>
            <div className="w-2 h-3 bg-blue-300 rounded-full -rotate-45"></div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

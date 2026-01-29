
import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';
import { Category } from '../types';

const Home: React.FC = () => {
  const featuredProducts = PRODUCTS.slice(0, 8);

  const testimonials = [
    {
      id: 1,
      name: "Alex Rivera",
      avatar: "https://i.pravatar.cc/150?u=alex",
      text: "Literally the most comfortable sneakers I've ever owned. I wear my Urban Glides for 12 hours a day and my feet feel amazing. Truly a game changer.",
      rating: 5
    },
    {
      id: 2,
      name: "Sarah Chen",
      avatar: "https://i.pravatar.cc/150?u=sarah",
      text: "Style meets performance. I bought the Summit Pros for my morning runs, but I end up wearing them to the cafe too. They look so premium!",
      rating: 5
    },
    {
      id: 3,
      name: "Marcus Thorne",
      avatar: "https://i.pravatar.cc/150?u=marcus",
      text: "UrbanStep is my new go-to. The delivery was incredibly fast and the packaging felt like a luxury unboxing experience. 10/10 would recommend.",
      rating: 4
    }
  ];

  return (
    <div className="flex flex-col gap-0">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full bg-zinc-900 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1920&q=80" 
            alt="Hero Sneakers" 
            className="w-full h-full object-cover opacity-60 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
          <span className="text-blue-500 font-bold tracking-[0.3em] text-sm mb-6 uppercase block">New Collection 2024</span>
          <h1 className="text-5xl md:text-8xl font-black text-white leading-tight mb-8 max-w-3xl">
            Step Into <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Style.</span><br />
            Walk With Confidence.
          </h1>
          <div className="flex flex-wrap gap-4">
            <Link to="/shop" className="bg-white text-zinc-900 px-8 py-4 rounded-full font-bold hover:bg-blue-600 hover:text-white transition-all transform hover:scale-105">
              Shop Now
            </Link>
            <Link to="/shop" className="bg-transparent border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all">
              Explore Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Value Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: '💎', title: 'Premium Quality', desc: 'Crafted with top-tier materials' },
              { icon: '☁️', title: 'All-Day Comfort', desc: 'Ergonomic cloud-foam tech' },
              { icon: '🏷️', title: 'Affordable Pricing', desc: 'Luxury style, fair prices' },
              { icon: '⚡', title: 'Fast Delivery', desc: 'Ships within 24 hours' },
            ].map((v, i) => (
              <div key={i} className="flex flex-col items-center text-center p-6 rounded-3xl hover:bg-zinc-50 transition-colors group">
                <span className="text-4xl mb-4 group-hover:scale-125 transition-transform">{v.icon}</span>
                <h4 className="text-sm font-black uppercase tracking-widest text-zinc-900 mb-2">{v.title}</h4>
                <p className="text-xs text-zinc-500">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4 text-center md:text-left">
            <div>
              <h2 className="text-4xl font-black text-zinc-900 mb-2 uppercase tracking-tight">Trending Now</h2>
              <p className="text-zinc-500">The most wanted styles this season.</p>
            </div>
            <Link to="/shop" className="text-blue-600 font-bold hover:underline text-sm uppercase tracking-widest">Explore All Shoes</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Highlight Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-black text-center mb-16 uppercase tracking-tight">The Essentials</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: Category.Sneakers, image: 'https://images.unsplash.com/photo-1597041066774-5d27e1d68a3a?auto=format&fit=crop&w=600&q=80', description: 'Streetwear perfected.' },
              { name: Category.Sports, image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=600&q=80', description: 'Performance driven.' },
              { name: Category.Casual, image: 'https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&w=600&q=80', description: 'Everyday elegance.' },
            ].map((cat) => (
              <Link key={cat.name} to={`/shop?category=${cat.name}`} className="group relative h-[500px] overflow-hidden rounded-[2.5rem] shadow-xl">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
                <div className="absolute bottom-12 left-12 right-12">
                  <h3 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter">{cat.name}</h3>
                  <p className="text-zinc-300 mb-8 font-medium">{cat.description}</p>
                  <span className="inline-flex items-center bg-white text-zinc-900 px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest group-hover:bg-blue-600 group-hover:text-white transition-all">
                    Shop Now
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lifestyle Banner / Story Section */}
      <section className="relative h-[70vh] w-full flex items-center overflow-hidden">
        <img src="https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=1920&q=80" alt="Lifestyle" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-zinc-900/40"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl md:text-6xl font-black mb-8 uppercase tracking-tight">Join the UrbanStep Movement</h2>
          <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto leading-relaxed text-zinc-100">
            More than just footwear. We represent a community of explorers, runners, and creators who value authentic style as much as all-day comfort.
          </p>
          <Link to="/about" className="bg-white text-zinc-900 px-12 py-5 rounded-full font-black text-lg hover:bg-blue-600 hover:text-white transition-all shadow-2xl">
            Our Story
          </Link>
        </div>
      </section>

      {/* Customer Stories / Testimonials */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-zinc-900 mb-4 uppercase tracking-tight">Walked by Thousands. Loved by All.</h2>
            <div className="w-24 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col items-center text-center">
                <img src={t.avatar} alt={t.name} className="w-20 h-20 rounded-full mb-6 ring-4 ring-blue-50" />
                <div className="flex gap-1 mb-6 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className={`w-4 h-4 ${i < t.rating ? 'fill-current' : 'text-gray-200'}`} viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  ))}
                </div>
                <p className="text-zinc-600 italic mb-8 leading-relaxed">"{t.text}"</p>
                <h4 className="font-black text-zinc-900 uppercase tracking-widest text-sm">{t.name}</h4>
                <p className="text-xs text-blue-600 font-bold mt-1 uppercase tracking-widest">Verified Customer</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-zinc-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-20 opacity-10">
           <svg className="w-96 h-96 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/></svg>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-black mb-8 uppercase tracking-tight">Stay in the Loop</h2>
          <p className="text-zinc-400 text-lg mb-10">Get exclusive deals and new drops first. Join our community of 100k+ subscribers.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-grow bg-white/10 border-2 border-white/20 rounded-full px-8 py-4 outline-none focus:border-blue-500 transition-colors text-white"
            />
            <button className="bg-blue-600 text-white px-10 py-4 rounded-full font-black uppercase tracking-widest hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/40">
              Join Now
            </button>
          </form>
          <p className="mt-6 text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Privacy protected. No spam ever.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;

import { useState } from 'react';

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    if (mobileOpen) setMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* NAVBAR - FIXED & WORKING */}
      <nav className="fixed top-0 left-0 right-0 bg-black/95 backdrop-blur-lg z-50 border-b border-[#D97200]/30">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#D97200] to-amber-600 rounded-2xl flex items-center justify-center text-4xl shadow-lg">🛕</div>
            <div className="font-bold tracking-tighter text-3xl">Rameshwaram <span className="text-[#D97200]">Cafe</span></div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10 text-lg font-medium">
            <button onClick={() => scrollToSection('menu')} className="hover:text-[#D97200] transition-colors">Menu</button>
            <button onClick={() => scrollToSection('about')} className="hover:text-[#D97200] transition-colors">Our Story</button>
            <button onClick={() => scrollToSection('locations')} className="hover:text-[#D97200] transition-colors">Locations</button>
            <button onClick={() => scrollToSection('testimonials')} className="hover:text-[#D97200] transition-colors">Testimonials</button>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => scrollToSection('menu')}
              className="bg-[#D97200] hover:bg-amber-600 px-8 py-3.5 rounded-3xl font-semibold text-lg transition-all active:scale-95"
            >
              Order Online
            </button>
            <button
              onClick={() => alert('📍 Find nearest outlet')}
              className="hidden md:block border border-[#D97200] text-[#D97200] px-8 py-3.5 rounded-3xl font-semibold hover:bg-[#D97200] hover:text-white transition-all"
            >
              Visit Us
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-4xl leading-none"
            >
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-black border-t border-[#D97200]/20 px-6 py-8 text-lg space-y-6">
            <button onClick={() => scrollToSection('menu')} className="block w-full text-left hover:text-[#D97200]">Menu</button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left hover:text-[#D97200]">Our Story</button>
            <button onClick={() => scrollToSection('locations')} className="block w-full text-left hover:text-[#D97200]">Locations</button>
            <button onClick={() => scrollToSection('testimonials')} className="block w-full text-left hover:text-[#D97200]">Testimonials</button>
            <button onClick={() => scrollToSection('menu')} className="w-full bg-[#D97200] py-4 rounded-3xl font-semibold mt-6">Order Online Now</button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <header className="hero-bg h-screen flex items-center pt-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-3 bg-black/70 px-8 py-3 rounded-3xl mb-8 border border-[#D97200]/30">
            <span className="text-[#D97200]">🛕</span>
            <span className="tracking-widest text-sm">ROOTED IN RAMESHWARAM • INSPIRED BY KALAM</span>
          </div>
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none mb-6">
            A TASTE OF<br />SOUTH INDIAN SOUL
          </h1>
          <p className="text-3xl text-[#D97200] mb-12">Tradition on a plate.<br />Memories in every bite.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button onClick={() => scrollToSection('menu')} className="bg-[#D97200] text-black text-2xl px-14 py-7 rounded-3xl font-bold hover:scale-105 transition-all shadow-2xl">Explore Menu</button>
            <button onClick={() => alert('Find nearest outlet')} className="border-2 border-white text-white text-2xl px-14 py-7 rounded-3xl font-bold hover:bg-white hover:text-black transition-all">Find a Cafe Near You</button>
          </div>
        </div>
      </header>

      {/* ABOUT */}
      <section id="about" className="py-28 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="text-[#D97200] tracking-widest text-sm mb-4">OUR STORY</div>
            <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-8">Rooted in Rameshwaram,<br />Inspired by Kalam</h2>
            <p className="text-xl text-gray-300 leading-relaxed">We serve 100% vegetarian South Indian classics with simplicity, purity, and a whole lot of ghee. Every dish is prepared fresh and true to tradition.</p>
          </div>
          <img src="/images/cafe-interior.jpg" alt="Rameshwaram Cafe" className="rounded-3xl shadow-2xl w-full" />
        </div>
      </section>

      {/* MENU - FULLY RESTORED */}
      <section id="menu" className="py-28 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-[#D97200] tracking-widest text-sm mb-3">SIGNATURE FAVOURITES</div>
            <h2 className="text-5xl font-bold">Generously Ghee-d</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {/* Ghee Podi Idli */}
            <div className="group bg-[#1a1a1a] rounded-3xl overflow-hidden hover:-translate-y-3 transition-all">
              <img src="/images/ghee-podi-idli.jpg" alt="Ghee Podi Idli" className="w-full h-80 object-cover group-hover:scale-105 transition" />
              <div className="p-8">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-3xl font-semibold">Ghee Podi Idli</h3>
                    <p className="text-gray-400 mt-1">Soft idlis tossed in aromatic podi &amp; drenched in hot ghee</p>
                  </div>
                  <span className="text-3xl font-bold text-[#D97200]">₹89</span>
                </div>
                <button className="mt-8 w-full bg-[#D97200] text-black py-4 rounded-2xl font-semibold hover:bg-amber-500 transition">Add to Cart</button>
              </div>
            </div>

            {/* Ghee Thatte Idli */}
            <div className="group bg-[#1a1a1a] rounded-3xl overflow-hidden hover:-translate-y-3 transition-all">
              <img src="/images/ghee-thatte-idli.jpg" alt="Ghee Thatte Idli" className="w-full h-80 object-cover group-hover:scale-105 transition" />
              <div className="p-8">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-3xl font-semibold">Ghee Thatte Idli</h3>
                    <p className="text-gray-400 mt-1">Large plate idli loaded with pure ghee</p>
                  </div>
                  <span className="text-3xl font-bold text-[#D97200]">₹99</span>
                </div>
                <button className="mt-8 w-full bg-[#D97200] text-black py-4 rounded-2xl font-semibold hover:bg-amber-500 transition">Add to Cart</button>
              </div>
            </div>

            {/* Benne Masala Dosa */}
            <div className="group bg-[#1a1a1a] rounded-3xl overflow-hidden hover:-translate-y-3 transition-all">
              <img src="/images/benne-masala-dosa.jpg" alt="Benne Masala Dosa" className="w-full h-80 object-cover group-hover:scale-105 transition" />
              <div className="p-8">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-3xl font-semibold">Benne Masala Dosa</h3>
                    <p className="text-gray-400 mt-1">Crispy dosa with Davangere benne butter &amp; spicy masala</p>
                  </div>
                  <span className="text-3xl font-bold text-[#D97200]">₹139</span>
                </div>
                <button className="mt-8 w-full bg-[#D97200] text-black py-4 rounded-2xl font-semibold hover:bg-amber-500 transition">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-28 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold mb-16">What our guests say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#1a1a1a] p-8 rounded-3xl">
              <p className="italic">"Best Ghee Podi Idli in the city. The ghee is so generous!"</p>
              <div className="mt-10 flex items-center gap-4 justify-center">
                <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="" className="w-14 h-14 rounded-2xl object-cover" />
                <div className="text-left">
                  <div className="font-semibold">Priya Sharma</div>
                  <div className="text-sm text-gray-400">Bengaluru</div>
                </div>
              </div>
            </div>
            <div className="bg-[#1a1a1a] p-8 rounded-3xl">
              <p className="italic">"Thatte Idli and Benne Dosa are next level. Open till 1 AM — lifesaver!"</p>
              <div className="mt-10 flex items-center gap-4 justify-center">
                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="" className="w-14 h-14 rounded-2xl object-cover" />
                <div className="text-left">
                  <div className="font-semibold">Rahul Menon</div>
                  <div className="text-sm text-gray-400">Hyderabad</div>
                </div>
              </div>
            </div>
            <div className="bg-[#1a1a1a] p-8 rounded-3xl">
              <p className="italic">"Authentic taste, clean place, generous portions. Highly recommended!"</p>
              <div className="mt-10 flex items-center gap-4 justify-center">
                <img src="https://randomuser.me/api/portraits/women/65.jpg" alt="" className="w-14 h-14 rounded-2xl object-cover" />
                <div className="text-left">
                  <div className="font-semibold">Ananya Rao</div>
                  <div className="text-sm text-gray-400">Bengaluru</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATIONS */}
      <section id="locations" className="py-28 bg-black">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold mb-12">Our Outlets</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#1a1a1a] p-10 rounded-3xl">
              <div className="text-2xl font-semibold mb-3">JP Nagar, Bengaluru</div>
              <div className="text-gray-400">6:30 AM – 1:00 AM</div>
            </div>
            <div className="bg-[#1a1a1a] p-10 rounded-3xl">
              <div className="text-2xl font-semibold mb-3">Rajajinagar, Bengaluru</div>
              <div className="text-gray-400">6:30 AM – 1:00 AM</div>
            </div>
            <div className="bg-[#1a1a1a] p-10 rounded-3xl">
              <div className="text-2xl font-semibold mb-3">Expanding Soon</div>
              <div className="text-gray-400">Hyderabad • Pune • Mumbai</div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black py-20 border-t border-[#D97200]/20 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-4xl font-bold mb-4">The Rameshwaram Cafe</div>
          <p className="text-[#D97200] text-xl mb-12">A taste of south Indian soul</p>
          <button onClick={() => scrollToSection('menu')} className="bg-[#D97200] text-black px-16 py-7 rounded-3xl text-2xl font-bold hover:bg-amber-500 transition">Order Now • Delivered Hot</button>
          <div className="mt-16 text-sm text-gray-500">© 2026 The Rameshwaram Cafe • 100% Vegetarian • Bengaluru</div>
        </div>
      </footer>
    </div>
  );
}

export default App;
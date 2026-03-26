import React, { useState, useEffect, useRef } from 'react';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Form State
  const [formStatus, setFormStatus] = useState('idle'); // idle | submitting | success
  
  // Cursor Refs for performance (avoids re-rendering on every mouse move)
  const dotRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    // Scroll reveal logic
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Navbar scroll logic
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    // Custom cursor logic
    const handleMouseMove = (e) => {
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }
      setTimeout(() => {
        if (glowRef.current) {
          glowRef.current.style.left = `${e.clientX - 16}px`;
          glowRef.current.style.top = `${e.clientY - 16}px`;
        }
      }, 50);
    };

    const handleMouseOver = (e) => {
      if (e.target.closest('a, button, input, textarea')) {
        if (glowRef.current) {
          glowRef.current.style.transform = 'scale(1.8)';
          glowRef.current.style.borderColor = '#ffffff';
        }
      }
    };

    const handleMouseOut = (e) => {
      if (e.target.closest('a, button, input, textarea')) {
        if (glowRef.current) {
          glowRef.current.style.transform = 'scale(1)';
          glowRef.current.style.borderColor = '#ff1a4d';
        }
      }
    };

    // Only apply custom cursor on non-touch devices
    if (window.matchMedia('(pointer: fine)').matches) {
      window.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseover', handleMouseOver);
      document.addEventListener('mouseout', handleMouseOut);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    setTimeout(() => {
      setFormStatus('success');
      e.target.reset();
      
      setTimeout(() => {
        setFormStatus('idle');
      }, 3000);
    }, 1500);
  };

  const getFormButtonProps = () => {
    switch (formStatus) {
      case 'submitting':
        return { text: 'TRANSMITTING...', style: { backgroundColor: '#ff0029', opacity: 0.7 } };
      case 'success':
        return { text: 'DATA RECEIVED', style: { backgroundColor: '#00ff00', color: '#000' } };
      default:
        return { text: 'TRANSMIT DATA', style: {} };
    }
  };

  const btnProps = getFormButtonProps();

  return (
    <div className="font-poppins overflow-x-hidden bg-[#0b0b0b] text-white min-h-screen custom-cursor-wrapper">
      {/* --- Global Styles --- */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Poppins:wght@300;400;600&display=swap');
        
        .font-orbitron { font-family: 'Orbitron', sans-serif; }
        .font-poppins { font-family: 'Poppins', sans-serif; }
        
        @media (pointer: fine) {
          .custom-cursor-wrapper { cursor: none; }
          .custom-cursor-wrapper a, .custom-cursor-wrapper button, .custom-cursor-wrapper input, .custom-cursor-wrapper textarea { cursor: none; }
        }

        /* Custom Cursor */
        #cursor-dot {
          width: 8px; height: 8px;
          background: #ff0029;
          position: fixed; pointer-events: none;
          z-index: 9999; border-radius: 50%;
          transition: transform 0.1s;
          display: none;
        }
        #cursor-glow {
          width: 40px; height: 40px;
          border: 2px solid #ff1a4d;
          background: rgba(255, 0, 41, 0.1);
          position: fixed; pointer-events: none;
          z-index: 9998; border-radius: 50%;
          transition: transform 0.2s ease-out, border-color 0.2s ease-out;
          box-shadow: 0 0 15px #ff1a4d;
          display: none;
        }
        @media (pointer: fine) {
          #cursor-dot, #cursor-glow { display: block; }
        }

        /* Glowing Effects */
        .glow-text { text-shadow: 0 0 10px rgba(255, 0, 41, 0.7); }
        .glow-border { box-shadow: 0 0 20px rgba(255, 0, 41, 0.3); }
        .glow-border:hover { box-shadow: 0 0 30px rgba(255, 0, 41, 0.6); }

        /* Hero Parallax Simulation */
        .hero-bg {
          background: linear-gradient(rgba(11, 11, 11, 0.6), rgba(11, 11, 11, 0.9)), 
                      url('https://images.unsplash.com/photo-1603481588273-2f908a9a7a1b?auto=format&fit=crop&q=80&w=2070');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
        }

        /* Scroll Reveal Animation */
        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s ease-out;
        }
        .reveal.active {
          opacity: 1;
          transform: translateY(0);
        }

        /* Navigation glass effect */
        .nav-glass {
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 0, 41, 0.2);
          transition: all 0.3s ease;
        }

        /* Feature Card RGB edge */
        .feature-card { position: relative; overflow: hidden; }
        .feature-card::before {
          content: ''; position: absolute;
          top: 0; left: -100%;
          width: 100%; height: 2px;
          background: linear-gradient(90deg, transparent, #ff0029);
          transition: 0.5s;
        }
        .feature-card:hover::before { left: 100%; }

        /* Gallery Overlay */
        .gallery-item .overlay { opacity: 0; }
        .gallery-item:hover .overlay { opacity: 1; }
      `}</style>

      {/* Custom Cursor Elements */}
      <div id="cursor-dot" ref={dotRef}></div>
      <div id="cursor-glow" ref={glowRef}></div>

      {/* 🔝 Navbar */}
      <nav className={`fixed top-0 w-full z-50 nav-glass ${isScrolled ? 'py-1 bg-[rgba(11,11,11,0.95)]' : 'py-0 bg-[rgba(11,11,11,0.8)]'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 transition-all duration-300">
            {/* Logo */}
            <div className="shrink-0 flex items-center gap-2">
              <svg className="w-10 h-10" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 20L90 20L75 40L10 40V20Z" fill="#ff0029" />
                <path d="M10 50L65 50L50 70L10 70V50Z" fill="#ff0029" />
                <path d="M10 80L35 80L20 95L10 95V80Z" fill="#ff1a4d" />
              </svg>
              <span className="font-orbitron font-black text-2xl tracking-tighter">ROG<span className="text-[#ff0029]">STRIX</span></span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8 font-orbitron text-sm uppercase tracking-widest">
              <a href="#" className="text-white hover:text-[#ff0029] transition">Home</a>
              <a href="#products" className="text-white hover:text-[#ff0029] transition">Products</a>
              <a href="#features" className="text-white hover:text-[#ff0029] transition">Features</a>
              <a href="#gallery" className="text-white hover:text-[#ff0029] transition">Gallery</a>
              <a href="#contact" className="px-4 py-2 border border-[#ff0029] text-[#ff0029] hover:bg-[#ff0029] hover:text-white transition rounded-sm">Contact</a>
            </div>

            {/* Mobile Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-white focus:outline-none"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m4 6h16"}></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:hidden bg-[#0b0b0b] border-b border-[#ff0029]/20 px-4 py-6`}>
          <div className="flex flex-col space-y-4 font-orbitron text-center uppercase tracking-widest">
            <a href="#" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-white border-b border-white/5">Home</a>
            <a href="#products" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-white border-b border-white/5">Products</a>
            <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-white border-b border-white/5">Features</a>
            <a href="#gallery" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-white border-b border-white/5">Gallery</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-[#ff0029] font-bold">Contact</a>
          </div>
        </div>
      </nav>

      {/* 🧨 Hero Section */}
      <section className="relative h-screen flex items-center justify-center hero-bg">
        <div className="absolute inset-0 bg-linear-to-t from-[#0b0b0b] via-transparent to-transparent"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl pt-20">
          <p className="font-orbitron text-[#ff0029] text-xl md:text-2xl tracking-[0.5em] mb-4 uppercase animate-pulse">For Those Who Dare</p>
          <h1 className="font-orbitron text-6xl md:text-8xl font-black text-white glow-text mb-8 leading-none">
            ROG STRIX <br /><span className="text-transparent bg-clip-text bg-linear-to-r from-[#ff0029] to-[#ff1a4d]">SERIES</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light">
            Unleash peak performance with the world's most powerful gaming laptops. Engineered for the ultimate competitive edge.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="#products" className="group relative px-10 py-4 bg-[#ff0029] text-white font-orbitron font-bold rounded-sm overflow-hidden transition-all hover:scale-105 active:scale-95 w-full sm:w-auto text-center">
              <span className="relative z-10">EXPLORE NOW</span>
              <div className="absolute top-0 left-0 w-full h-full bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
            </a>
            <button className="px-10 py-4 border-2 border-white text-white font-orbitron font-bold rounded-sm hover:bg-white hover:text-[#0b0b0b] transition-all w-full sm:w-auto">
              BUY NOW
            </button>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-xs font-orbitron uppercase text-gray-500 tracking-widest">Scroll</span>
          <div className="w-1 h-12 bg-linear-to-b from-[#ff0029] to-transparent rounded-full"></div>
        </div>
      </section>

      {/* 💻 Products Section */}
      <section id="products" className="py-24 bg-[#0b0b0b] relative px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 reveal">
            <h2 className="font-orbitron text-4xl font-black mb-4">THE <span className="text-[#ff0029]">LINEUP</span></h2>
            <div className="w-24 h-1 bg-[#ff0029] mb-6"></div>
            <p className="text-gray-400 max-w-xl">Choose your weapon. From ultra-portable powerhouses to desktop-replacement beasts.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Product 1 */}
            <div className="reveal group bg-[#1a1a1a] rounded-xl overflow-hidden border border-white/5 hover:border-[#ff0029]/50 transition-all duration-500 hover:-translate-y-2">
              <div className="h-64 overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=800" alt="ROG Strix G16" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 right-4 bg-[#ff0029] px-3 py-1 text-xs font-orbitron font-bold">NEW</div>
              </div>
              <div className="p-8">
                <h3 className="font-orbitron text-2xl font-bold mb-2">ROG STRIX G16</h3>
                <p className="text-[#ff0029] text-sm font-bold mb-4">RTX 4080 | i9-13980HX</p>
                <ul className="text-gray-400 text-sm space-y-2 mb-8">
                  <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ff0029]"></div> Nebula Display 240Hz</li>
                  <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ff0029]"></div> Intelligent Cooling</li>
                  <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ff0029]"></div> Aura Sync RGB</li>
                </ul>
                <button className="w-full py-3 bg-white/5 border border-white/10 group-hover:bg-[#ff0029] group-hover:border-[#ff0029] transition-colors font-orbitron font-bold text-sm tracking-widest">VIEW DETAILS</button>
              </div>
            </div>

            {/* Product 2 */}
            <div className="reveal group bg-[#1a1a1a] rounded-xl overflow-hidden border border-white/5 hover:border-[#ff0029]/50 transition-all duration-500 hover:-translate-y-2" style={{ transitionDelay: '100ms' }}>
              <div className="h-64 overflow-hidden relative">
                <img src="https://glint.ph/wp-content/uploads/2024/04/rog-strix-scar-18-2024-11-768x512.jpg" alt="ROG Strix SCAR 18" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-8">
                <h3 className="font-orbitron text-2xl font-bold mb-2">SCAR 18 (2024)</h3>
                <p className="text-[#ff0029] text-sm font-bold mb-4">RTX 4090 | i9-14900HX</p>
                <ul className="text-gray-400 text-sm space-y-2 mb-8">
                  <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ff0029]"></div> 18" Mini LED QHD</li>
                  <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ff0029]"></div> Tri-Fan Tech</li>
                  <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ff0029]"></div> Per-Key RGB</li>
                </ul>
                <button className="w-full py-3 bg-white/5 border border-white/10 group-hover:bg-[#ff0029] group-hover:border-[#ff0029] transition-colors font-orbitron font-bold text-sm tracking-widest">VIEW DETAILS</button>
              </div>
            </div>

            {/* Product 3 */}
            <div className="reveal group bg-[#1a1a1a] rounded-xl overflow-hidden border border-white/5 hover:border-[#ff0029]/50 transition-all duration-500 hover:-translate-y-2" style={{ transitionDelay: '200ms' }}>
              <div className="h-64 overflow-hidden relative">
                <img src="https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&q=80&w=800" alt="ROG Strix G17" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 right-4 bg-gray-600 px-3 py-1 text-xs font-orbitron font-bold">BEST VALUE</div>
              </div>
              <div className="p-8">
                <h3 className="font-orbitron text-2xl font-bold mb-2">ROG STRIX G17</h3>
                <p className="text-[#ff0029] text-sm font-bold mb-4">RTX 4070 | Ryzen 9</p>
                <ul className="text-gray-400 text-sm space-y-2 mb-8">
                  <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ff0029]"></div> AMD Advantage™</li>
                  <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ff0029]"></div> 240Hz/3ms IPS</li>
                  <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#ff0029]"></div> Liquid Metal Extreme</li>
                </ul>
                <button className="w-full py-3 bg-white/5 border border-white/10 group-hover:bg-[#ff0029] group-hover:border-[#ff0029] transition-colors font-orbitron font-bold text-sm tracking-widest">VIEW DETAILS</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ⚡ Features Section */}
      <section id="features" className="py-24 bg-[#1a1a1a] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16 reveal">
            <div className="w-full lg:w-1/2 relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#ff0029]/10 rounded-full blur-3xl"></div>
              <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1000" alt="Cooling System" className="rounded-lg shadow-2xl relative z-10 border border-white/10" />
              <div className="absolute -bottom-6 -right-6 bg-[#0b0b0b] p-6 border-l-4 border-[#ff0029] shadow-xl z-20">
                <p className="font-orbitron font-black text-3xl">175W</p>
                <p className="text-xs text-gray-400 uppercase tracking-widest">Max TGP Capability</p>
              </div>
            </div>
            <div className="w-full lg:w-1/2 space-y-8">
              <h2 className="font-orbitron text-4xl font-black">UNRIVALED <span className="text-[#ff0029]">ENGINEERING</span></h2>
              
              <div className="space-y-6">
                <div className="feature-card p-4 bg-[#0b0b0b]/40 rounded border border-white/5">
                  <h4 className="font-orbitron text-[#ff0029] font-bold mb-2">INTELLIGENT COOLING</h4>
                  <p className="text-gray-400 text-sm">Full-surround vents and the ROG Intelligent Cooling™ ecosystem keep your components chilled during intense marathon sessions.</p>
                </div>
                <div className="feature-card p-4 bg-[#0b0b0b]/40 rounded border border-white/5">
                  <h4 className="font-orbitron text-[#ff0029] font-bold mb-2">NEBULA DISPLAY</h4>
                  <p className="text-gray-400 text-sm">Experience true color accuracy and ultra-fast refresh rates. Certified for HDR and G-SYNC support.</p>
                </div>
                <div className="feature-card p-4 bg-[#0b0b0b]/40 rounded border border-white/5">
                  <h4 className="font-orbitron text-[#ff0029] font-bold mb-2">AURA SYNC RGB</h4>
                  <p className="text-gray-400 text-sm">Coordinate your setup with light. Synchronize colors across your mouse, keyboard, and chassis for a unified battle station.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🖼️ Gallery Section */}
      <section id="gallery" className="py-24 bg-[#0b0b0b]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 reveal">
            <h2 className="font-orbitron text-4xl font-black mb-4">THE <span className="text-[#ff0029]">BATTLESTATIONS</span></h2>
            <div className="w-24 h-1 bg-[#ff0029] mx-auto mb-6"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
            <div className="reveal gallery-item relative overflow-hidden rounded-lg col-span-2 row-span-2">
              <img src="https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&q=80&w=1000" alt="Setup" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
              <div className="overlay absolute inset-0 bg-[#ff0029]/40 flex items-center justify-center transition-opacity duration-300">
                <span className="font-orbitron font-bold">ULTIMATE SETUP</span>
              </div>
            </div>
            <div className="reveal gallery-item relative overflow-hidden rounded-lg md:row-span-2" style={{ transitionDelay: '100ms' }}>
              <img src="https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800" alt="Keyboard" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
            </div>
            <div className="reveal gallery-item relative overflow-hidden rounded-lg" style={{ transitionDelay: '200ms' }}>
              <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800" alt="Detail 1" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
            </div>
            <div className="reveal gallery-item relative overflow-hidden rounded-lg" style={{ transitionDelay: '300ms' }}>
              <img src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=800" alt="Detail 2" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
            </div>
            <div className="reveal gallery-item relative overflow-hidden rounded-lg col-span-2" style={{ transitionDelay: '400ms' }}>
              <img src="https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=1000" alt="Setup 2" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* 🎮 Call-to-Action */}
      <section className="py-32 relative overflow-hidden bg-[#ff0029]">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="relative z-10 text-center px-4 reveal">
          <h2 className="font-orbitron text-5xl md:text-7xl font-black text-white mb-6 italic tracking-tighter">DOMINATE THE GAME</h2>
          <p className="font-poppins text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto uppercase tracking-[0.2em]">Join the Republic of Gamers and rise above the rest.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-white text-[#ff0029] font-orbitron font-black px-12 py-5 hover:bg-black hover:text-white transition-all transform hover:scale-110">SHOP NOW</button>
            <button className="border-2 border-white text-white font-orbitron font-black px-12 py-5 hover:bg-white hover:text-[#ff0029] transition-all transform hover:scale-110">JOIN COMMUNITY</button>
          </div>
        </div>
      </section>

      {/* 📩 Contact Section */}
      <section id="contact" className="py-24 bg-[#0b0b0b] px-4">
        <div className="max-w-4xl mx-auto reveal">
          <div className="text-center mb-12">
            <h2 className="font-orbitron text-4xl font-black">GET IN <span className="text-[#ff0029]">TOUCH</span></h2>
            <div className="w-20 h-1 bg-[#ff0029] mx-auto mt-4"></div>
          </div>
          
          <form id="contact-form" className="space-y-6" onSubmit={handleFormSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-orbitron text-xs text-gray-500 uppercase tracking-widest">Full Name</label>
                <input required type="text" className="w-full bg-[#1a1a1a] border border-white/10 rounded-sm p-4 text-white focus:outline-none focus:border-[#ff0029] transition-colors" placeholder="Dante Sparda" />
              </div>
              <div className="space-y-2">
                <label className="font-orbitron text-xs text-gray-500 uppercase tracking-widest">Email Address</label>
                <input required type="email" className="w-full bg-[#1a1a1a] border border-white/10 rounded-sm p-4 text-white focus:outline-none focus:border-[#ff0029] transition-colors" placeholder="gamer@rog.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="font-orbitron text-xs text-gray-500 uppercase tracking-widest">Message</label>
              <textarea required rows="5" className="w-full bg-[#1a1a1a] border border-white/10 rounded-sm p-4 text-white focus:outline-none focus:border-[#ff0029] transition-colors" placeholder="Tell us what you're looking for..."></textarea>
            </div>
            <button 
              type="submit" 
              disabled={formStatus !== 'idle'}
              className="w-full bg-[#ff0029] text-white font-orbitron font-bold py-5 hover:bg-[#ff1a4d] transition-colors rounded-sm tracking-[0.3em]"
              style={btnProps.style}
            >
              {btnProps.text}
            </button>
          </form>
        </div>
      </section>

      {/* 🔻 Footer */}
      <footer className="bg-[#0b0b0b] border-t border-white/10 pt-16 pb-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <svg className="w-8 h-8" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 20L90 20L75 40L10 40V20Z" fill="#ff0029" />
                  <path d="M10 50L65 50L50 70L10 70V50Z" fill="#ff0029" />
                </svg>
                <span className="font-orbitron font-black text-xl">ROG <span className="text-[#ff0029]">STRIX</span></span>
              </div>
              <p className="text-gray-500 max-w-sm">The Republic of Gamers is driven by those who dare. We create the world's most innovative gaming hardware for champions.</p>
              <div className="flex gap-4 mt-6">
                <a href="#" className="w-10 h-10 bg-[#1a1a1a] flex items-center justify-center rounded-full hover:bg-[#ff0029] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-[#1a1a1a] flex items-center justify-center rounded-full hover:bg-[#ff0029] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 bg-[#1a1a1a] flex items-center justify-center rounded-full hover:bg-[#ff0029] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-orbitron font-bold text-sm mb-6 uppercase tracking-widest text-[#ff0029]">Navigation</h4>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li><a href="#" className="hover:text-white transition">Home</a></li>
                <li><a href="#products" className="hover:text-white transition">Laptops</a></li>
                <li><a href="#features" className="hover:text-white transition">Innovation</a></li>
                <li><a href="#gallery" className="hover:text-white transition">Gallery</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-orbitron font-bold text-sm mb-6 uppercase tracking-widest text-[#ff0029]">Legal</h4>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition">Warranty Info</a></li>
                <li><a href="#" className="hover:text-white transition">Cookie Settings</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 uppercase tracking-[0.2em]">
            <p>© 2024 ASUSTeK COMPUTER INC. ALL RIGHTS RESERVED.</p>
            <p className="mt-4 md:mt-0">MADE FOR THOSE WHO DARE</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
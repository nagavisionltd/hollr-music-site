'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, ArrowRight, Instagram, Mail, ChevronDown, Music, Users, Star, Mic2, Ticket } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
        gsap.from('.about-text-gsap', {
            x: -50,
            opacity: 0,
            duration: 1,
            scrollTrigger: {
                trigger: '.about-section',
                start: 'top 80%',
            }
        });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const artists = [
    { 
        name: "DJ MAKTEN", 
        handle: "@djmakten", 
        role: "DJ / Producer", 
        color: "from-green-500", 
        size: "md:col-span-2",
        image: "/2026/assets/roster/dj-makten.jpg"
    },
    { 
        name: "LADY ICE", 
        handle: "@iamladyice", 
        role: "Artist / Rapper", 
        color: "from-blue-500", 
        size: "",
        image: "/2026/assets/roster/lady-ice.jpg"
    },
    { 
        name: "OFFICIAL ZURRA", 
        handle: "@official_zurra", 
        role: "Urban Artist", 
        color: "from-purple-500", 
        size: "",
        image: "/2026/assets/roster/zurra.jpg"
    },
    { 
        name: "ONE THABS", 
        handle: "@one_thabs", 
        role: "Afrobeat / R&B", 
        color: "from-orange-500", 
        size: "md:col-span-2",
        image: "/2026/assets/roster/one-thabs.jpg"
    },
  ];

  const services = [
    { icon: <Users size={24} />, title: "Artist Management", desc: "Strategic career planning and day-to-day guidance to help you reach your full potential." },
    { icon: <Star size={24} />, title: "Brand Partnerships", desc: "Connecting authentic talent with global brands for impactful collaborations, including brand partnerships for festivals & venues." },
    { icon: <Mic2 size={24} />, title: "Creative Development", desc: "Refining your visual identity, sound, and narrative for a crowded market." }
  ];

  return (
    <main ref={containerRef} className="min-h-screen relative overflow-hidden bg-[#050505] text-white selection:bg-[#00ff7f] selection:text-black">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 flex justify-between items-center glass-panel border-b-0 bg-opacity-50">
        <div className="w-32 relative h-10">
            <Image 
                src="/2026/assets/logo.png" 
                alt="Hollr Music" 
                fill 
                sizes="(max-width: 768px) 128px, 128px"
                className="object-contain object-left"
                priority
            />
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wider text-gray-300">
            <a href="#about" className="hover:text-[#00ff7f] transition-colors uppercase">About</a>
            <a href="#roster" className="hover:text-[#00ff7f] transition-colors uppercase">Roster</a>
            <a href="#services" className="hover:text-[#00ff7f] transition-colors uppercase">Services</a>
            <a href="#book" className="hover:text-[#00ff7f] transition-colors uppercase">Book Artists</a>
        </div>
        <button className="px-5 py-2 rounded-full border border-[#00ff7f] text-[#00ff7f] hover:bg-[#00ff7f] hover:text-black transition-all duration-300 text-sm font-bold tracking-wide uppercase">
            Contact
        </button>
      </nav>

      {/* Hero Section with Enhanced Video Source */}
      <section className="relative h-screen flex items-center justify-center px-6 pt-20">
        <div className="absolute inset-0 z-0 overflow-hidden">
            <video 
                autoPlay 
                muted 
                loop 
                playsInline 
                poster="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop"
                className="w-full h-full object-cover opacity-40 grayscale-[0.3] brightness-50"
            >
                {/* Robust Festival/Concert Video Source */}
                <source src="https://player.vimeo.com/external/434045526.sd.mp4?s=c27dc34a4bc56dbed3b7ae08ca1c7a327ba58d3a&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#050505] z-10" />
        </div>

        <div className="text-center z-10 max-w-5xl mx-auto">
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
            >
                <h1 className="text-6xl md:text-[120px] font-black mb-6 tracking-tighter leading-[0.9] drop-shadow-2xl">
                    HOLL’R <br/>
                    <span className="text-gradient">MUSIC</span>
                </h1>
            </motion.div>
            
            <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl mx-auto font-light tracking-tight drop-shadow-lg"
            >
                Empowering the next generation of global sounds.
            </motion.p>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
            >
                <a href="#roster" className="px-10 py-5 bg-[#00ff7f] text-black font-black rounded-full hover:shadow-[0_0_30px_rgba(0,255,127,0.5)] transition-all flex items-center justify-center gap-2 group uppercase tracking-widest text-sm">
                    View Roster <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#book" className="px-10 py-5 glass-panel rounded-full hover:bg-white/10 transition-all text-white font-bold uppercase tracking-widest text-sm flex items-center justify-center backdrop-blur-md">
                    Book Artists
                </a>
            </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
            <ChevronDown size={32} />
        </div>
      </section>

      {/* About Section with Festival Visual */}
      <section id="about" className="py-32 px-6 relative about-section overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="about-text-gsap">
                <span className="text-[#00ff7f] font-bold tracking-[0.2em] uppercase text-sm mb-6 block">Our Story</span>
                <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                    PASSION FOR <br/>
                    <span className="text-[#00b0eb]">POTENTIAL.</span>
                </h2>
                <div className="space-y-6 text-gray-400 text-lg leading-relaxed font-light">
                    <p>
                        Founded by seasoned music industry professionals, Holl’r Music started with a passion for enabling artists to reach their fullest potential in a competitive market.
                    </p>
                    <p>
                        We have proudly served a diverse roster of emerging talents and established acts, helping them navigate their musical journeys and achieve their career aspirations.
                    </p>
                    <p>
                        Holl’r Music has received numerous accolades for its commitment to excellence, celebrating the success stories of our artists while solidifying our reputation in the bustling music scene.
                    </p>
                </div>
            </div>
            <div className="relative">
                <div className="aspect-square glass-panel rounded-[40px] relative overflow-hidden border border-white/10">
                    <Image 
                        src="https://images.unsplash.com/photo-1459749411177-042180ce673c?q=80&w=2070&auto=format&fit=crop" 
                        alt="Hollr Music Festival" 
                        fill 
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover opacity-70 grayscale hover:grayscale-0 transition-all duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-[#00ff7f]/20 to-transparent z-10" />
                    <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#00b0eb]/10 rounded-full blur-3xl animate-pulse" />
                </div>
                {/* Mission Floating Card */}
                <motion.div 
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    initial={{ x: 50, opacity: 0 }}
                    transition={{ duration: 0.8 }}
                    className="absolute -bottom-10 -left-10 md:left-[-50px] p-8 glass-panel rounded-3xl max-w-sm border-l-4 border-l-[#00ff7f] z-20 backdrop-blur-xl"
                >
                    <h4 className="font-bold text-white mb-2 uppercase tracking-widest text-xs">Our Mission</h4>
                    <p className="text-sm text-gray-300 font-light leading-relaxed">
                        To foster a collaborative environment that fuels creativity, ensuring artists have the tools and guidance necessary to thrive.
                    </p>
                </motion.div>
            </div>
        </div>
      </section>

      {/* Roster / Bento Grid Section */}
      <section id="roster" className="py-32 px-6 relative bg-[#080808]">
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div>
                    <h2 className="text-5xl md:text-7xl font-black mb-4 uppercase italic">THE ROSTER</h2>
                    <p className="text-gray-500 text-xl max-w-md font-light">Handpicked talent across the sonic spectrum.</p>
                </div>
                <div className="flex gap-4">
                    <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-[#00ff7f] transition-colors">
                        <ArrowRight className="rotate-180" size={20} />
                    </button>
                    <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-[#00ff7f] transition-colors text-[#00ff7f]">
                        <ArrowRight size={20} />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 auto-rows-[450px]">
                {artists.map((artist, i) => (
                    <motion.div 
                        key={i}
                        whileHover={{ y: -10 }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className={`${artist.size} glass-panel rounded-[32px] relative group overflow-hidden cursor-pointer border border-white/5`}
                    >
                        <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10 opacity-60`} />
                        
                        <div className="absolute inset-0 z-0 bg-gray-900">
                            <Image 
                                src={artist.image} 
                                alt={artist.name} 
                                fill 
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                className="object-cover group-hover:scale-110 transition-transform duration-1000"
                                onError={(e) => {
                                    const target = e.target as any;
                                    target.style.display = 'none';
                                }}
                            />
                            <div className="absolute inset-0 flex items-center justify-center opacity-10">
                                <Music size={40} />
                            </div>
                        </div>

                        <div className={`absolute inset-0 bg-gradient-to-br ${artist.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 z-10`} />
                        
                        <div className="absolute bottom-10 left-10 z-20">
                            <div className="flex items-center gap-2 mb-3">
                                <span className="w-8 h-[1px] bg-[#00ff7f]" />
                                <span className="text-[#00ff7f] text-xs font-black tracking-[0.3em] uppercase">{artist.role}</span>
                            </div>
                            <h3 className="text-4xl md:text-5xl font-black text-white mb-2 leading-none uppercase italic">{artist.name}</h3>
                            <p className="text-gray-200 font-medium tracking-wide flex items-center gap-2 drop-shadow-md">
                                <Instagram size={14} className="text-white" /> {artist.handle}
                            </p>
                        </div>

                        <div className="absolute top-10 right-10 z-20 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                            <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-2xl">
                                <ArrowRight size={20} />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* Book Our Artists CTA */}
      <section id="book" className="py-32 px-6 relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-[#00b0eb]/30 text-[#00b0eb] text-xs font-bold tracking-widest uppercase mb-8 backdrop-blur-xl"
            >
                <Ticket size={14} /> Partnerships for Festivals & Venues
            </motion.div>
            <h2 className="text-5xl md:text-8xl font-black mb-8 leading-[0.9]">BOOK OUR <br/><span className="text-[#00b0eb]">ARTISTS</span></h2>
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
                Looking to bring Holl’r Music talent to your next event, festival, or collaboration? We specialize in <span className="text-white font-bold underline decoration-[#00ff7f]">Brand Partnerships for festivals & venues</span>.
            </p>
            <form className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 p-10 glass-panel rounded-[40px] border-t-2 border-t-[#00ff7f]/30 backdrop-blur-2xl">
                <input type="text" placeholder="Full Name" className="bg-white/5 border border-white/10 rounded-2xl p-5 focus:outline-none focus:border-[#00ff7f] transition-colors text-white" />
                <input type="email" placeholder="Email Address" className="bg-white/5 border border-white/10 rounded-2xl p-5 focus:outline-none focus:border-[#00ff7f] transition-colors text-white" />
                <select className="bg-[#111] border border-white/10 rounded-2xl p-5 focus:outline-none focus:border-[#00ff7f] transition-colors text-gray-400 col-span-full">
                    <option>Select Artist to Book</option>
                    {artists.map(a => <option key={a.name}>{a.name}</option>)}
                    <option>Brand Partnership / Venue Inquiry</option>
                </select>
                <textarea placeholder="Event Details / Inquiry..." rows={4} className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 focus:outline-none focus:border-[#00ff7f] transition-colors text-white col-span-full"></textarea>
                <button className="w-full py-5 bg-[#00ff7f] text-black font-black rounded-2xl hover:shadow-[0_0_30px_rgba(0,255,127,0.4)] transition-all uppercase tracking-[0.2em] text-sm col-span-full">
                    Submit Inquiry
                </button>
            </form>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-[#00b0eb]/5 to-transparent -z-10 blur-3xl opacity-50" />
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 bg-[#0a0a0a] services-section">
        <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl md:text-7xl font-black mb-24 text-center">HOW WE <br/><span className="text-[#00ff7f]">AMPLIFY</span> YOU</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {services.map((service, i) => (
                    <motion.div 
                        key={i} 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, delay: i * 0.2 }}
                        className="p-10 rounded-[32px] glass-panel border border-white/5 hover:bg-white/[0.05] transition-all group backdrop-blur-md"
                    >
                        <div className="w-16 h-16 rounded-2xl bg-[#00ff7f]/10 mb-8 flex items-center justify-center text-[#00ff7f] border border-[#00ff7f]/20 group-hover:scale-110 transition-transform">
                            {service.icon}
                        </div>
                        <h3 className="text-2xl font-black mb-4 uppercase italic tracking-tighter">{service.title}</h3>
                        <p className="text-gray-400 leading-relaxed font-light">{service.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
            <div>
                <div className="w-40 relative h-12 mb-6 mx-auto md:mx-0">
                     <Image 
                        src="/2026/assets/logo.png" 
                        alt="Hollr Music" 
                        fill 
                        sizes="(max-width: 768px) 160px, 160px"
                        className="object-contain object-center md:object-left"
                    />
                </div>
                <p className="text-gray-500 max-w-sm font-light">
                    Fostering the next generation of global talent. Based in London, available worldwide.
                </p>
            </div>

            <div className="flex gap-6">
                <a href="https://instagram.com/hollr.music" target="_blank" className="w-14 h-14 rounded-full glass-panel border border-white/10 flex items-center justify-center hover:bg-[#00ff7f] hover:text-black transition-all backdrop-blur-md">
                    <Instagram size={24} />
                </a>
                <a href="mailto:contact@hollrmusic.com" className="w-14 h-14 rounded-full glass-panel border border-white/10 flex items-center justify-center hover:bg-[#00b0eb] hover:text-black transition-all backdrop-blur-md">
                    <Mail size={24} />
                </a>
            </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/5 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-600 text-xs tracking-widest uppercase">
                © 2026 Hollr Music. All rights reserved.
            </div>
            <div className="text-gray-600 text-xs tracking-widest uppercase flex gap-8">
                <a href="#" className="hover:text-white transition-colors">Privacy</a>
                <a href="#" className="hover:text-white transition-colors">Terms</a>
                <span className="text-white/20 italic">Developed by NagaVision</span>
            </div>
        </div>
      </footer>
    </main>
  );
}

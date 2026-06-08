import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade up elements
      gsap.from('.hero-element', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.2,
      });

      // Parallax image
      gsap.to('.hero-image', {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-primary-light dark:bg-primary-dark">
      
      {/* Abstract Background Blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-primary-brand rounded-full mix-blend-multiply filter blur-3xl opacity-10 dark:opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 dark:opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 dark:opacity-20 animate-blob animation-delay-4000"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="hero-element inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-sm font-medium mb-8 border border-slate-200 dark:border-slate-700">
            <span className="w-2 h-2 rounded-full bg-primary-brand"></span>
            Elevating digital experiences
          </div>
          
          <h1 className="hero-element text-5xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-6">
            Build products that <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-brand to-emerald-400">
              define the future
            </span>
          </h1>
          
          <p className="hero-element text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            We partner with visionary companies to design, build, and scale world-class digital products that drive growth and inspire users.
          </p>
          
          <div className="hero-element flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-primary-brand text-white rounded-full font-medium hover:bg-primary-brandHover transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              Start a Project
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-full font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm border border-slate-200 dark:border-slate-700">
              View Our Work
            </button>
          </div>
        </div>

        {/* Dashboard/Platform Preview */}
        <div className="hero-element max-w-5xl mx-auto relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent dark:from-slate-900/50 pointer-events-none z-10"></div>
          
          {/* Mockup Top Bar */}
          <div className="bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-3 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-amber-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
          </div>
          
          {/* Mockup Image */}
          <div className="h-[400px] md:h-[600px] bg-slate-50 dark:bg-slate-900 relative overflow-hidden">
            <img 
              src="/@fs/home/sujay-barman/.gemini/antigravity/brain/23e73776-551c-44b2-a479-071b9d236d88/saas_dashboard_preview_1780927633467.png" 
              alt="Platform Preview" 
              className="hero-image absolute top-0 left-0 w-full h-[120%] object-cover object-top opacity-90"
            />
          </div>
        </div>

        {/* Trusted By Ticker */}
        <div className="hero-element mt-20 pt-10 border-t border-slate-200 dark:border-slate-800">
          <p className="text-center text-sm font-medium text-slate-500 mb-6 uppercase tracking-wider">Trusted by innovative teams worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Logos text placeholders for professional look */}
            <h4 className="text-xl font-bold font-serif">Acme Corp</h4>
            <h4 className="text-xl font-bold tracking-tighter">GLOBAL</h4>
            <h4 className="text-xl font-bold tracking-widest uppercase">Nexus</h4>
            <h4 className="text-xl font-bold italic">Vertex</h4>
            <h4 className="text-xl font-bold">Lumina</h4>
          </div>
        </div>

      </div>
    </section>
  );
}

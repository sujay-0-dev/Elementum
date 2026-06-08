import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiCheckCircle } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-element', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });
      
      // Simple number counter animation
      const stats = document.querySelectorAll('.stat-number');
      stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        gsap.to(stat, {
          innerHTML: target,
          duration: 2,
          snap: { innerHTML: 1 },
          scrollTrigger: {
            trigger: stat,
            start: 'top 85%',
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    "Data-driven strategic planning",
    "Award-winning design systems",
    "Scalable engineering architecture",
    "Continuous conversion optimization"
  ];

  return (
    <section ref={sectionRef} id="studio" className="py-24 md:py-32 bg-white dark:bg-primary-darkSurface">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          <div className="w-full lg:w-1/2">
            <div className="about-element inline-block px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-primary-brand text-sm font-semibold tracking-wide uppercase mb-6">
              Our Studio
            </div>
            
            <h2 className="about-element text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white leading-tight">
              Designing a better <br className="hidden md:block"/>
              tomorrow, <span className="text-primary-brand">today.</span>
            </h2>
            
            <p className="about-element text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              We are a collective of strategists, designers, engineers, and researchers. 
              We believe that true progress only happens when you refuse to play things safe and dare to reimagine the status quo.
            </p>
            
            <ul className="about-element space-y-4 mb-10">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 text-slate-700 dark:text-slate-300 font-medium">
                  <FiCheckCircle className="text-primary-brand flex-shrink-0" size={20} />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="about-element">
              <button className="flex items-center gap-2 text-primary-brand font-semibold hover:gap-3 transition-all">
                Discover our methodology <span>&rarr;</span>
              </button>
            </div>
          </div>

          <div className="w-full lg:w-1/2 relative about-element">
            {/* Main Image */}
            <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-2xl relative aspect-[4/3] bg-slate-100 dark:bg-slate-800">
              <img 
                src="/@fs/home/sujay-barman/.gemini/antigravity/brain/23e73776-551c-44b2-a479-071b9d236d88/agency_team_photo_1780927648467.png" 
                alt="Our Studio Team" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Stats Card */}
            <div className="absolute -bottom-8 -left-8 md:-bottom-12 md:-left-12 glass-card p-6 md:p-8 flex items-center gap-6 shadow-xl max-w-[280px]">
              <div className="w-14 h-14 rounded-full bg-primary-brand/10 dark:bg-primary-brand/20 flex items-center justify-center">
                <svg className="w-7 h-7 text-primary-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white stat-number" data-target="99">0</span>
                  <span className="text-2xl font-bold text-primary-brand">%</span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Client Success Rate</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

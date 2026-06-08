import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiLayout, FiSmartphone, FiTrendingUp, FiShield } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const sectionRef = useRef(null);

  const services = [
    {
      icon: <FiLayout size={24} />,
      title: "UI/UX Design",
      description: "Crafting intuitive, user-centric interfaces that engage and convert, built on solid research."
    },
    {
      icon: <FiSmartphone size={24} />,
      title: "Product Engineering",
      description: "Robust, scalable frontend and backend architectures using the latest modern tech stacks."
    },
    {
      icon: <FiTrendingUp size={24} />,
      title: "Growth Strategy",
      description: "Data-driven marketing, SEO optimization, and conversion rate tactics to scale your business."
    },
    {
      icon: <FiShield size={24} />,
      title: "Enterprise Security",
      description: "Implementing industry-standard security protocols to keep your user data safe and compliant."
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-header', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      gsap.from('.service-card', {
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 85%',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="service" className="py-24 md:py-32 bg-slate-50 dark:bg-primary-dark">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 service-header">
          <div className="inline-block px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-primary-brand text-sm font-semibold tracking-wide uppercase mb-6">
            Our Capabilities
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white leading-tight">
            Comprehensive solutions <br className="hidden md:block"/>
            for modern businesses
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            We provide an end-to-end suite of services designed to accelerate your growth and dominate your market sector.
          </p>
        </div>

        {/* Modern Bento Box Grid */}
        <div className="services-grid grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card glass-card p-8 hover:-translate-y-1 transition-transform duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 text-primary-brand flex items-center justify-center mb-6 group-hover:bg-primary-brand group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                {service.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                {service.description}
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-primary-brand hover:text-primary-brandHover transition-colors">
                Learn more <span>&rarr;</span>
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

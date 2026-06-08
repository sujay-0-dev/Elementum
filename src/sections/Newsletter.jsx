import React, { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handled purely visually for now
    setEmail('');
    alert("Thanks for subscribing!");
  };

  return (
    <section className="py-24 md:py-32 bg-white dark:bg-primary-darkSurface border-t border-slate-100 dark:border-slate-800">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="max-w-4xl mx-auto glass-card bg-primary-light dark:bg-slate-900 p-8 md:p-16 rounded-[2rem] text-center relative overflow-hidden shadow-2xl border-primary-brand/20">
          
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary-brand/5 blur-[100px] rounded-full pointer-events-none"></div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900 dark:text-white">
              Stay ahead of the curve.
            </h2>
            
            <p className="text-slate-600 dark:text-slate-400 mb-10 max-w-xl mx-auto text-lg">
              Join 10,000+ industry leaders who receive our monthly insights on product design, engineering, and growth.
            </p>

            <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work email" 
                className="flex-grow px-6 py-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-brand focus:border-transparent text-slate-900 dark:text-white transition-all shadow-sm"
              />
              <button 
                type="submit"
                className="px-8 py-4 bg-primary-brand text-white font-medium rounded-xl hover:bg-primary-brandHover transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-500">
              We respect your inbox. Unsubscribe at any time.
            </p>
          </div>
          
        </div>

      </div>
    </section>
  );
}

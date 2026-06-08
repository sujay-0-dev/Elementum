import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiMinus } from 'react-icons/fi';

const faqs = [
  {
    id: 1,
    category: "Strategy",
    question: "How do you approach digital product strategy?",
    answer: "We begin with deep market research and user interviews to understand the core problem. Then we develop a comprehensive roadmap prioritizing features that deliver the highest ROI and user value."
  },
  {
    id: 2,
    category: "Design",
    question: "Do you provide full UI/UX design systems?",
    answer: "Yes, we create scalable, component-based design systems in Figma that translate perfectly to code, ensuring consistency across your entire platform."
  },
  {
    id: 3,
    category: "Engineering",
    question: "What technology stacks do you specialize in?",
    answer: "We specialize in modern JavaScript/TypeScript ecosystems, primarily React, Next.js, Node.js, and modern CSS frameworks like Tailwind. We also handle cloud deployments via AWS and Vercel."
  }
];

export default function Offer() {
  const [openId, setOpenId] = useState(1);

  return (
    <section className="py-24 md:py-32 bg-white dark:bg-primary-darkSurface border-t border-slate-100 dark:border-slate-800">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="flex flex-col lg:flex-row gap-16">
          
          <div className="w-full lg:w-1/3">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight text-slate-900 dark:text-white mb-6">
              Common questions
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              Everything you need to know about our process, capabilities, and how we can collaborate.
            </p>
            <button className="px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg font-medium hover:bg-primary-brand dark:hover:bg-primary-brand dark:hover:text-white transition-colors">
              Read all FAQs
            </button>
          </div>

          <div className="w-full lg:w-2/3">
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div 
                  key={faq.id}
                  className={`border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden transition-colors ${openId === faq.id ? 'bg-slate-50 dark:bg-slate-800/50' : 'bg-white dark:bg-transparent'}`}
                >
                  <button 
                    onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                    className="w-full px-6 py-6 flex items-center justify-between focus:outline-none text-left"
                  >
                    <div className="flex items-center gap-6">
                      <span className="text-sm font-medium text-slate-400 hidden sm:block w-16">{faq.category}</span>
                      <h3 className="text-lg md:text-xl font-semibold text-slate-900 dark:text-white">
                        {faq.question}
                      </h3>
                    </div>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openId === faq.id ? 'bg-primary-brand text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                      {openId === faq.id ? <FiMinus size={16} /> : <FiPlus size={16} />}
                    </div>
                  </button>
                  
                  <AnimatePresence>
                    {openId === faq.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 sm:pl-28 text-slate-600 dark:text-slate-400 leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
          
        </div>
        
      </div>
    </section>
  );
}

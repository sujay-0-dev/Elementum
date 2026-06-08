import React from 'react';
import { FiStar } from 'react-icons/fi';

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "CMO, TechNova",
    content: "Elementum delivered our platform well within the aggressive timeline we set. The design is immaculate, and we saw a 50% increase in user engagement within the first month.",
    avatar: "/@fs/home/sujay-barman/.gemini/antigravity/brain/23e73776-551c-44b2-a479-071b9d236d88/team_avatar_1_1780926603556.png"
  },
  {
    id: 2,
    name: "David Chen",
    role: "Founder, Lumina",
    content: "Their ability to rapidly prototype and test ideas saved us months of development time. They don't just write code; they act as a true strategic partner.",
    avatar: "/@fs/home/sujay-barman/.gemini/antigravity/brain/23e73776-551c-44b2-a479-071b9d236d88/team_avatar_2_1780926619026.png"
  },
  {
    id: 3,
    name: "Marcus Thorne",
    role: "VP Product, Nexus Global",
    content: "The technical architecture they implemented is incredibly scalable. Our new dashboard handles 10x the traffic with zero latency issues. Exceptional work.",
    avatar: "/@fs/home/sujay-barman/.gemini/antigravity/brain/23e73776-551c-44b2-a479-071b9d236d88/team_avatar_3_1780926633200.png"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-slate-50 dark:bg-primary-dark">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Trusted by industry leaders
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Don't just take our word for it. Here is what some of our top partners have to say about our collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className="glass-card p-8 flex flex-col h-full hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="flex text-amber-400 mb-6">
                {[...Array(5)].map((_, i) => (
                  <FiStar key={i} className="fill-current" />
                ))}
              </div>
              
              <p className="text-slate-700 dark:text-slate-300 flex-grow mb-8 leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-slate-200 dark:border-slate-700" 
                />
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white">{testimonial.name}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
